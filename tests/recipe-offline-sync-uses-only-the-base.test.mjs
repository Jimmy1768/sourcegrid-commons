import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// offline-sync works on what the mobile-app base already holds: AsyncStorage
// and the base's own API client, with no package of its own. This holds it to
// that, and its README to its code: every package its files import is one the
// base's package.json names, every file of the base it imports is there, it
// lays no package.json, and the outbox limit and AsyncStorage key the README
// states are the code's.

const root = 'recipes/offline-sync/code';
const dir = `${root}/src/offline`;
const base = JSON.parse(fs.readFileSync('recipes/mobile-app/code/package.json', 'utf8'));
const known = new Set([...Object.keys(base.dependencies), ...Object.keys(base.devDependencies)]);
const readme = fs.readFileSync('recipes/offline-sync/README.md', 'utf8');
const outbox = fs.readFileSync(`${dir}/outbox.ts`, 'utf8');
const sources = fs.readdirSync(dir).map((name) => [name, fs.readFileSync(`${dir}/${name}`, 'utf8')]);

const packageOf = (spec) => (spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]);

test("every package it imports is in the base's package.json, and every base file it imports exists", () => {
  for (const [name, text] of sources) {
    for (const [, spec] of text.matchAll(/from "([^"]+)"/g)) {
      if (spec.startsWith('.')) {
        const target = new URL(spec, `file:///${dir}/${name}`).pathname.slice(1);
        const found = ['.ts', '.tsx'].some((ext) => fs.existsSync(target + ext) || fs.existsSync(target.replace(`${root}/`, 'recipes/mobile-app/code/') + ext));
        assert.ok(found, `${name} imports ${spec}, which neither this Recipe nor the base holds`);
      } else {
        assert.ok(known.has(packageOf(spec)), `${name} imports ${spec}, which the base's package.json does not name`);
      }
    }
  }
});

test('it lays no package.json', () => {
  assert.equal(fs.existsSync(`${root}/package.json`), false);
});

test("the README's outbox limit and key are the code's", () => {
  const limit = outbox.match(/OUTBOX_LIMIT = (\d+)/)?.[1];
  const key = outbox.match(/OUTBOX_KEY = "([^"]+)"/)?.[1];
  assert.ok(limit && key, 'outbox.ts defines no OUTBOX_LIMIT or OUTBOX_KEY');
  assert.ok(readme.includes(`At most ${limit} writes wait`), `README does not say at most ${limit} writes wait`);
  assert.ok(readme.includes(`\`${key}\``), `README does not name the key ${key}`);
});
