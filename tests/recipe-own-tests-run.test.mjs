import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Some Recipes carry tests of their own README beside code/, in
// recipes/<id>/tests/. recipes/check lays only code/, and the whole set runs
// only tests/ and spec/, so nothing else runs them. This runs each with node
// from the repository root and fails, naming the file, if one exits non-zero,
// or if none is found.

const found = fs
  .readdirSync('recipes')
  .filter((id) => fs.existsSync(path.join('recipes', id, 'tests')))
  .flatMap((id) => fs.readdirSync(path.join('recipes', id, 'tests')).filter((f) => f.endsWith('.test.js')).map((f) => path.join('recipes', id, 'tests', f)))
  .sort();

test('each test under recipes/*/tests/ runs and exits 0', () => {
  assert.ok(found.length > 0, 'no recipes/*/tests/*.test.js found');
  const failed = [];
  for (const file of found) {
    const run = spawnSync(process.execPath, [file], { encoding: 'utf8' });
    if (run.status !== 0) failed.push(`${file} exited ${run.status}: ${(run.stderr || run.stdout).trim().split('\n').slice(0, 6).join(' | ')}`);
  }
  assert.deepEqual(failed, []);
});
