import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// The Ruby tests in tests/ (direct children, *.rb) are run by nothing else:
// the node whole set runs tests/*.test.{mjs,cjs,js}, and spec/ holds its own.
// This runs each with ruby from the repository root, with LC_ALL=C so the
// locale cannot hide an encoding fault, and fails, naming the file, its exit
// status and the last lines of its output, if one exits non-zero, or if none
// is found. test/ (singular) is not run here.

const found = fs
  .readdirSync('tests', { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.rb'))
  .map((entry) => path.join('tests', entry.name))
  .sort();

test('each tests/*.rb runs under LC_ALL=C and exits 0', () => {
  assert.ok(found.length > 0, 'no tests/*.rb found');
  const failed = [];
  for (const file of found) {
    const run = spawnSync('ruby', [file], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
    if (run.status !== 0) {
      const tail = `${run.stdout ?? ''}${run.stderr ?? ''}`.trim().split('\n').slice(-6).join(' | ');
      failed.push(`${file} exited ${run.status ?? run.signal ?? run.error?.message}: ${tail}`);
    }
  }
  assert.deepEqual(failed, []);
});
