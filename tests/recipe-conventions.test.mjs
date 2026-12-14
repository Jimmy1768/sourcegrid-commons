import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { problems, BASE_KEYS, FEATURE_KEYS, ADDABLE_KEYS, OPTIONAL_BASE_KEYS, checkCommands } from '../ops/recipe-conventions.mjs';

// Every Recipe states its Conventions in recipes/<id>/conventions.yml, in the
// closed form recipes/README.md gives: the reviewer is handed that file and
// nothing else of the Recipe, so it must exist, hold only its keys, and say
// nothing that is code. A base: all seven keys, runtime with no digit, and the
// command recipes/check runs for its kind; an Expo base may add setup_files,
// each a file its code/ holds, and fakes. A feature: the header line naming
// its base and builds_on, extends equal to recipe.yml's fits then builds_on,
// and adds, none or additions to test_dirs, file_pattern and frameworks. No
// value runs past 80 characters, holds a backtick or a newline, or starts with
// app/, src/, lib/, config/ or db/. This reads every recipe.yml and names no
// count of Recipes.

const ids = fs.readdirSync('recipes').filter((d) => fs.existsSync(`recipes/${d}/recipe.yml`)).sort();

for (const id of ids) {
  test(`recipes/${id}/conventions.yml is in form`, () => {
    assert.deepEqual(problems('.', id), []);
  });
}

test('recipes/check and this test hold the same closed keys and the same commands', () => {
  const source = fs.readFileSync('recipes/check', 'utf8');
  const words = (name) => source.match(new RegExp(`^${name} = %w\\[([^\\]]*)\\]`, 'm'))?.[1].trim().split(/\s+/);
  assert.deepEqual(words('CONVENTION_KEYS'), BASE_KEYS);
  assert.deepEqual(words('FEATURE_CONVENTION_KEYS'), FEATURE_KEYS);
  assert.deepEqual(words('ADDABLE_CONVENTION_KEYS'), ADDABLE_KEYS);
  assert.deepEqual(words('OPTIONAL_CONVENTION_KEYS'), OPTIONAL_BASE_KEYS);
  assert.match(source, /^RAILS_TEST = STEPS\[1\]$/m);
  assert.match(source, /^NODE_TEST = NODE_STEPS\[1\]$/m);
  assert.deepEqual(checkCommands('.'), { rails: 'bin/rails test', node: 'npx jest --ci' });
});
