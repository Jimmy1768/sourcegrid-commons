import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The console carries its own copy of the server half's pairing, so a phone
// built from device-pairing pairs with it unchanged. This holds the copy to
// the original: the pairing models and the token model are the server half's
// and api-sign-in's, the tables have the same columns, the routes file draws
// the phone's redeem under /api/v1, and the Gemfile change is rqrcode only.

const console_ = 'recipes/device-pairing-console/code';
const same = [
  ['app/models/pairing_code.rb', 'recipes/device-pairing-server/code/app/models/pairing_code.rb'],
  ['app/models/device_link.rb', 'recipes/device-pairing-server/code/app/models/device_link.rb'],
  ['app/models/api_token.rb', 'recipes/api-sign-in/code/app/models/api_token.rb'],
];
const migrations = [
  ['create_pairing_codes', 'recipes/device-pairing-server/code/db/migrate'],
  ['create_device_links', 'recipes/device-pairing-server/code/db/migrate'],
  ['create_api_tokens', 'recipes/api-sign-in/code/db/migrate'],
];
const bodyOf = (dir, name) => {
  const file = fs.readdirSync(dir).find((f) => f.endsWith(`_${name}.rb`));
  assert.ok(file, `${dir} has no ${name} migration`);
  return fs.readFileSync(`${dir}/${file}`, 'utf8');
};

test("its pairing and token models are the server half's and api-sign-in's", () => {
  for (const [mine, theirs] of same) {
    assert.equal(fs.readFileSync(`${console_}/${mine}`, 'utf8'), fs.readFileSync(theirs, 'utf8'), `${mine} differs from ${theirs}`);
  }
});

test('its tables are the same as theirs', () => {
  for (const [name, dir] of migrations) {
    assert.equal(bodyOf(`${console_}/db/migrate`, name), bodyOf(dir, name), `${name} differs`);
  }
});

test("its routes draw the phone's redeem under /api/v1", () => {
  const phone = fs.readFileSync('recipes/device-pairing/code/src/pairing/redeem.ts', 'utf8');
  const path = phone.match(/DEVICE_LINKS_PATH\s*=\s*"\/(\w+)"/)?.[1];
  assert.ok(path, 'redeem.ts has no DEVICE_LINKS_PATH');
  const routes = fs.readFileSync(`${console_}/config/routes.rb`, 'utf8');
  const v1 = routes.slice(routes.indexOf('namespace :v1'));
  assert.match(v1, new RegExp(`resources :${path}, only: :create`));
});

test("its Gemfile is sign-in's with rqrcode added and nothing else", () => {
  const lines = (file) => fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.trim() && !l.trim().startsWith('#'));
  const mine = lines(`${console_}/Gemfile`);
  const theirs = lines('recipes/sign-in/code/Gemfile');
  assert.deepEqual(mine.filter((l) => !theirs.includes(l)), ['gem "rqrcode"']);
  assert.deepEqual(theirs.filter((l) => !mine.includes(l)), []);
});
