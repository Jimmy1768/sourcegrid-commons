import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

// The made cases C1 to C14 of the weekly audit (operatorkit/handoff/
// weekly-audit-plan.md), one named test each. Fully offline: each runs
// ops/audit-recipes.mjs against a temporary git repository with its two audit
// tools swapped for stubs. The npm stub plays audit-ci: it reads the
// advisories a fixture lockfile "has" from advisories.json beside it and fails
// on any not in the config's allowlist; it does not judge expiry, so C3 proves
// the script's own expiry check. The gem stub plays bundler-audit against a
// fixture advisory database. C7 to C10 and C13 also read the workflow and the
// script's text.
//
// AUDIT_SCRIPT and AUDIT_WORKFLOW point the tests at other copies, which is how
// each test was shown red against a script or workflow broken in the one thing
// it proves.

const repoRoot = path.resolve(import.meta.dirname, '..');
const script = process.env.AUDIT_SCRIPT ?? path.join(repoRoot, 'ops/audit-recipes.mjs');
const workflow = process.env.AUDIT_WORKFLOW ?? path.join(repoRoot, '.github/workflows/audit.yml');
const scriptText = fs.readFileSync(script, 'utf8');
const workflowText = fs.readFileSync(workflow, 'utf8');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-recipes-test-'));
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

const npmStub = path.join(tmp, 'npx-stub.mjs');
fs.writeFileSync(
  npmStub,
  `import fs from 'node:fs';
const args = process.argv.slice(2);
fs.appendFileSync(process.env.STUB_LOG, JSON.stringify({ tool: 'npm', args, cwd: process.cwd() }) + '\\n');
const config = JSON.parse(fs.readFileSync(args[args.indexOf('--config') + 1], 'utf8').replace(/\\/\\/[^\\n]*/g, ''));
const allowed = new Set((config.allowlist ?? []).flatMap((r) => (typeof r === 'string' ? [r] : Object.keys(r))));
const has = fs.existsSync('advisories.json') ? JSON.parse(fs.readFileSync('advisories.json', 'utf8')) : [];
const found = has.filter((id) => !allowed.has(id));
if (found.length) {
  console.log('Failed security audit due to moderate vulnerabilities.');
  console.log('Vulnerable advisories are:');
  for (const id of found) console.log('https://github.com/advisories/' + id);
  process.exit(1);
}
console.log('Passed npm security audit.');
`
);

const gemStub = path.join(tmp, 'bundler-audit-stub.mjs');
fs.writeFileSync(
  gemStub,
  `import fs from 'node:fs';
import path from 'node:path';
const args = process.argv.slice(2);
fs.appendFileSync(process.env.STUB_LOG, JSON.stringify({ tool: 'gem', args, cwd: process.cwd() }) + '\\n');
const lock = fs.readFileSync(args[args.indexOf('--gemfile-lock') + 1], 'utf8');
const specs = [...lock.matchAll(/^    ([a-z0-9_-]+) \\(([0-9.]+)\\)$/gm)].map((m) => [m[1], m[2]]);
const num = (v) => v.split('.').map(Number);
const below = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0); return false; };
let bad = 0;
for (const [name, version] of specs) {
  const dir = path.join(process.env.STUB_GEM_DB, 'gems', name);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    const patched = text.match(/patched: "([0-9.]+)"/)[1];
    if (below(version, patched)) {
      bad++;
      console.log('Name: ' + name + '\\nVersion: ' + version + '\\nGHSA: ' + text.match(/ghsa: (\\S+)/)[1] + '\\nSolution: update to >= ' + patched + '\\n');
    }
  }
}
if (bad) { console.log('Vulnerabilities found!'); process.exit(1); }
console.log('No vulnerabilities found');
`
);

const gemDb = path.join(tmp, 'gem-db');
fs.mkdirSync(path.join(gemDb, 'gems', 'rack'), { recursive: true });
fs.writeFileSync(path.join(gemDb, 'gems', 'rack', 'GHSA-rrrr-ssss-tttt.yml'), 'ghsa: GHSA-rrrr-ssss-tttt\npatched: "2.2.0"\n');

const NODE_AUDIT_LINE = 'NODE_AUDIT = %w[npx audit-ci@7.1.0].freeze\n';
const gemfileLock = (version) => `GEM\n  remote: https://rubygems.org/\n  specs:\n    rack (${version})\n\nPLATFORMS\n  ruby\n`;
const config = (entries) =>
  `// fixture config\n${JSON.stringify({ moderate: true, allowlist: entries.map(([id, expiry]) => ({ [id]: { active: true, notes: 'n', expiry } })) })}\n`;

let repos = 0;
// files: { 'recipes/x/recipe.yml': '...', ... }; added to the index, as git ls-files reads it.
function makeRepo(files, check = NODE_AUDIT_LINE) {
  const root = path.join(tmp, `repo-${++repos}`);
  fs.mkdirSync(root);
  execFileSync('git', ['init', '-q', root]);
  addFiles(root, { 'recipes/check': check, ...files });
  return root;
}

function addFiles(root, files) {
  for (const [rel, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), content);
  }
  execFileSync('git', ['-C', root, 'add', '--', ...Object.keys(files)]);
}

function audit(root) {
  const log = path.join(root, '.stub-log');
  fs.writeFileSync(log, '');
  const result = spawnSync(
    process.execPath,
    [script, '--root', root, '--npm-audit', `${process.execPath} ${npmStub}`, '--gem-audit', `${process.execPath} ${gemStub}`],
    { encoding: 'utf8', env: { ...process.env, STUB_LOG: log, STUB_GEM_DB: gemDb } }
  );
  const calls = fs.readFileSync(log, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  return { status: result.status, out: `${result.stdout}${result.stderr}`, calls };
}

const row = (out, id) => out.split('\n').find((l) => l.startsWith(`${id} `) && l.includes('|')) ?? '';

const base = (id, extra = {}) => ({
  [`recipes/${id}/recipe.yml`]: `id: ${id}\nkind: base\n`,
  [`recipes/${id}/code/package-lock.json`]: '{}\n',
  ...extra,
});

test('C1: an advisory outside the allowlist turns the run red, naming the Recipe and the ID', () => {
  const root = makeRepo(
    base('phone', {
      'recipes/phone/audit-ci.jsonc': config([]),
      'recipes/phone/code/advisories.json': '["GHSA-aaaa-bbbb-cccc"]',
    })
  );
  const { status, out } = audit(root);
  assert.equal(status, 1, out);
  assert.match(out, /^RED: phone \(npm\):.*GHSA-aaaa-bbbb-cccc/m);
});

test('C2: every advisory allowlisted and unexpired is green', () => {
  const root = makeRepo(
    base('phone', {
      'recipes/phone/audit-ci.jsonc': config([['GHSA-aaaa-bbbb-cccc', '2999-01-01']]),
      'recipes/phone/code/advisories.json': '["GHSA-aaaa-bbbb-cccc"]',
    })
  );
  const { status, out } = audit(root);
  assert.equal(status, 0, out);
  assert.match(row(out, 'phone'), /\| green +\|/);
});

test('C3: an allowlist entry past its expiry turns the run red, naming the Recipe and the ID', () => {
  const root = makeRepo(
    base('phone', {
      'recipes/phone/audit-ci.jsonc': config([['GHSA-dddd-eeee-ffff', '2000-01-01'], ['GHSA-aaaa-bbbb-cccc', '2999-01-01']]),
    })
  );
  const { status, out } = audit(root);
  assert.equal(status, 1, out);
  assert.match(out, /^RED: phone \(npm\):.*GHSA-dddd-eeee-ffff/m);
  assert.doesNotMatch(out, /^RED:.*GHSA-aaaa-bbbb-cccc/m);
});

test('C4: a Recipe with no lockfile is skipped and said so, and does not turn the run red', () => {
  const root = makeRepo({
    ...base('phone', { 'recipes/phone/audit-ci.jsonc': config([]) }),
    'recipes/plain/recipe.yml': 'id: plain\nkind: feature\nfits: [phone]\n',
  });
  const { status, out, calls } = audit(root);
  assert.equal(status, 0, out);
  assert.match(row(out, 'plain'), /\| skipped: no lockfile +\| skipped: no lockfile/);
  assert.ok(!calls.some((c) => c.cwd.includes('/recipes/plain/')), 'plain was audited');
});

test('C5: a new Recipe with a lockfile, added with no edit to the workflow or the script, is audited', () => {
  const root = makeRepo(base('phone', { 'recipes/phone/audit-ci.jsonc': config([]) }));
  const before = scriptText;
  addFiles(root, base('tablet', { 'recipes/tablet/audit-ci.jsonc': config([]), 'recipes/tablet/code/advisories.json': '["GHSA-nnnn-nnnn-nnnn"]' }));
  const { status, out, calls } = audit(root);
  assert.equal(fs.readFileSync(script, 'utf8'), before);
  assert.ok(calls.some((c) => c.tool === 'npm' && c.cwd.endsWith('/recipes/tablet/code')), out);
  assert.equal(status, 1, out);
  assert.match(out, /^RED: tablet \(npm\):.*GHSA-nnnn-nnnn-nnnn/m);
});

test("C6: a feature is audited with its base's config, never its own; no reachable config is red", () => {
  const root = makeRepo({
    ...base('phone', { 'recipes/phone/audit-ci.jsonc': config([]) }),
    'recipes/pictures/recipe.yml': 'id: pictures\nkind: feature\nfits: [phone]\n',
    'recipes/pictures/audit-ci.jsonc': config([['GHSA-pppp-pppp-pppp', '2999-01-01']]),
    'recipes/pictures/code/package-lock.json': '{}\n',
    'recipes/pictures/code/advisories.json': '["GHSA-pppp-pppp-pppp"]',
    'recipes/stray/recipe.yml': 'id: stray\nkind: feature\nfits: nobase\n',
    'recipes/stray/code/package-lock.json': '{}\n',
  });
  const { status, out, calls } = audit(root);
  const pictures = calls.find((c) => c.cwd.endsWith('/recipes/pictures/code'));
  assert.ok(pictures, out);
  assert.match(pictures.args[pictures.args.indexOf('--config') + 1], /\/recipes\/phone\/audit-ci\.jsonc$/);
  assert.match(out, /^RED: pictures \(npm\):.*GHSA-pppp-pppp-pppp/m);
  assert.match(out, /^RED: stray \(npm\): no config, audit not run/m);
  assert.ok(!calls.some((c) => c.cwd.endsWith('/recipes/stray/code')), 'stray was audited');
  assert.equal(status, 1);
});

test('C7: the audit-ci version is the one recipes/check pins, and the script holds no copy', () => {
  const root = makeRepo(base('phone', { 'recipes/phone/audit-ci.jsonc': config([]) }), 'NODE_AUDIT = %w[npx audit-ci@9.8.7].freeze\n');
  const { status, out, calls } = audit(root);
  assert.equal(status, 0, out);
  assert.equal(calls.find((c) => c.tool === 'npm')?.args[0], 'audit-ci@9.8.7', out);
  assert.doesNotMatch(scriptText, /audit-ci@\d/, 'the script holds its own audit-ci version');
  assert.match(fs.readFileSync(path.join(repoRoot, 'recipes/check'), 'utf8'), /^NODE_AUDIT = %w\[npx audit-ci@\d+\.\d+\.\d+\]/m);
});

test('C8: the workflow reads contents only, names no secret and pins every action by full commit hash', () => {
  const permissions = workflowText.match(/^permissions:\n((?: {2}.*\n)+)/m);
  assert.ok(permissions, 'no top-level permissions block');
  assert.equal(permissions[1].trim(), 'contents: read');
  assert.equal((workflowText.match(/^\s*permissions:/gm) ?? []).length, 1, 'a second permissions block');
  assert.doesNotMatch(workflowText, /secrets\.|\bwrite\b|write-all/);
  const uses = [...workflowText.matchAll(/^\s*-?\s*uses:\s*(\S+)(.*)$/gm)];
  assert.ok(uses.length >= 2, 'expected checkout and setup-node');
  for (const [, ref, rest] of uses) {
    assert.match(ref, /^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/, `${ref} is not pinned by a full commit hash`);
    assert.match(rest, /#\s*v\d+\.\d+\.\d+/, `${ref} has no tag comment`);
  }
});

test('C9: the workflow runs on a schedule and on demand', () => {
  const on = workflowText.match(/^on:\n((?: {2}.*\n|\s*\n)+)/m)?.[1] ?? '';
  assert.match(on, /^ {2}schedule:\n {4}- cron: "[^"]+"/m);
  assert.match(on, /^ {2}workflow_dispatch:/m);
});

test('C10: no step reaches a host but npm, rubygems.org and github.com', () => {
  const allowed = /^(registry\.npmjs\.org|github\.com|rubygems\.org)$/;
  for (const [name, text] of [['workflow', workflowText], ['script', scriptText]]) {
    for (const [, host] of text.matchAll(/https?:\/\/([^/\s"'`)]+)/g)) assert.match(host, allowed, `${name} names ${host}`);
    assert.doesNotMatch(text, /\b(curl|wget)\b|\bfetch\(|node:https?['"]|node:net['"]/, `${name} reaches the network itself`);
  }
  const uses = [...workflowText.matchAll(/uses:\s*([\w.-]+\/[\w.-]+)@/g)].map((m) => m[1]).sort();
  assert.deepEqual(uses, ['actions/checkout', 'actions/setup-node']);
  const runs = [...workflowText.matchAll(/^\s*run:\s*(.+)$/gm)].map((m) => m[1].trim());
  assert.deepEqual(runs.map((r) => r.split(' ').slice(0, 2).join(' ')), ['gem install', 'node ops/audit-recipes.mjs']);
  assert.match(runs[0], /^gem install bundler-audit /);
  const spawned = [...scriptText.matchAll(/(?:spawnSync|execFileSync)\(\s*([^,]+),/g)].map((m) => m[1].trim());
  assert.deepEqual(spawned.sort(), ["'git'", 'file'], `the script spawns ${spawned.join(', ')}`);
  assert.match(scriptText, /\?\? 'npx';/);
  assert.match(scriptText, /'bundler-audit'\);/);
});

test('C11: a Gemfile.lock holding a gem with an advisory turns the run red, naming the Recipe and the ID', () => {
  const root = makeRepo({
    'recipes/rails/recipe.yml': 'id: rails\nkind: base\n',
    'recipes/rails/code/Gemfile.lock': gemfileLock('2.0.0'),
  });
  const { status, out, calls } = audit(root);
  assert.equal(status, 1, out);
  assert.match(out, /^RED: rails \(gem\):.*GHSA-rrrr-ssss-tttt/m);
  assert.deepEqual(calls.find((c) => c.tool === 'gem')?.args, ['check', '--update', '--gemfile-lock', 'Gemfile.lock']);
});

test('C12: a Gemfile.lock with no advisory is green; a Recipe with none is skipped and said so', () => {
  const root = makeRepo({
    'recipes/rails/recipe.yml': 'id: rails\nkind: base\n',
    'recipes/rails/code/Gemfile.lock': gemfileLock('2.2.0'),
    'recipes/plain/recipe.yml': 'id: plain\nkind: feature\nfits: [rails]\n',
  });
  const { status, out } = audit(root);
  assert.equal(status, 0, out);
  assert.match(row(out, 'rails'), /\| green$/);
  assert.match(row(out, 'plain'), /\| skipped: no lockfile$/);
});

test('C13: bundler-audit is installed at a pinned exact version', () => {
  const constant = scriptText.match(/^export const BUNDLER_AUDIT_VERSION = '([^']*)';$/m);
  assert.ok(constant, 'no BUNDLER_AUDIT_VERSION constant');
  assert.match(constant[1], /^\d+\.\d+\.\d+$/);
  assert.doesNotMatch(`${scriptText}\n${workflowText}`, /latest/i);
  const install = workflowText.match(/^\s*run:\s*(gem install bundler-audit .*)$/m)?.[1] ?? '';
  assert.match(install, /--version "\$\(node ops\/audit-recipes\.mjs --bundler-audit-version\)"/, 'the install line takes no pinned version');
  const printed = execFileSync(process.execPath, [script, '--bundler-audit-version'], { encoding: 'utf8' }).trim();
  assert.equal(printed, constant[1]);
});

test('C14: a new Recipe with a Gemfile.lock, added with no edit to the workflow or the script, is audited', () => {
  const root = makeRepo({
    'recipes/rails/recipe.yml': 'id: rails\nkind: base\n',
    'recipes/rails/code/Gemfile.lock': gemfileLock('2.2.0'),
  });
  addFiles(root, {
    'recipes/imports/recipe.yml': 'id: imports\nkind: feature\nfits: [rails]\n',
    'recipes/imports/code/Gemfile.lock': gemfileLock('1.0.0'),
  });
  const { status, out, calls } = audit(root);
  assert.ok(calls.some((c) => c.tool === 'gem' && c.cwd.endsWith('/recipes/imports/code')), out);
  assert.equal(status, 1, out);
  assert.match(out, /^RED: imports \(gem\):.*GHSA-rrrr-ssss-tttt/m);
});
