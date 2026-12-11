import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// api-file-uploads takes Active Storage, which ships with Rails, and nothing
// else. This holds it to that, and its README to its code: its
// config/application.rb is the base's with only Active Storage lines added,
// the service it names is one config/storage.yml defines, it lays no Gemfile
// or lock, and the README names each route its routes file draws for uploads.

const root = 'recipes/api-file-uploads/code';
const base = fs.readFileSync('recipes/api-service/code/config/application.rb', 'utf8').split('\n');
const laid = fs.readFileSync(`${root}/config/application.rb`, 'utf8').split('\n');
const storage = fs.readFileSync(`${root}/config/storage.yml`, 'utf8');
const routes = fs.readFileSync(`${root}/config/routes.rb`, 'utf8');
const readme = fs.readFileSync('recipes/api-file-uploads/README.md', 'utf8');

const code = (lines) => lines.filter((line) => line.trim() !== '' && !line.trim().startsWith('#'));

test("its config/application.rb is the base's with only Active Storage lines added", () => {
  const baseCode = code(base);
  const laidCode = code(laid);
  for (const line of baseCode) assert.ok(laidCode.includes(line), `the laid application.rb drops the base's line: ${line.trim()}`);
  const added = laidCode.filter((line) => !baseCode.includes(line));
  assert.ok(added.length > 0, 'the laid application.rb adds nothing');
  for (const line of added) assert.match(line, /active_storage/, `the laid application.rb adds a line that is not Active Storage's: ${line.trim()}`);
});

test('the service application.rb names is one config/storage.yml defines', () => {
  const service = laid.join('\n').match(/config\.active_storage\.service = :(\w+)/)?.[1];
  assert.ok(service, 'application.rb names no Active Storage service');
  assert.match(storage, new RegExp(`^${service}:\\s*$`, 'm'), `config/storage.yml defines no ${service} service`);
});

test('it lays no Gemfile and no lock', () => {
  for (const file of ['Gemfile', 'Gemfile.lock']) assert.equal(fs.existsSync(`${root}/${file}`), false, `${root}/${file} exists`);
});

test('the README names each route the routes file draws for uploads', () => {
  const only = routes.match(/resources :uploads, only: %i\[([^\]]+)\]/)?.[1];
  assert.ok(only, 'config/routes.rb draws no uploads');
  const verbs = {
    index: 'GET /api/v1/uploads',
    show: 'GET /api/v1/uploads/:id',
    create: 'POST /api/v1/uploads',
    destroy: 'DELETE /api/v1/uploads/:id',
  };
  for (const action of only.trim().split(/\s+/)) {
    assert.ok(verbs[action], `routes.rb draws uploads#${action}, which this test does not know`);
    assert.ok(readme.includes(`\`${verbs[action]}\``), `README does not name ${verbs[action]}`);
  }
  for (const [, path] of routes.matchAll(/get "(uploads\/[^"]+)"/g)) {
    assert.ok(readme.includes(`\`GET /api/v1/${path}\``), `README does not name GET /api/v1/${path}`);
  }
});
