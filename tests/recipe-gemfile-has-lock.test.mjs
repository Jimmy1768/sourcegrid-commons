import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// recipes/check runs bin/setup, whose `bundle check || bundle install` resolves
// a Gemfile with no Gemfile.lock against rubygems.org and installs the newest
// gems. A Recipe's check passes or fails on the gems its lock pins and asks
// nothing of the network, so every tracked recipes/*/code/Gemfile has a
// tracked Gemfile.lock beside it.
const tracked = new Set(
  execFileSync('git', ['ls-files', '-z', '--', 'recipes/*/code/Gemfile', 'recipes/*/code/Gemfile.lock'], {
    encoding: 'utf8'
  })
    .split('\0')
    .filter(Boolean)
);

const gemfiles = [...tracked].filter((file) => /^recipes\/[^/]+\/code\/Gemfile$/.test(file)).sort();

test('every Recipe Gemfile has a Gemfile.lock beside it', () => {
  assert.ok(gemfiles.length > 0, 'expected at least one tracked recipes/*/code/Gemfile');

  const unlocked = gemfiles.filter((file) => !tracked.has(`${file}.lock`));

  assert.deepEqual(unlocked, [], `no Gemfile.lock beside: ${unlocked.join(', ')}`);
});
