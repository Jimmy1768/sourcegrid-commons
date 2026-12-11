import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// ota-updates downloads an update and leaves restarting to the app. This
// holds it to that, and its README and app.json to its code: only
// applyUpdate restarts, its app.json is the base's with only the update keys
// added, the update address it lays is the placeholder the README tells the
// project to replace, and expo-updates is in its package.json and its lock.

const root = 'recipes/ota-updates';
// The code only: comments may name what the code must not call.
const code = (file) => fs.readFileSync(file, 'utf8').replace(/^\s*\/\/.*$/gm, '');
const updates = code(`${root}/code/src/updates.ts`);
const hook = code(`${root}/code/src/useUpdateCheck.ts`);
const readme = fs.readFileSync(`${root}/README.md`, 'utf8');
const app = JSON.parse(fs.readFileSync(`${root}/code/app.json`, 'utf8')).expo;
const base = JSON.parse(fs.readFileSync('recipes/mobile-app/code/app.json', 'utf8')).expo;
const pkg = JSON.parse(fs.readFileSync(`${root}/code/package.json`, 'utf8'));
const lock = JSON.parse(fs.readFileSync(`${root}/code/package-lock.json`, 'utf8'));

const functionBody = (text, name) => {
  const start = text.indexOf(`export async function ${name}(`);
  assert.notEqual(start, -1, `no ${name}`);
  const next = text.indexOf('\nexport ', start + 1);
  return text.slice(start, next < 0 ? text.length : next);
};

test('only applyUpdate restarts the app', () => {
  assert.match(functionBody(updates, 'applyUpdate'), /reloadAsync\(/);
  assert.doesNotMatch(functionBody(updates, 'checkForUpdate'), /reloadAsync|applyUpdate/);
  assert.doesNotMatch(hook, /reloadAsync|applyUpdate/);
});

test("its app.json is the base's with only runtimeVersion and updates added", () => {
  const rest = Object.fromEntries(Object.entries(app).filter(([key]) => key !== 'runtimeVersion' && key !== 'updates'));
  assert.deepEqual(rest, base);
  assert.ok(app.runtimeVersion && app.updates);
});

test('the update address it lays is the placeholder the README says to replace', () => {
  assert.ok(app.updates.url, 'app.json names no updates.url');
  assert.ok(readme.includes(`\`${app.updates.url}\``), `README does not name ${app.updates.url}`);
  const placeholder = app.updates.url.split('/').pop();
  assert.ok(readme.includes(`replaces \`${placeholder}\``), `README does not tell the project to replace ${placeholder}`);
});

test('expo-updates is in its package.json and its lock', () => {
  assert.ok(pkg.dependencies['expo-updates']);
  assert.ok(lock.packages['node_modules/expo-updates']);
});
