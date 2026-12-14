import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parse, merged, render, beneath, problems } from '../ops/recipe-conventions.mjs';

// ops/recipe-conventions.mjs: its reader agrees with Ruby's YAML on every file
// in the repository, and its merged view appends each feature's adds in the
// order recipes/check lays the features.

const ids = fs.readdirSync('recipes').filter((d) => fs.existsSync(`recipes/${d}/conventions.yml`)).sort();

test("its reader reads every conventions.yml as Ruby's YAML.safe_load does", () => {
  const ruby = spawnSync('ruby', ['-ryaml', '-rjson', '-e',
    'puts JSON.generate(ARGV.to_h { |f| [f, YAML.safe_load(File.read(f))] })', ...ids.map((id) => `recipes/${id}/conventions.yml`)], { encoding: 'utf8' });
  assert.equal(ruby.status, 0, ruby.stderr);
  const want = JSON.parse(ruby.stdout);
  for (const [file, data] of Object.entries(want)) assert.deepEqual(parse(fs.readFileSync(file, 'utf8'), file), data, file);
});

// A disposable repository: a base, a feature beneath, and a feature on both.
function fixture(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'conventions-view-'));
  fs.mkdirSync(path.join(root, 'recipes'));
  fs.copyFileSync('recipes/check', path.join(root, 'recipes/check'));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  return root;
}
const header = (ids) => `# Read after the Conventions of: ${ids.join(', ')}. Adds to them; changes none.\n`;
const repo = () => fixture({
  'recipes/b/recipe.yml': 'id: b\nkind: base\n',
  'recipes/b/code/.keep': '',
  'recipes/b/conventions.yml': 'language: Ruby\nruntime: Ruby, Rails\nrunner: minitest\ncommand: bin/rails test\ntest_dirs: [test]\nfile_pattern: "*_test.rb"\nframeworks: [rails/test_help]\n',
  'recipes/low/recipe.yml': 'id: low\nkind: feature\nfits: [b]\n',
  'recipes/low/conventions.yml': `${header(['b'])}extends: [b]\nadds:\n  frameworks: [webmock]\n`,
  'recipes/top/recipe.yml': 'id: top\nkind: feature\nfits: b\nbuilds_on: low\n',
  'recipes/top/conventions.yml': `${header(['b', 'low'])}extends: [b, low]\nadds:\n  test_dirs: [spec]\n  file_pattern: "*_spec.rb"\n  frameworks: [webmock, rspec]\n`,
});

test('the merged view is the base, then each feature beneath, then the Recipe, appended once each', () => {
  const root = repo();
  try {
    const { base, chain, view } = merged(root, 'top');
    assert.equal(base, 'b');
    assert.deepEqual(chain, [...beneath(root, 'top'), 'top']);
    assert.deepEqual(view.test_dirs, ['test', 'spec']);
    assert.deepEqual(view.file_pattern, ['*_test.rb', '*_spec.rb']);
    assert.deepEqual(view.frameworks, ['rails/test_help', 'webmock', 'rspec']);
    assert.equal(view.command, 'bin/rails test');
    assert.deepEqual(merged(root, 'b').view.frameworks, ['rails/test_help']);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('the command line prints the merged view, and stops naming the cause on a file out of form', () => {
  const root = repo();
  try {
    const run = (id) => spawnSync(process.execPath, [path.resolve('ops/recipe-conventions.mjs'), id], { cwd: root, encoding: 'utf8' });
    const ok = run('top');
    assert.equal(ok.status, 0, ok.stderr);
    assert.equal(ok.stdout, render(merged(root, 'top'), 'top'));
    assert.match(ok.stdout, /^frameworks: \[rails\/test_help, webmock, rspec\]$/m);
    fs.appendFileSync(path.join(root, 'recipes/low/conventions.yml'), 'runner: rspec\n');
    const bad = run('top');
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /recipes\/low\/conventions\.yml: a feature may not state runner/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('every Recipe in the repository prints a merged view', () => {
  for (const id of ids) {
    const r = spawnSync(process.execPath, ['ops/recipe-conventions.mjs', id], { encoding: 'utf8' });
    assert.equal(r.status, 0, `${id}: ${r.stderr}`);
    assert.match(r.stdout, /^command: /m, id);
  }
});

// An Expo base: setup_files and fakes, which only an Expo base may state, and
// a feature that adds a fake.
const expoRepo = (baseExtra) => fixture({
  'recipes/e/recipe.yml': 'id: e\nkind: base\n',
  'recipes/e/code/package.json': '{}\n',
  'recipes/e/code/jest.setup.js': '',
  'recipes/e/conventions.yml': `language: TypeScript\nruntime: Node, Expo\nrunner: jest\ncommand: npx jest --ci\ntest_dirs: [__tests__]\nfile_pattern: "*.test.ts"\nframeworks: [jest-expo]\n${baseExtra}`,
  'recipes/f/recipe.yml': 'id: f\nkind: feature\nfits: [e]\n',
  'recipes/f/conventions.yml': `${header(['e'])}extends: [e]\nadds:\n  fakes: ["expo-thing: rejects under test"]\n`,
});

test('an Expo base states setup_files and fakes, a feature adds a fake, and the view prints both', () => {
  const root = expoRepo('setup_files: [jest.setup.js]\nfakes: ["expo/fetch: rejects under test"]\n');
  try {
    assert.deepEqual(problems(root, 'e'), []);
    assert.deepEqual(problems(root, 'f'), []);
    const { view } = merged(root, 'f');
    assert.deepEqual(view.setup_files, ['jest.setup.js']);
    assert.deepEqual(view.fakes, ['expo/fetch: rejects under test', 'expo-thing: rejects under test']);
    assert.match(render(merged(root, 'f'), 'f'), /^setup_files: \[jest\.setup\.js\]$/m);
    assert.match(render(merged(root, 'f'), 'f'), /^fakes: \["expo\/fetch: rejects under test", "expo-thing: rejects under test"\]$/m);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('the form stays closed: setup_files not a list, a setup file code/ lacks, a Rails base with fakes, and an unknown key each fail', () => {
  const cases = [
    ['setup_files: jest.setup.js\n', /setup_files must be a list/],
    ['setup_files: [jest.missing.js]\n', /setup_files names jest\.missing\.js, which code\/ does not hold/],
    ['notes: [fast]\n', /notes is not a Conventions key/],
  ];
  for (const [extra, want] of cases) {
    const root = expoRepo(extra);
    try {
      assert.match(problems(root, 'e').join('\n'), want);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
  const rails = repo();
  try {
    fs.appendFileSync(path.join(rails, 'recipes/b/conventions.yml'), 'fakes: ["x: y"]\n');
    assert.match(problems(rails, 'b').join('\n'), /only an Expo base may state fakes/);
  } finally {
    fs.rmSync(rails, { recursive: true, force: true });
  }
});
