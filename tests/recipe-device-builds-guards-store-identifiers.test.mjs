import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

// device-builds lays what the phone and Expo's build service read: eas.json's
// three profiles, the app's identifiers as placeholders, app.config.js with
// its development form and its guard, and expo-dev-client in package.json and
// the lock. This holds those together, and the README to them: the guard
// stops a store build while a placeholder remains and never a development
// build, app.json is the base's with only the two identifiers added, and the
// README names each placeholder the person replaces.

const root = 'recipes/device-builds';
const require = createRequire(import.meta.url);
const eas = JSON.parse(fs.readFileSync(`${root}/code/eas.json`, 'utf8'));
const app = JSON.parse(fs.readFileSync(`${root}/code/app.json`, 'utf8')).expo;
const base = JSON.parse(fs.readFileSync('recipes/mobile-app/code/app.json', 'utf8')).expo;
const pkg = JSON.parse(fs.readFileSync(`${root}/code/package.json`, 'utf8'));
const lock = JSON.parse(fs.readFileSync(`${root}/code/package-lock.json`, 'utf8'));
const readme = fs.readFileSync(`${root}/README.md`, 'utf8');
const appConfig = require(`../${root}/code/app.config.js`);

const PLACEHOLDER = 'com.example.mobileapp';
const configFor = (mode, config) => {
  const before = process.env.BUILD_MODE;
  if (mode === undefined) delete process.env.BUILD_MODE;
  else process.env.BUILD_MODE = mode;
  try {
    return appConfig({ config });
  } finally {
    if (before === undefined) delete process.env.BUILD_MODE;
    else process.env.BUILD_MODE = before;
  }
};

test('eas.json has the three profiles, each with its BUILD_MODE, and no submit or channel', () => {
  assert.deepEqual(Object.keys(eas.build).sort(), ['development', 'production', 'testflight']);
  for (const [name, profile] of Object.entries(eas.build)) {
    assert.equal(profile.env?.BUILD_MODE, name);
    assert.equal(profile.channel, undefined, `${name} carries a channel`);
  }
  assert.equal(eas.build.development.developmentClient, true);
  assert.equal(eas.submit, undefined);
});

test("its app.json is the base's with only the two placeholder identifiers added", () => {
  assert.equal(app.ios.bundleIdentifier, PLACEHOLDER);
  assert.equal(app.android.package, PLACEHOLDER);
  const { bundleIdentifier, ...ios } = app.ios;
  const { package: androidPackage, ...android } = app.android;
  assert.deepEqual({ ...app, ios, android }, base);
});

test('the guard stops a store build while a placeholder remains, and never a development build', () => {
  for (const mode of ['testflight', 'production']) {
    assert.throws(() => configFor(mode, app), /permanent once a store has it/);
    const own = { ...app, ios: { ...app.ios, bundleIdentifier: 'org.someone.app' }, android: { ...app.android, package: 'org.someone.app' } };
    assert.deepEqual(configFor(mode, own), own);
  }
  assert.equal(configFor('development', app).ios.bundleIdentifier, `${PLACEHOLDER}.dev`);
  assert.deepEqual(configFor(undefined, app), app);
});

test('the README names each placeholder the person replaces, and the guard', () => {
  assert.match(readme, /^## Identifiers the person supplies$/m);
  assert.ok(readme.includes('`expo.ios.bundleIdentifier`') && readme.includes('`expo.android.package`'));
  assert.ok(readme.includes(`\`${PLACEHOLDER}\``));
  assert.ok(readme.includes('an identifier is permanent once a store has it'));
});

test('expo-dev-client is in its package.json and its lock', () => {
  assert.ok(pkg.dependencies['expo-dev-client']);
  assert.ok(lock.packages['node_modules/expo-dev-client']);
});
