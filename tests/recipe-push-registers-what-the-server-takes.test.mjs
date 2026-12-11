import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The phone half of push registers with the server half, push-server. This
// holds the two to one contract: the path the phone posts to is the resource
// push-server's routes file draws, the fields it sends are the ones
// push-server's README names for that call, the platforms it sends are the
// ones push-server takes, and the package the phone adds is in its
// package.json and its lock.

const register = fs.readFileSync('recipes/push/code/src/push/register.ts', 'utf8');
const serverRoutes = fs.readFileSync('recipes/push-server/code/config/routes.rb', 'utf8');
const serverReadme = fs.readFileSync('recipes/push-server/README.md', 'utf8');
const serverModel = fs.readFileSync('recipes/push-server/code/app/models/push_token.rb', 'utf8');
const pkg = JSON.parse(fs.readFileSync('recipes/push/code/package.json', 'utf8'));
const lock = JSON.parse(fs.readFileSync('recipes/push/code/package-lock.json', 'utf8'));

const path = register.match(/PUSH_TOKENS_PATH = "([^"]+)"/)?.[1];
const body = register.match(/postJson\(\s*PUSH_TOKENS_PATH,\s*\{([^}]*)\}/)?.[1];
const fields = (body ?? '').split(',').map((part) => part.trim().split(/\s*:/)[0]).filter((k) => /^\w+$/.test(k));

test('the phone posts to the resource push-server draws, under /api/v1', () => {
  assert.match(path ?? '', /^\/\w+$/, 'register.ts has no PUSH_TOKENS_PATH');
  const v1 = serverRoutes.slice(serverRoutes.indexOf('namespace :v1'));
  assert.match(v1, new RegExp(`resources :${path.slice(1)}, only: %i\\[[^\\]]*\\bcreate\\b`), `push-server draws no create for ${path}`);
  assert.ok(serverReadme.includes(`\`POST /api/v1${path}\``), `push-server's README does not name POST /api/v1${path}`);
});

test("the fields the phone sends are the ones push-server's README names", () => {
  assert.ok(fields.length > 0, 'register.ts posts no body');
  const named = serverReadme.match(/`POST \/api\/v1\/\w+`: registers `\{([^}]*)\}`/)?.[1];
  assert.ok(named, "push-server's README names no body for the registration");
  assert.deepEqual([...fields].sort(), named.split(',').map((s) => s.trim()).sort());
});

test('the platforms the phone sends are the ones push-server takes', () => {
  const taken = serverModel.match(/PLATFORMS = %w\[([^\]]+)\]/)?.[1].trim().split(/\s+/);
  assert.ok(taken, 'push_token.rb names no PLATFORMS');
  for (const platform of ['android', 'ios']) {
    assert.ok(register.includes(`Platform.OS === "${platform}"`) || register.includes(`Platform.OS !== "${platform}"`), `register.ts does not handle ${platform}`);
    assert.ok(taken.includes(platform), `push-server does not take ${platform}`);
  }
});

test('expo-notifications is in its package.json and its lock', () => {
  assert.ok(pkg.dependencies['expo-notifications'], 'package.json does not name expo-notifications');
  assert.ok(lock.packages['node_modules/expo-notifications'], 'package-lock.json does not hold expo-notifications');
});
