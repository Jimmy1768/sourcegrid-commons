// The app's config for each build, from app.json. Expo's build service sets
// BUILD_MODE from the profile in eas.json.
// - development: the identifiers gain ".dev" and the name " (dev)", so a
//   development build installs beside the store build.
// - testflight or production: the config is app.json's, and the build stops
//   while an identifier is still the placeholder, because an identifier is
//   permanent once a store has it.
// - anything else, or unset: the config is app.json's, unchanged.
const PLACEHOLDER = "com.example.mobileapp";
const STORE_MODES = ["testflight", "production"];

module.exports = ({ config }) => {
  const mode = process.env.BUILD_MODE;

  if (STORE_MODES.includes(mode)) {
    const left = [
      ["ios.bundleIdentifier", config.ios?.bundleIdentifier],
      ["android.package", config.android?.package],
    ].filter(([, value]) => value === PLACEHOLDER);
    if (left.length > 0) {
      throw new Error(
        `app.json's ${left.map(([key]) => key).join(" and ")} ${left.length > 1 ? "are" : "is"} still the placeholder ${PLACEHOLDER}: ` +
          `a ${mode} build needs the person's own identifier, because an identifier is permanent once a store has it.`,
      );
    }
    return config;
  }

  if (mode === "development") {
    return {
      ...config,
      name: `${config.name} (dev)`,
      ios: { ...config.ios, bundleIdentifier: `${config.ios.bundleIdentifier}.dev` },
      android: { ...config.android, package: `${config.android.package}.dev` },
    };
  }

  return config;
};
