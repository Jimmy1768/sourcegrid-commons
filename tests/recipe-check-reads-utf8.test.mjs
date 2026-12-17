import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// recipes/check reads a Recipe's own files (README.md, recipe.yml,
// conventions.yml, package.json, files of the assembled app). With no
// encoding named, Ruby reads them in the shell's locale, and under LC_ALL=C a
// README holding a character past ASCII stops the check with "invalid byte
// sequence in US-ASCII". So every read in it names UTF-8. A static check: each
// call that reads a file must name an encoding on its own line.

const READS = /\b(?:File\.(?:read|readlines|foreach|binread)|IO\.(?:read|readlines|foreach)|YAML\.(?:load_file|safe_load_file)|JSON\.load_file)\(/;
const NAMED = /encoding:\s*"UTF-8"|"r:UTF-8"|mode:\s*"r:UTF-8"/;

test('every file read in recipes/check names UTF-8', () => {
  const lines = fs.readFileSync('recipes/check', 'utf8').split('\n');
  const reads = lines.map((text, i) => ({ text, line: i + 1 })).filter(({ text }) => READS.test(text) && !/^\s*#/.test(text));
  assert.ok(reads.length > 0, 'recipes/check reads no file: the pattern no longer matches its code');
  const unnamed = reads.filter(({ text }) => !NAMED.test(text));
  assert.deepEqual(unnamed.map(({ line, text }) => `recipes/check:${line}: ${text.trim()}`), []);
});
