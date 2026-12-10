import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// A Recipe that installs packages (its code/ holds a package.json) keeps
// node_modules out of git with a .gitignore of its own, and no tracked path
// under recipes/ is one those .gitignore files ignore. Everything is read from
// git's index and the tracked .gitignore files, with any user-wide excludes
// file switched off, so local state cannot change the answer.
const git = (...args) => execFileSync('git', ['-c', 'core.excludesFile=/dev/null', ...args], { encoding: 'utf8' });

const tracked = new Set(git('ls-files', '-z', '--', 'recipes').split('\0').filter(Boolean));
const packageDirs = [...tracked]
  .filter((file) => /^recipes\/[^/]+\/code\/package\.json$/.test(file))
  .map((file) => file.slice(0, -'package.json'.length))
  .sort();

const namesNodeModules = (text) =>
  text.split('\n').some((line) => /^\/?node_modules\/?$/.test(line.trim()));

test('every Recipe code/ with a package.json has a .gitignore naming node_modules', () => {
  assert.ok(packageDirs.length > 0, 'expected at least one tracked recipes/*/code/package.json');

  const missing = packageDirs.filter((dir) => {
    const ignore = `${dir}.gitignore`;
    return !tracked.has(ignore) || !namesNodeModules(git('show', `:${ignore}`));
  });

  assert.deepEqual(missing, [], `no .gitignore naming node_modules in: ${missing.join(', ')}`);
});

test('no tracked path under recipes/ is ignored by a .gitignore', () => {
  const ignored = git('ls-files', '-z', '-c', '-i', '--exclude-per-directory=.gitignore', '--', 'recipes')
    .split('\0')
    .filter(Boolean);

  assert.deepEqual(ignored, [], `tracked but ignored: ${ignored.join(', ')}`);
});
