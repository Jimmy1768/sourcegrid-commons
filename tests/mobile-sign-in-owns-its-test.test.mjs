import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// recipes/check lays a feature's files over its base and refuses one that
// changes a base file its README's "What to wire" does not name. The
// mobile-sign-in feature replaces the base's first screen, so it carries its
// own test of that screen, under the base test's name, and names it there.
const feature = 'recipes/mobile-sign-in';
const own = `${feature}/code/__tests__/home-screen.test.js`;
const base = 'recipes/mobile-app/code/__tests__/home-screen.test.js';

test("mobile-sign-in carries and names its own test of the first screen", () => {
  const readme = fs.readFileSync(`${feature}/README.md`, 'utf8');
  const wire = readme.split(/^## /m).find((section) => section.startsWith('What to wire')) ?? '';
  assert.match(wire, /__tests__\/home-screen\.test\.js/, 'What to wire must name __tests__/home-screen.test.js');

  assert.ok(fs.existsSync(own), `${own} must exist`);
  assert.notEqual(fs.readFileSync(own, 'utf8'), fs.readFileSync(base, 'utf8'), `${own} must differ from the base's test`);
});
