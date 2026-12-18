const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const id = 'chat-keyboard';
const read = file => fs.readFileSync('recipes/' + id + '/' + file, 'utf8');

test('chat-keyboard adds the route, components and tests to device-builds on mobile-app', async () => {
  const { readManifest, problems } = await import('../ops/recipe-conventions.mjs');
  assert.match(read('recipe.yml'), /^id: chat-keyboard$/m);
  assert.deepEqual(readManifest('.', id), {
    id, kind: 'feature', fits: ['mobile-app'], builds_on: ['device-builds'],
  });
  assert.deepEqual(problems('.', id), []);
  const doc = read('README.md');
  assert.match(doc, /^[^#\n][^\n]{0,118}\.\n\n# /);
  assert.deepEqual([...doc.matchAll(/^## (.+)$/gm)].map(m => m[1]),
    ['What it is', 'The files', 'Generic names', 'What to wire', 'The tests', 'Checks it meets']);
  for (const file of [
    'app/chat.tsx', 'src/chat/ChatScreen.tsx', 'src/chat/ChatInput.tsx',
    'src/chat/KeyboardRoot.tsx', '__tests__/chat.test.jsx',
  ]) {
    assert.ok(read('code/' + file).trim(), file);
    assert.ok(doc.includes(file), file);
  }
});

test('the mobile registry lists chat-keyboard once at tier 3 with status —', () => {
  const registry = fs.readFileSync('recipes/REGISTRY.md', 'utf8');
  const mobile = registry.split(/^### B10\..*$/m)[1].split(/^### /m)[0];
  assert.match(mobile, /^\| chat-keyboard \|[^|]+\| 3 \| — \|/m);
  assert.equal(registry.match(/^\| chat-keyboard \|/gm)?.length, 1);
});
