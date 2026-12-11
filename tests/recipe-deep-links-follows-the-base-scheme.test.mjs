import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// deep-links reads links in the base's scheme and leaves the base's app.json
// alone, since universal links need the project's own domain. This holds it to
// that: the scheme its README and tests use is the one the mobile-app base's
// app.json names, it lays no app.json or package.json, and the README names
// the two calls src/links.ts exports and the not-found screen it lays.

const root = 'recipes/deep-links';
const scheme = JSON.parse(fs.readFileSync('recipes/mobile-app/code/app.json', 'utf8')).expo.scheme;
const readme = fs.readFileSync(`${root}/README.md`, 'utf8');
const links = fs.readFileSync(`${root}/code/src/links.ts`, 'utf8');
const tests = fs.readFileSync(`${root}/code/__tests__/links.test.ts`, 'utf8');

test("the README's and tests' links use the base's scheme", () => {
  assert.equal(typeof scheme, 'string');
  assert.ok(readme.includes(`npx uri-scheme open ${scheme}://`), `README's simulator link is not in ${scheme}://`);
  assert.ok(tests.includes(`scheme: "${scheme}"`), `links.test.ts does not mock the scheme ${scheme}`);
  const others = [...readme.matchAll(/`(\w+):\/\/[^`]*`/g)].map((m) => m[1]).filter((s) => s !== scheme && s !== 'https');
  assert.deepEqual(others, [], 'README names a link in another scheme');
});

test('it lays no app.json and no package.json', () => {
  for (const file of ['app.json', 'package.json', 'package-lock.json']) {
    assert.equal(fs.existsSync(`${root}/code/${file}`), false, `${root}/code/${file} exists`);
  }
});

test('the README names each call src/links.ts exports for the app, and the not-found screen', () => {
  for (const name of ['parseLink', 'buildLink']) {
    assert.match(links, new RegExp(`export function ${name}\\(`), `src/links.ts does not export ${name}`);
    assert.ok(readme.includes(`\`${name}(`) || readme.includes(`\`${name}\``), `README does not name ${name}`);
  }
  assert.ok(fs.existsSync(`${root}/code/app/+not-found.tsx`));
  assert.ok(readme.includes('`app/+not-found.tsx`'));
});
