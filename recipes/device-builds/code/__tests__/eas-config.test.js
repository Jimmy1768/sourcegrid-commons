// eas.json: the three build profiles and nothing that is the person's own.
const eas = require("../eas.json");

test("eas.json has exactly the three build profiles", () => {
  expect(Object.keys(eas.build).sort()).toEqual(["development", "production", "testflight"]);
});

test("development is a development client, installed internally, an APK on Android", () => {
  expect(eas.build.development).toEqual({
    developmentClient: true,
    distribution: "internal",
    android: { buildType: "apk" },
    env: { BUILD_MODE: "development" },
  });
});

test.each(["testflight", "production"])("%s is a store build, Release on iOS, with its own BUILD_MODE", (name) => {
  expect(eas.build[name]).toEqual({
    distribution: "store",
    ios: { buildConfiguration: "Release" },
    env: { BUILD_MODE: name },
  });
});

test("no submit block, no channel, no node pin and no cli.version", () => {
  expect(eas.submit).toBeUndefined();
  for (const profile of Object.values(eas.build)) {
    expect(profile.channel).toBeUndefined();
    expect(profile.node).toBeUndefined();
  }
  expect(eas.cli).toEqual({ appVersionSource: "local" });
});
