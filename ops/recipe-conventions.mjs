#!/usr/bin/env node
// ops/recipe-conventions.mjs <id> [--base <id>]
//
// Prints the merged Conventions of a Recipe laid on its base: the base's keys,
// then the `adds` of each feature laid beneath the Recipe, in the order
// recipes/check lays them (each feature's own builds_on first, once each), then
// the Recipe's own `adds`, each appended. It is for the house check's lasting
// test and for a person reading; the kernel hands each recipes/<id>/conventions.yml
// to the reviewer whole and unmerged, and does not use this.
//
// A Recipe's conventions.yml has a closed set of keys (see recipes/README.md):
//   a base: language, runtime, runner, command, test_dirs, file_pattern, frameworks
//   a feature: the one header comment line, extends, adds
// Every value is a short plain word or a list of them. This file reads only
// that form, so it carries its own small reader rather than a YAML library;
// tests/recipe-conventions.test.mjs holds it to Ruby's YAML.safe_load for every
// file in the repository.
//
// --base <id> is needed only for a feature that fits more than one base; no
// feature does today.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const FILE = 'conventions.yml';
export const BASE_KEYS = ['language', 'runtime', 'runner', 'command', 'test_dirs', 'file_pattern', 'frameworks'];
export const FEATURE_KEYS = ['extends', 'adds'];
// Two keys an Expo base may state and a Rails base does not: the files its
// runner loads before every test, and the modules those files fake, each as a
// one-line sentence. A feature adds to fakes when it adds a module the runner
// cannot load.
export const OPTIONAL_BASE_KEYS = ['setup_files', 'fakes'];
export const ADDABLE_KEYS = ['test_dirs', 'file_pattern', 'frameworks', 'fakes'];
export const LIST_KEYS = ['test_dirs', 'frameworks', 'extends', 'setup_files', 'fakes'];
export const MAX_VALUE = 80;
export const CODE_PATHS = ['app/', 'src/', 'lib/', 'config/', 'db/'];

// The command recipes/check runs for each kind of base, read from its own
// constants so the two can never drift apart silently.
export function checkCommands(root) {
  const source = fs.readFileSync(path.join(root, 'recipes/check'), 'utf8');
  const block = (name) => {
    const start = source.indexOf(`${name} = [`);
    if (start === -1) throw new Error(`recipes/check has no ${name} = [`);
    return source.slice(start, source.indexOf('].freeze', start));
  };
  const rails = block('STEPS').match(/%w\[(bin\/rails test)\]/)?.[1];
  const node = block('NODE_STEPS').match(/%w\[(npx jest[^\]]*)\]/)?.[1];
  if (!rails || !node) throw new Error('recipes/check names no Rails or Node test step');
  return { rails, node };
}

// recipe.yml: id, kind, fits and builds_on, each list as a flow list or a scalar.
export function readManifest(root, id) {
  const file = path.join(root, 'recipes', id, 'recipe.yml');
  if (!fs.existsSync(file)) throw new Error(`recipes/${id}/recipe.yml is missing`);
  const out = { id, kind: null, fits: [], builds_on: [] };
  for (const raw of fs.readFileSync(file, 'utf8').split('\n')) {
    const line = stripComment(raw);
    const m = line.match(/^(kind|fits|builds_on):[ \t]*(.*)$/);
    if (!m) continue;
    const value = m[2].trim();
    if (m[1] === 'kind') out.kind = value;
    else out[m[1]] = value.startsWith('[') ? flowList(value, `recipes/${id}/recipe.yml ${m[1]}`) : value ? [value] : [];
  }
  return out;
}

// Every feature laid beneath `id`, each with its own builds_on first, once
// each: the order recipes/check's `beneath` lays them.
export function beneath(root, id, seen = []) {
  if (seen.includes(id)) throw new Error(`builds_on loops at ${id}`);
  const manifest = readManifest(root, id);
  const out = [];
  for (const d of manifest.builds_on) {
    for (const x of [...beneath(root, d, [...seen, id]), d]) if (!out.includes(x)) out.push(x);
  }
  return out;
}

// The one header line a feature's file opens with.
export function headerLine(manifest) {
  return `# Read after the Conventions of: ${extendsOf(manifest).join(', ')}. Adds to them; changes none.`;
}

export function extendsOf(manifest) {
  return [...manifest.fits, ...manifest.builds_on];
}

function stripComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === quote) quote = null;
    } else if (c === '"' || c === "'") {
      quote = c;
    } else if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i).trimEnd();
    }
  }
  return line.trimEnd();
}

function scalar(text, where) {
  const t = text.trim();
  if (t === '') throw new Error(`${where}: no value`);
  if (t.startsWith('"')) {
    if (!t.endsWith('"') || t.length < 2) throw new Error(`${where}: an unclosed quote`);
    return JSON.parse(t);
  }
  if (t.startsWith("'")) {
    if (!t.endsWith("'") || t.length < 2) throw new Error(`${where}: an unclosed quote`);
    return t.slice(1, -1).replaceAll("''", "'");
  }
  if (/^[\[\]{}&*!|>%@`]/.test(t) || /:\s/.test(t) || t.includes(' #')) throw new Error(`${where}: ${JSON.stringify(t)} is not a plain word`);
  return t;
}

function flowList(text, where) {
  const t = text.trim();
  if (!t.startsWith('[') || !t.endsWith(']')) throw new Error(`${where}: an unclosed list`);
  const inner = t.slice(1, -1).trim();
  if (inner === '') return [];
  const items = [];
  let quote = null;
  let start = 0;
  for (let i = 0; i <= inner.length; i++) {
    const c = inner[i];
    if (quote) {
      if (c === quote) quote = null;
    } else if (c === '"' || c === "'") {
      quote = c;
    } else if (c === ',' || i === inner.length) {
      items.push(scalar(inner.slice(start, i), where));
      start = i + 1;
    } else if (c === '[' || c === ']' || c === '{' || c === '}') {
      throw new Error(`${where}: a list inside a list`);
    }
  }
  if (quote) throw new Error(`${where}: an unclosed quote`);
  return items;
}

function value(text, where) {
  return text.trim().startsWith('[') ? flowList(text, where) : scalar(text, where);
}

// Reads the closed form: top-level `key: value`, and `adds:` either `none` or
// followed by indented `key: value` lines. Anything else is an error naming
// the line.
export function parse(text, where = FILE) {
  if (text.includes('\t')) throw new Error(`${where}: a tab`);
  const out = {};
  let block = null;
  text.split('\n').forEach((raw, i) => {
    const at = `${where}:${i + 1}`;
    const line = stripComment(raw);
    if (line.trim() === '') return;
    const indented = /^\s/.test(line);
    const m = line.trim().match(/^([A-Za-z_][\w-]*):(?:\s+(.*))?$/);
    if (!m) throw new Error(`${at}: not a "key: value" line`);
    const [, key, rest = ''] = m;
    if (indented) {
      if (!block) throw new Error(`${at}: an indented line under no key`);
      if (key in block) throw new Error(`${at}: ${key} twice`);
      block[key] = value(rest, at);
      return;
    }
    if (key in out) throw new Error(`${at}: ${key} twice`);
    if (rest.trim() === '') {
      block = {};
      out[key] = block;
    } else {
      block = null;
      out[key] = value(rest, at);
    }
  });
  for (const [k, v] of Object.entries(out)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0) {
      throw new Error(`${where}: ${k} has no value`);
    }
  }
  return out;
}

export function read(root, id) {
  const file = path.join(root, 'recipes', id, FILE);
  if (!fs.existsSync(file)) throw new Error(`recipes/${id}/${FILE} is missing`);
  const text = fs.readFileSync(file, 'utf8');
  return { text, data: parse(text, `recipes/${id}/${FILE}`) };
}

function values(v) {
  if (Array.isArray(v)) return v;
  if (v && typeof v === 'object') return Object.values(v).flatMap(values);
  return [v];
}

// Every way a Recipe's file is out of form, as sentences naming the cause.
// Empty when it is in form.
export function problems(root, id) {
  const where = `recipes/${id}/${FILE}`;
  let manifest;
  let file;
  try {
    manifest = readManifest(root, id);
    file = read(root, id);
  } catch (e) {
    return [e.message];
  }
  const { text, data } = file;
  const out = [];
  const expo = fs.existsSync(path.join(root, 'recipes', id, 'code/package.json'));
  const allowed = manifest.kind === 'base' ? [...BASE_KEYS, ...(expo ? OPTIONAL_BASE_KEYS : [])] : FEATURE_KEYS;
  for (const key of Object.keys(data)) {
    if (allowed.includes(key)) continue;
    if (manifest.kind === 'feature' && [...BASE_KEYS, ...OPTIONAL_BASE_KEYS].includes(key)) out.push(`${where}: a feature may not state ${key}; only extends and adds`);
    else if (manifest.kind === 'base' && OPTIONAL_BASE_KEYS.includes(key)) out.push(`${where}: only an Expo base may state ${key}`);
    else out.push(`${where}: ${key} is not a Conventions key`);
  }
  for (const key of allowed) if (!(key in data)) out.push(`${where}: a ${manifest.kind} needs ${key}`);
  for (const key of LIST_KEYS) {
    if (key in data && !Array.isArray(data[key])) out.push(`${where}: ${key} must be a list`);
  }
  for (const key of ['language', 'runtime', 'runner', 'command', 'file_pattern']) {
    if (manifest.kind === 'base' && key in data && typeof data[key] !== 'string') out.push(`${where}: ${key} must be one value, not a list`);
  }
  if (manifest.kind === 'base') {
    if (typeof data.runtime === 'string' && /\d/.test(data.runtime)) out.push(`${where}: runtime holds a digit; names only, no version`);
    for (const f of Array.isArray(data.setup_files) ? data.setup_files : []) {
      if (typeof f === 'string' && !fs.existsSync(path.join(root, 'recipes', id, 'code', f))) out.push(`${where}: setup_files names ${f}, which code/ does not hold`);
    }
    try {
      const commands = checkCommands(root);
      const want = expo ? commands.node : commands.rails;
      if (data.command !== want) out.push(`${where}: command ${JSON.stringify(data.command)} differs from recipes/check's ${JSON.stringify(want)}`);
    } catch (e) {
      out.push(e.message);
    }
  } else {
    const want = extendsOf(manifest);
    if ('extends' in data && JSON.stringify(data.extends) !== JSON.stringify(want)) {
      out.push(`${where}: extends ${JSON.stringify(data.extends)} differs from recipe.yml's fits then builds_on ${JSON.stringify(want)}`);
    }
    const first = text.split('\n').find((l) => l.trim() !== '') ?? '';
    if (first !== headerLine(manifest)) out.push(`${where}: the first line is not ${JSON.stringify(headerLine(manifest))}`);
    const adds = data.adds;
    if ('adds' in data && adds !== 'none') {
      if (!adds || typeof adds !== 'object' || Array.isArray(adds)) {
        out.push(`${where}: adds must be the word none or additions of ${ADDABLE_KEYS.join(', ')}`);
      } else {
        for (const key of Object.keys(adds)) {
          if (!ADDABLE_KEYS.includes(key)) out.push(`${where}: adds may not state ${key}; only ${ADDABLE_KEYS.join(', ')}`);
        }
      }
    }
  }
  for (const v of values(data)) {
    if (typeof v !== 'string') {
      out.push(`${where}: ${JSON.stringify(v)} is not a plain word`);
      continue;
    }
    if (v.length > MAX_VALUE) out.push(`${where}: a value runs past ${MAX_VALUE} characters: ${JSON.stringify(v)}`);
    if (v.includes('`')) out.push(`${where}: a value holds a backtick: ${JSON.stringify(v)}`);
    if (/[\r\n]/.test(v)) out.push(`${where}: a value holds a newline: ${JSON.stringify(v)}`);
    if (CODE_PATHS.some((p) => v.startsWith(p))) out.push(`${where}: a value is a code path: ${JSON.stringify(v)}`);
  }
  return out;
}

function asList(v) {
  return v === undefined ? [] : Array.isArray(v) ? v : [v];
}

// The merged view of `id` laid on `base`.
export function merged(root, id, base) {
  const manifest = readManifest(root, id);
  if (manifest.kind === 'base') base = id;
  base ??= manifest.fits.length === 1 ? manifest.fits[0] : null;
  if (!base) throw new Error(`${id} fits ${manifest.fits.join(', ')}; name one with --base`);
  if (manifest.kind !== 'base' && !manifest.fits.includes(base)) throw new Error(`${id} does not fit ${base}`);
  const view = { ...read(root, base).data };
  view.test_dirs = [...view.test_dirs];
  view.file_pattern = [view.file_pattern];
  view.frameworks = [...view.frameworks];
  view.setup_files = [...(view.setup_files ?? [])];
  view.fakes = [...(view.fakes ?? [])];
  const chain = manifest.kind === 'base' ? [] : [...beneath(root, id), id];
  for (const d of chain) {
    const adds = read(root, d).data.adds;
    if (adds === 'none') continue;
    for (const key of ADDABLE_KEYS) {
      for (const v of asList(adds[key])) if (!view[key].includes(v)) view[key].push(v);
    }
  }
  return { base, chain, view };
}

const quote = (v) => (/^[\w./-]+$/.test(v) && !/^\d/.test(v) ? v : JSON.stringify(v));

export function render({ base, chain, view }, id) {
  const order = [base, ...chain].join(', then ');
  const lines = [`# The Conventions of ${id} on ${base}, merged: ${order}.`];
  for (const key of [...BASE_KEYS, ...OPTIONAL_BASE_KEYS.filter((k) => view[k].length)]) {
    const v = view[key];
    if (Array.isArray(v)) lines.push(`${key}: ${key === 'file_pattern' && v.length === 1 ? quote(v[0]) : `[${v.map(quote).join(', ')}]`}`);
    else lines.push(`${key}: ${v}`);
  }
  return `${lines.join('\n')}\n`;
}

function main(args) {
  const i = args.indexOf('--base');
  const base = i === -1 ? undefined : args[i + 1];
  const rest = i === -1 ? args : args.filter((_, j) => j !== i && j !== i + 1);
  const id = rest[0];
  if (!id || rest.length > 1) {
    console.error('usage: node ops/recipe-conventions.mjs <id> [--base <id>]');
    process.exit(2);
  }
  const root = process.env.RECIPE_CONVENTIONS_ROOT || process.cwd();
  try {
    const bad = [id, ...(readManifest(root, id).kind === 'base' ? [] : [...readManifest(root, id).fits, ...beneath(root, id)])]
      .flatMap((r) => problems(root, r));
    if (bad.length) {
      for (const b of bad) console.error(b);
      process.exit(1);
    }
    process.stdout.write(render(merged(root, id, base), id));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
