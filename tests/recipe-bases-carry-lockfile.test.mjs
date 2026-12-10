import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// A project gets a Recipe's packages by `npm ci --offline` from the Recipe's
// own package-lock.json, and nothing downstream can make a lock. So every
// tracked recipes/*/code/package.json has a tracked package-lock.json beside it.
const tracked = new Set(
  execFileSync('git', ['ls-files', '-z', '--', 'recipes/*/code/package.json', 'recipes/*/code/package-lock.json'], {
    encoding: 'utf8'
  })
    .split('\0')
    .filter(Boolean)
);

const manifests = [...tracked].filter((file) => /^recipes\/[^/]+\/code\/package\.json$/.test(file)).sort();

test('every Recipe package.json has a package-lock.json beside it', () => {
  assert.ok(manifests.length > 0, 'expected at least one tracked recipes/*/code/package.json');

  const unlocked = manifests.filter((file) => !tracked.has(file.replace(/package\.json$/, 'package-lock.json')));

  assert.deepEqual(unlocked, [], `no package-lock.json beside: ${unlocked.join(', ')}`);
});
