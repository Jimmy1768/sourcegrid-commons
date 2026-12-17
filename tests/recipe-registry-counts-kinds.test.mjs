import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The Counts line of recipes/REGISTRY.md names how many built Recipes are bases
// and how many are features: "Built: <n> of <m> rows (three bases, eleven
// features)". Those words are counted here from the `kind` in each built row's
// recipe.yml, so a Recipe built or retired without the Counts line following
// fails. Rows not built are not counted, even when their folder exists.
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
// Past nineteen, as tests/fraction-pictures-registry.test.cjs spells it: the
// tens, then a hyphen and the unit (twenty, twenty-three), to ninety-nine.
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const spell = (n) => (n < 20 ? words[n] : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? `-${words[n % 10]}` : '') : undefined);
const plural = (n, noun) => `${spell(n) ?? n} ${noun}${n === 1 ? '' : 's'}`;

test('the Counts line names the built bases and features the rows hold', () => {
  const registry = fs.readFileSync('recipes/REGISTRY.md', 'utf8');
  const built = registry
    .split('\n')
    .filter((line) => line.startsWith('| '))
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
    .filter((cells) => cells.length === 5 && cells[3] === 'built');
  assert.ok(built.length > 0, 'expected at least one built row');

  const kinds = { base: 0, feature: 0 };
  for (const [id] of built) {
    const manifest = `recipes/${id}/recipe.yml`;
    assert.ok(fs.existsSync(manifest), `built row ${id} has no ${manifest}`);
    const kind = fs.readFileSync(manifest, 'utf8').match(/^kind:\s*(\w+)\s*$/m)?.[1];
    assert.ok(kind in kinds, `${manifest} has kind ${kind}`);
    kinds[kind] += 1;
  }

  const parenthesis = registry.match(/^Built:\s*\d+ of \d+ rows \(([^)]*)\)/m)?.[1];
  assert.ok(parenthesis, 'the Counts line has a parenthesis after its row figures');
  assert.equal(parenthesis, `${plural(kinds.base, 'base')}, ${plural(kinds.feature, 'feature')}`);
});
