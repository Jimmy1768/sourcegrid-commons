import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The phone half of device pairing calls one route on the server and reads one
// answer. This holds the server half to what the phone calls: its routes file
// draws that route, and its README names the route, the body the phone sends
// and the fields the phone reads.

const phone = fs.readFileSync('recipes/device-pairing/code/src/pairing/redeem.ts', 'utf8');
const routes = fs.readFileSync('recipes/device-pairing-server/code/config/routes.rb', 'utf8');
const readme = fs.readFileSync('recipes/device-pairing-server/README.md', 'utf8');

const path = phone.match(/DEVICE_LINKS_PATH\s*=\s*"([^"]+)"/)?.[1];
const sent = phone.match(/postJson\(DEVICE_LINKS_PATH,\s*\{([^}]*)\}/)?.[1];
const read = phone.match(/export type Pairing = \{([^}]*)\}/)?.[1];
// Each property's name, written in full ("device_name: deviceName") or short
// ("code").
const keys = (s) => s.split(/[,;]/).map((p) => p.trim().split(/\s*:/)[0]).filter((k) => /^\w+$/.test(k));

test('the phone half names its route, its body and the fields it reads', () => {
  assert.match(path ?? '', /^\/\w+$/, 'redeem.ts has no DEVICE_LINKS_PATH');
  assert.ok(sent && keys(sent).length > 0, 'redeem.ts posts no body');
  assert.ok(read && keys(read).length > 0, 'redeem.ts reads no fields');
});

test("the server's routes file draws the phone's redeem as a create under /api/v1", () => {
  const resource = path.slice(1);
  const v1 = routes.slice(routes.indexOf('namespace :v1'));
  const drawn = [...v1.matchAll(new RegExp(`^\\s*resources :${resource}, only: (.+)$`, 'gm'))].map((m) => m[1]);
  assert.ok(drawn.some((only) => /\bcreate\b/.test(only)), `config/routes.rb draws no create for :${resource} under namespace :v1`);
});

test("the server's README names the route, the body and the answer's fields", () => {
  assert.ok(readme.includes(`\`POST /api/v1${path}\``), `README does not name POST /api/v1${path}`);
  for (const field of keys(sent)) {
    assert.match(readme, new RegExp(`\\{[^}]*\\b${field}\\b[^}]*\\}`), `README's redeem body does not name ${field}`);
  }
  for (const field of keys(read)) {
    assert.match(readme, new RegExp(`"${field}"`), `README's redeem answer does not name "${field}"`);
  }
});
