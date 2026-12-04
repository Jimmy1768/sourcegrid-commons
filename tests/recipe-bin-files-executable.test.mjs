import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// recipes/check runs a Recipe's bin files directly (bin/setup, bin/rails,
// bin/rubocop, bin/brakeman), so a copy of one that is not executable stops
// the check with exit 127. Every tracked recipes/*/code/bin/* file is mode
// 100755, as the Rails generator makes them.
const entries = execFileSync('git', ['ls-files', '-s', '-z', '--', 'recipes/*/code/bin/*'], {
  encoding: 'utf8'
})
  .split('\0')
  .filter(Boolean)
  .map((line) => {
    const [meta, file] = line.split('\t');
    return { mode: meta.split(' ')[0], file };
  })
  .filter(({ file }) => /^recipes\/[^/]+\/code\/bin\/[^/]+$/.test(file));

test('every Recipe bin file is executable', () => {
  assert.ok(entries.length > 0, 'expected at least one tracked recipes/*/code/bin/* file');

  const notExecutable = entries.filter(({ mode }) => mode !== '100755').map(({ file, mode }) => `${file} (${mode})`);

  assert.deepEqual(notExecutable, [], `not mode 100755: ${notExecutable.join(', ')}`);
});
