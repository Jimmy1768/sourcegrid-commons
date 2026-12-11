import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// camera-upload sends a photo to api-file-uploads. This holds the two to one
// contract: the path it posts to is the resource api-file-uploads draws, the
// multipart field is the one the server reads, the size it refuses before
// sending is the server's default limit, and the fields it reads from the
// answer are ones the server's README answers. Its app.json asks for no
// microphone.

const send = fs.readFileSync('recipes/camera-upload/code/src/upload/send.ts', 'utf8');
const routes = fs.readFileSync('recipes/api-file-uploads/code/config/routes.rb', 'utf8');
const controller = fs.readFileSync('recipes/api-file-uploads/code/app/controllers/api/v1/uploads_controller.rb', 'utf8');
const serverReadme = fs.readFileSync('recipes/api-file-uploads/README.md', 'utf8');
const app = JSON.parse(fs.readFileSync('recipes/camera-upload/code/app.json', 'utf8'));

const path = send.match(/UPLOADS_PATH = "([^"]+)"/)?.[1];

test('it posts to the resource api-file-uploads draws for create', () => {
  assert.match(path ?? '', /^\/\w+$/, 'send.ts has no UPLOADS_PATH');
  const v1 = routes.slice(routes.indexOf('namespace :v1'));
  assert.match(v1, new RegExp(`resources :${path.slice(1)}, only: %i\\[[^\\]]*\\bcreate\\b`));
});

test('the multipart field is the one the server reads', () => {
  const field = send.match(/form\.append\("(\w+)"/)?.[1];
  assert.ok(field, 'send.ts appends no field');
  assert.ok(controller.includes(`params[:${field}]`), `uploads_controller.rb does not read params[:${field}]`);
});

test("the size it refuses before sending is the server's default limit", () => {
  const phone = send.match(/MAX_UPLOAD_BYTES = (\d+)/)?.[1];
  const server = controller.match(/DEFAULT_MAX_BYTES = ([\d_]+)/)?.[1]?.replaceAll('_', '');
  assert.ok(phone && server);
  assert.equal(phone, server);
});

test("the fields it reads are in the server's answer", () => {
  const answer = serverReadme.match(/`POST \/api\/v1\/uploads`[^\n]*?201 `\{([^}]*)\}`/)?.[1];
  assert.ok(answer, "api-file-uploads' README names no 201 answer");
  for (const field of send.match(/export type Uploaded = \{([^}]*)\}/)[1].split(';').map((s) => s.trim().split(':')[0]).filter(Boolean)) {
    assert.ok(answer.includes(`"${field}"`), `the server's answer does not name ${field}`);
  }
});

test('its image-picker plugin asks for no microphone', () => {
  const plugin = app.expo.plugins.find((p) => Array.isArray(p) && p[0] === 'expo-image-picker');
  assert.ok(plugin, 'app.json has no expo-image-picker plugin');
  assert.equal(plugin[1].microphonePermission, false);
});
