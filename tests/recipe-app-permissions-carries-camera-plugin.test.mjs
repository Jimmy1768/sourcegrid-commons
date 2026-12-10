import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The mobile-app base stays bare: its app.json asks for no camera. The
// app-permissions feature carries the camera's setting: the app.json it lays
// over the base's is the base's own with the expo-camera plugin and its
// permission text added, so a feature laid on it (device-pairing) can open the
// camera on a real phone. A relation check, read from the two files.
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).expo;
const pluginName = (plugin) => (Array.isArray(plugin) ? plugin[0] : plugin);

const base = read('recipes/mobile-app/code/app.json');
const laid = read('recipes/app-permissions/code/app.json');

test("app-permissions lays an app.json with the camera plugin and the base's own plugins", () => {
  const names = laid.plugins.map(pluginName);
  for (const own of base.plugins.map(pluginName)) assert.ok(names.includes(own), `the laid app.json drops ${own}`);
  const camera = laid.plugins.find((plugin) => pluginName(plugin) === 'expo-camera');
  assert.ok(camera, 'the laid app.json has no expo-camera plugin');
  assert.ok(Array.isArray(camera) && typeof camera[1]?.cameraPermission === 'string' && camera[1].cameraPermission.trim(),
    'the expo-camera plugin carries no camera permission text');
});

test("the laid app.json is the base's own apart from its plugins", () => {
  const { plugins: _laid, ...laidRest } = laid;
  const { plugins: _base, ...baseRest } = base;
  assert.deepEqual(laidRest, baseRest);
});

test("the base's app.json asks for no camera", () => {
  assert.ok(!base.plugins.map(pluginName).includes('expo-camera'), 'the base app.json has the expo-camera plugin');
});
