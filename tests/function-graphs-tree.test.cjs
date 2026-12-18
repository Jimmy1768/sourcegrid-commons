const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = file => fs.readFileSync('recipes/function-graphs/' + file, 'utf8');

test('function graphs extend the fraction renderer table on mobile without another package set', () => {
  assert.match(read('recipe.yml'), /^fits: \[mobile-app\]$/m);
  assert.match(read('recipe.yml'), /^builds_on: \[fraction-pictures\]$/m);
  assert.equal(fs.existsSync('recipes/function-graphs/code/package.json'), false);
  const doc = read('README.md');
  assert.match(doc, /^[^#\n][^\n]{0,118}\.\n\n# /);
  assert.deepEqual([...doc.matchAll(/^## (.+)$/gm)].map(m => m[1]),
    ['What it is', 'The files', 'Generic names', 'What to wire', 'The tests', 'Checks it meets']);
  const wire = doc.split('## What to wire')[1].split('## The tests')[0];
  assert.ok(wire.includes('src/pictures/renderers.ts'));
  for (const name of ['graph.ts', 'graphGeometry.ts', 'GraphBlock.tsx', 'renderers.ts']) {
    assert.ok(read('code/src/pictures/' + name).trim());
    assert.ok(doc.includes(name));
  }
});

test('the mobile registry lists the graph Recipe once as built', () => {
  const registry = fs.readFileSync('recipes/REGISTRY.md', 'utf8');
  const mobile = registry.split(/^### B17\..*$/m)[1].split(/^### /m)[0];
  assert.match(mobile, /^\| function-graphs \|[^|]+\| 3 \| built \|/m);
  assert.equal(registry.match(/^\| function-graphs \|/gm)?.length, 1);
});
