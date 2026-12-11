import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// push-server sends to Expo's push service and nowhere else, and its README
// says where. This holds the README to the code: the endpoint and the variable
// the notifier reads are the ones the README names, the README names the
// routes the routes file draws, and no file the Recipe lays outside its tests
// names any other web address.

const root = 'recipes/push-server';
const notifier = fs.readFileSync(`${root}/code/app/services/push_notifier.rb`, 'utf8');
const routes = fs.readFileSync(`${root}/code/config/routes.rb`, 'utf8');
const readme = fs.readFileSync(`${root}/README.md`, 'utf8');

const endpoint = notifier.match(/^\s*URL = "([^"]+)"/m)?.[1];
const variable = notifier.match(/ENV\["(\w+)"\]/)?.[1];

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? files(full) : [full];
  });
}

test("the README names the notifier's endpoint and the variable that overrides it", () => {
  assert.match(endpoint ?? '', /^https:\/\//, 'push_notifier.rb defines no https URL');
  assert.ok(variable, 'push_notifier.rb reads no ENV variable for its endpoint');
  assert.ok(readme.includes(`\`${endpoint}\``), `README does not name ${endpoint}`);
  assert.ok(readme.includes(`\`${variable}\``), `README does not name ${variable}`);
});

test('the README names each route the routes file draws for push tokens', () => {
  const only = routes.match(/resources :push_tokens, only: %i\[([^\]]+)\]/)?.[1];
  assert.ok(only, 'config/routes.rb draws no push_tokens');
  const verbs = { create: 'POST /api/v1/push_tokens', destroy: 'DELETE /api/v1/push_tokens/:id' };
  for (const action of only.trim().split(/\s+/)) {
    assert.ok(verbs[action], `routes.rb draws push_tokens#${action}, which this test does not know`);
    assert.ok(readme.includes(`\`${verbs[action]}\``), `README does not name ${verbs[action]}`);
  }
});

test('no file the Recipe lays outside its tests names another web address', () => {
  const host = new URL(endpoint).host;
  const others = files(`${root}/code`)
    .filter((file) => !file.includes(`${path.sep}test${path.sep}`))
    .flatMap((file) => [...fs.readFileSync(file, 'utf8').matchAll(/https?:\/\/([\w.-]+)/g)].map((m) => [file, m[1]]))
    .filter(([, found]) => found !== host);
  assert.deepEqual(others, []);
});
