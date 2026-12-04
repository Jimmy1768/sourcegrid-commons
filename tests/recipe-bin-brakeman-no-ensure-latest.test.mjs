import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// A Recipe's check passes or fails on the Recipe as its lockfile pins it, and
// asks nothing of the network. Brakeman's --ensure-latest asks the network for
// the newest release and fails when the pinned one is older, so no Recipe's
// bin/brakeman may carry it.
const binstubs = execFileSync('git', ['ls-files', '-z', '--', 'recipes/*/code/bin/brakeman'], {
  encoding: 'utf8'
})
  .split('\0')
  .filter((file) => /^recipes\/[^/]+\/code\/bin\/brakeman$/.test(file));

test('no Recipe bin/brakeman carries --ensure-latest', () => {
  assert.ok(binstubs.length > 0, 'expected at least one tracked recipes/*/code/bin/brakeman');

  const offending = binstubs.filter((file) => fs.readFileSync(file, 'utf8').includes('--ensure-latest'));

  assert.deepEqual(offending, [], `--ensure-latest found in: ${offending.join(', ')}`);
});
