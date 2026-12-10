import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// A Recipe taken from one of the Director's own apps carries that app's
// behaviour, never its names. That app's own words (temple, tenant,
// templemate) appear in no tracked file inside a Recipe's folder, its README's
// Source line included, which names the source files without their folders.
// recipes/REGISTRY.md is the registry, not a Recipe, and is not read.
const words = /\b(temples?|tenants?|templemates?)\b/i;

const files = execFileSync('git', ['ls-files', '-z', '--', 'recipes/*/*'], { encoding: 'utf8' })
  .split('\0')
  .filter((file) => /^recipes\/[^/]+\/.+/.test(file));

test("no Recipe file holds the source app's names", () => {
  assert.ok(files.length > 0, 'expected tracked files inside recipes/<id>/');

  const holding = files.filter((file) => words.test(fs.readFileSync(file, 'utf8')));

  assert.deepEqual(holding, [], `the source app's names appear in: ${holding.join(', ')}`);
});
