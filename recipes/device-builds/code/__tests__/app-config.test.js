// app.config.js: app.json's config unchanged, a development form, and the
// guard that stops a store build while an identifier is the placeholder.
const appConfig = require("../app.config.js");
const appJson = require("../app.json");

const PLACEHOLDER = "com.example.mobileapp";
const withMode = (mode, config = appJson.expo) => {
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
const own = {
  ...appJson.expo,
  ios: { ...appJson.expo.ios, bundleIdentifier: "org.someone.app" },
  android: { ...appJson.expo.android, package: "org.someone.app" },
};

test("app.json carries the placeholder for both identifiers", () => {
  expect(appJson.expo.ios.bundleIdentifier).toBe(PLACEHOLDER);
  expect(appJson.expo.android.package).toBe(PLACEHOLDER);
});

test.each([undefined, "", "preview"])("BUILD_MODE %p returns app.json's config unchanged, and never throws", (mode) => {
  expect(withMode(mode)).toEqual(appJson.expo);
});

test("development appends .dev to both identifiers and (dev) to the name", () => {
  const config = withMode("development");
  expect(config.ios.bundleIdentifier).toBe(`${PLACEHOLDER}.dev`);
  expect(config.android.package).toBe(`${PLACEHOLDER}.dev`);
  expect(config.name).toBe(`${appJson.expo.name} (dev)`);
  expect(config.ios.supportsTablet).toBe(appJson.expo.ios.supportsTablet);
  expect(config.android.adaptiveIcon).toEqual(appJson.expo.android.adaptiveIcon);
  expect(appJson.expo.ios.bundleIdentifier).toBe(PLACEHOLDER);
});

test.each(["testflight", "production"])("%s throws while an identifier is the placeholder", (mode) => {
  expect(() => withMode(mode)).toThrow(/permanent once a store has it/);
  const iosOnly = { ...own, ios: { ...own.ios, bundleIdentifier: PLACEHOLDER } };
  expect(() => withMode(mode, iosOnly)).toThrow(/ios\.bundleIdentifier/);
  const androidOnly = { ...own, android: { ...own.android, package: PLACEHOLDER } };
  expect(() => withMode(mode, androidOnly)).toThrow(/android\.package/);
});

test.each(["testflight", "production"])("%s returns the config unchanged once both identifiers are the person's own", (mode) => {
  expect(withMode(mode, own)).toEqual(own);
});
