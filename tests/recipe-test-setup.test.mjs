import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from '../ops/recipe-conventions.mjs';

// mobile-app's shared test setup, jest.setup.js, fakes the modules jest-expo
// cannot load in Node. Every Recipe that carries its own whole package.json on
// mobile-app loads the same setup file, and the base's Conventions name it, so
// the reviewer, who reads the Conventions and not the code, knows the fakes.

const base = 'recipes/mobile-app';
const jestOf = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).jest ?? {};
const fitsMobileApp = (id) => /^fits:\s*\[?\s*mobile-app\s*\]?\s*$/m.test(fs.readFileSync(`recipes/${id}/recipe.yml`, 'utf8'));
const ids = fs.readdirSync('recipes').filter((d) => fs.existsSync(`recipes/${d}/recipe.yml`));
const withPackage = ids.filter((id) => fs.existsSync(`recipes/${id}/code/package.json`) && (id === 'mobile-app' || fitsMobileApp(id)));

test("each package.json on mobile-app loads the base's setup file, which exists", () => {
  const want = jestOf(`${base}/code/package.json`).setupFiles;
  assert.ok(Array.isArray(want) && want.length > 0, 'mobile-app names no jest.setupFiles');
  for (const f of want) assert.ok(fs.existsSync(`${base}/code/${f.replace(/^\.\//, '')}`), `${f} is not in mobile-app/code`);
  for (const id of withPackage) assert.deepEqual(jestOf(`recipes/${id}/code/package.json`).setupFiles, want, `${id}'s package.json`);
});

test('the setup file fakes expo/fetch', () => {
  const text = fs.readFileSync(`${base}/code/jest.setup.js`, 'utf8');
  assert.match(text, /jest\.mock\(\s*["']expo\/fetch["']/);
});

test("mobile-app's Conventions name the setup file and the expo/fetch fake", () => {
  const conventions = parse(fs.readFileSync(`${base}/conventions.yml`, 'utf8'));
  const setup = jestOf(`${base}/code/package.json`).setupFiles.map((f) => f.replace(/^\.\//, ''));
  assert.deepEqual(conventions.setup_files, setup);
  assert.ok(conventions.fakes.some((f) => f.startsWith('expo/fetch:')), 'fakes names no expo/fetch');
});
