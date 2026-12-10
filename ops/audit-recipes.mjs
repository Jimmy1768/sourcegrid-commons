#!/usr/bin/env node
// The weekly online audit of every Recipe that carries packages, run by
// .github/workflows/audit.yml and, before a public build, by hand on the built
// tree. One script does the work so the schedule and the hand run cannot
// disagree; the workflow holds no logic.
//
// Two jobs, each over what `git ls-files` finds, never a typed list:
//
// - npm: every recipes/<id>/code/package-lock.json is audited in its code
//   folder with `npx audit-ci@<version> --config <file>`. The version is read
//   from recipes/check's NODE_AUDIT, never typed here. The config is the
//   base's own recipes/<base>/audit-ci.jsonc, as recipes/check chooses it: a
//   base uses its own file, and a feature the file of the first base its
//   recipe.yml `fits` names, never one of its own. A Recipe with a lockfile
//   and no such file is red: "no config, audit not run". An allowlist entry
//   past its expiry is red too, naming the ID, whether or not audit-ci still
//   finds the advisory.
// - gem: every recipes/<id>/code/Gemfile.lock is checked in its code folder
//   with `bundler-audit check --update --gemfile-lock Gemfile.lock`, which
//   updates the advisory database (rubysec/ruby-advisory-db, from github.com)
//   first. bundler-audit is installed by the workflow at BUNDLER_AUDIT_VERSION.
//
// Every Recipe is listed with its status in each job, so the output is a
// table; a Recipe with no lockfile of a kind is "skipped: no lockfile" there.
// The run exits 1 if any Recipe is red, naming each red Recipe and every
// advisory ID its tool printed.
//
// Hosts it reaches, through the two tools only: npm's registry and advisory
// endpoint (npx, audit-ci), and github.com (the advisory database). The
// workflow's one install reaches rubygems.org.
//
// Test seams, so tests/audit-recipes.test.mjs runs offline:
//   --root <dir>        the repository to audit (default: the current folder)
//   --npm-audit <cmd>   run <cmd> in place of `npx` (it gets the same arguments)
//   --gem-audit <cmd>   run <cmd> in place of `bundler-audit`
// or the environment variables AUDIT_RECIPES_ROOT, AUDIT_RECIPES_NPM_AUDIT and
// AUDIT_RECIPES_GEM_AUDIT. A <cmd> is split on spaces.
//
// `node ops/audit-recipes.mjs --bundler-audit-version` prints the pinned
// version, which the workflow's install step reads.

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Exact, never a range or a floating tag: a new release cannot change what passes.
export const BUNDLER_AUDIT_VERSION = '0.9.3';

const ADVISORY_ID = /\b(?:GHSA(?:-[0-9a-z]{4}){3}|CVE-\d{4}-\d{4,}|OSVDB-\d+)\b/gi;

function option(args, flag, envName) {
  const i = args.indexOf(flag);
  if (i !== -1) return args[i + 1];
  return process.env[envName] || undefined;
}

function gitFiles(root, pattern) {
  const out = execFileSync('git', ['-C', root, 'ls-files', '-z', '--', pattern], { encoding: 'utf8' });
  return out.split('\0').filter(Boolean).sort();
}

const idOf = (file) => file.split('/')[1];

// recipes/check pins audit-ci in one line: NODE_AUDIT = %w[npx audit-ci@<v>].
export function auditCiPackage(root) {
  const check = fs.readFileSync(path.join(root, 'recipes/check'), 'utf8');
  const pinned = check.match(/^NODE_AUDIT\s*=\s*%w\[\s*npx\s+(audit-ci@\d+\.\d+\.\d+)\s*\]/m);
  if (!pinned) throw new Error('recipes/check names no NODE_AUDIT of the form %w[npx audit-ci@<version>]');
  return pinned[1];
}

// The two keys this needs from a recipe.yml: kind, and fits as a flow list,
// a block list or one name.
export function readManifest(root, id) {
  const file = path.join(root, 'recipes', id, 'recipe.yml');
  if (!fs.existsSync(file)) return { kind: null, fits: [] };
  const text = fs.readFileSync(file, 'utf8');
  const kind = text.match(/^kind:\s*(\S+)/m)?.[1] ?? null;
  let fits = [];
  const line = text.match(/^fits:[ \t]*(.*)$/m);
  if (line) {
    const value = line[1].replace(/\s+#.*$/, '').trim();
    if (value.startsWith('[')) {
      fits = value.replace(/^\[|\]$/g, '').split(',').map((s) => s.trim()).filter(Boolean);
    } else if (value) {
      fits = [value];
    } else {
      const after = text.slice(line.index + line[0].length).split('\n').slice(1);
      for (const l of after) {
        const item = l.match(/^\s+-\s*(\S+)/);
        if (!item) break;
        fits.push(item[1]);
      }
    }
  }
  return { kind, fits };
}

// The config recipes/check would use: a base's own file, else the first fits
// base's. Never a feature's own.
export function configFor(root, id) {
  const { kind, fits } = readManifest(root, id);
  const base = kind === 'base' ? id : fits[0];
  if (!base) return { file: null, expected: `a base named in recipes/${id}/recipe.yml fits` };
  const rel = `recipes/${base}/audit-ci.jsonc`;
  const file = path.join(root, rel);
  return fs.existsSync(file) ? { file, rel } : { file: null, expected: rel };
}

function stripJsonc(text) {
  const noComments = text.replace(/"(?:\\.|[^"\\])*"|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (t) => (t.startsWith('"') ? t : ''));
  return noComments.replace(/,(\s*[}\]])/g, '$1');
}

// Allowlist entries whose expiry is before today (UTC).
export function expiredEntries(configFile, today = new Date().toISOString().slice(0, 10)) {
  const config = JSON.parse(stripJsonc(fs.readFileSync(configFile, 'utf8')));
  const expired = [];
  for (const record of config.allowlist ?? []) {
    if (typeof record !== 'object' || record === null) continue;
    for (const [id, meta] of Object.entries(record)) {
      if (meta && typeof meta.expiry === 'string' && meta.expiry.slice(0, 10) < today) expired.push(id);
    }
  }
  return expired;
}

function run(command, args, cwd) {
  const [file, ...pre] = command.split(' ').filter(Boolean);
  const result = spawnSync(file, [...pre, ...args], { cwd, encoding: 'utf8' });
  if (result.error) return { status: null, output: `could not run ${file}: ${result.error.message}` };
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}` };
}

const idsIn = (output) => [...new Set(output.match(ADVISORY_ID) ?? [])];

function indent(text) {
  return text.trimEnd().split('\n').map((l) => `    ${l}`).join('\n');
}

export function main(args = process.argv.slice(2)) {
  if (args.includes('--bundler-audit-version')) {
    console.log(BUNDLER_AUDIT_VERSION);
    return 0;
  }

  const root = path.resolve(option(args, '--root', 'AUDIT_RECIPES_ROOT') ?? process.cwd());
  const npx = option(args, '--npm-audit', 'AUDIT_RECIPES_NPM_AUDIT') ?? 'npx';
  const gemHome = process.env.GEM_HOME;
  const bundlerAudit =
    option(args, '--gem-audit', 'AUDIT_RECIPES_GEM_AUDIT') ??
    (gemHome ? path.join(gemHome, 'bin', 'bundler-audit') : 'bundler-audit');

  const npmLocks = gitFiles(root, 'recipes/*/code/package-lock.json');
  const gemLocks = gitFiles(root, 'recipes/*/code/Gemfile.lock');
  const ids = [
    ...new Set([...gitFiles(root, 'recipes/*/recipe.yml'), ...npmLocks, ...gemLocks].map(idOf)),
  ].sort();

  const status = Object.fromEntries(ids.map((id) => [id, { npm: 'skipped: no lockfile', gem: 'skipped: no lockfile' }]));
  const red = [];

  if (npmLocks.length > 0) {
    const auditCi = auditCiPackage(root);
    for (const lock of npmLocks) {
      const id = idOf(lock);
      const config = configFor(root, id);
      if (!config.file) {
        status[id].npm = 'red: no config, audit not run';
        red.push({ id, job: 'npm', why: `no config, audit not run (expected ${config.expected})`, advisories: [] });
        continue;
      }
      const expired = expiredEntries(config.file);
      console.log(`== npm: ${id}, ${auditCi} --config ${config.rel}`);
      const result = run(npx, [auditCi, '--config', config.file], path.join(root, path.dirname(lock)));
      if (result.output.trim()) console.log(indent(result.output));
      const found = idsIn(result.output);
      if (result.status === 0 && expired.length === 0) {
        status[id].npm = 'green';
      } else {
        const why = [];
        if (result.status !== 0) why.push(result.status === null ? 'audit-ci did not run' : `audit-ci exited ${result.status}`);
        if (expired.length) why.push(`expired allowlist entries in ${config.rel}: ${expired.join(', ')}`);
        status[id].npm = 'red';
        red.push({ id, job: 'npm', why: why.join('; '), advisories: [...new Set([...found, ...expired])] });
      }
    }
  }

  for (const lock of gemLocks) {
    const id = idOf(lock);
    console.log(`== gem: ${id}, bundler-audit ${BUNDLER_AUDIT_VERSION} check --update`);
    const result = run(bundlerAudit, ['check', '--update', '--gemfile-lock', 'Gemfile.lock'], path.join(root, path.dirname(lock)));
    if (result.output.trim()) console.log(indent(result.output));
    if (result.status === 0) {
      status[id].gem = 'green';
    } else {
      status[id].gem = 'red';
      red.push({
        id,
        job: 'gem',
        why: result.status === null ? 'bundler-audit did not run' : `bundler-audit exited ${result.status}`,
        advisories: idsIn(result.output),
      });
    }
  }

  const width = Math.max(6, ...ids.map((id) => id.length));
  console.log('');
  console.log(`${'Recipe'.padEnd(width)} | npm${' '.repeat(28)} | gem`);
  for (const id of ids) console.log(`${id.padEnd(width)} | ${status[id].npm.padEnd(31)} | ${status[id].gem}`);
  console.log('');

  if (red.length === 0) {
    console.log('audit: every Recipe with a lockfile is green');
    return 0;
  }
  for (const r of red) {
    const advisories = r.advisories.length ? r.advisories.join(', ') : 'none named';
    console.log(`RED: ${r.id} (${r.job}): ${r.why}; advisories: ${advisories}`);
  }
  console.log(`audit: ${red.length} red (${[...new Set(red.map((r) => r.id))].join(', ')})`);
  return 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main();
}
