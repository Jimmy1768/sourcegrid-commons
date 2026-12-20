const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = 'recipes/fraction-looks/';
const read = file => fs.readFileSync(root + file, 'utf8');

test('only the drawings, shared paths and their tests overlay fraction-pictures', async () => {
  const { readManifest, problems, merged } = await import('../ops/recipe-conventions.mjs');
  const id = 'fraction-looks';
  assert.match(read('recipe.yml'), /^id: fraction-looks$/m);
  assert.deepEqual(readManifest('.', id), {
    id, kind: 'feature', fits: ['mobile-app'], builds_on: ['fraction-pictures'],
  });
  assert.deepEqual(problems('.', id), []);
  assert.deepEqual(merged('.', id).chain, ['fraction-pictures', id]);
  assert.match(read('conventions.yml'), /^adds: none$/m);

  const files = [
    '__tests__/looks.test.ts', '__tests__/looks-through-answers.test.tsx',
    'src/pictures/FractionPicture.tsx', 'src/pictures/FractionPicture.web.tsx', 'src/pictures/looks.ts',
  ];
  const actual = fs.readdirSync(root + 'code', { recursive: true })
    .filter(file => fs.statSync(root + 'code/' + file).isFile());
  assert.deepEqual(actual.sort(), files.sort());
  const doc = read('README.md');
  assert.match(doc, /^[^#\n][^\n]{0,118}\.\n\n# /);
  assert.deepEqual([...doc.matchAll(/^## (.+)$/gm)].map(m => m[1]),
    ['What it is', 'The files', 'Generic names', 'What to wire', 'The tests', 'Checks it meets']);
  const wire = doc.split('## What to wire')[1].split('## The tests')[0];
  for (const file of files) {
    assert.ok(read('code/' + file).trim(), file);
    assert.ok((file.startsWith('src/') ? wire : doc).includes(file), file);
  }
});

test('B17 lists fraction-looks once at tier 3 with status —', () => {
  const registry = fs.readFileSync('recipes/REGISTRY.md', 'utf8');
  const pictures = registry.split(/^### B17\..*$/m)[1].split(/^### /m)[0];
  assert.match(pictures, /^\| fraction-looks \|[^|]+\| 3 \| — \|/m);
  assert.equal(registry.match(/^\| fraction-looks \|/gm)?.length, 1);
});
