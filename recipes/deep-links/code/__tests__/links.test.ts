import { buildLink, parseLink } from "../src/links";

// The app config as a build of the app reads it: the base's scheme, and one
// domain for universal links, as a project adds its own.
jest.mock("expo-constants", () => ({
  __esModule: true,
  ExecutionEnvironment: { Bare: "bare", Standalone: "standalone", StoreClient: "storeClient" },
  default: {
    executionEnvironment: "standalone",
    expoConfig: {
      scheme: "mobileapp",
      ios: { associatedDomains: ["applinks:example.com"] },
      android: { intentFilters: [{ action: "VIEW", autoVerify: true, data: [{ scheme: "https", host: "example.com" }] }] },
    },
  },
}));

test("buildLink and parseLink round-trip a path with params", () => {
  const link = buildLink("dependents/3", { tab: "devices", name: "Ana Ortega" });

  expect(link.startsWith("mobileapp://")).toBe(true);
  expect(parseLink(link)).toEqual({ path: "/dependents/3", params: { tab: "devices", name: "Ana Ortega" } });
});

test("a link with no path names the first screen", () => {
  expect(parseLink(buildLink(""))).toEqual({ path: "/", params: {} });
  expect(parseLink("mobileapp://")).toEqual({ path: "/", params: {} });
});

test("a universal link from the app's own domain is read", () => {
  expect(parseLink("https://example.com/settings?from=mail")).toEqual({ path: "/settings", params: { from: "mail" } });
});

test("a foreign scheme is refused", () => {
  expect(parseLink("otherapp://settings")).toBeNull();
  expect(parseLink("exp://192.168.1.2:8081/--/settings")).toBeNull();
  expect(parseLink("http://example.com/settings")).toBeNull();
});

test("a foreign host is refused", () => {
  expect(parseLink("https://example.net/settings")).toBeNull();
  expect(parseLink("https://example.com.attacker.test/settings")).toBeNull();
});

test("a path that names a parent folder is refused, written plain or encoded", () => {
  expect(parseLink("mobileapp://settings/../secret")).toBeNull();
  expect(parseLink("https://example.com/a/%2e%2e/secret")).toBeNull();
  expect(() => buildLink("../secret")).toThrow();
});

test("text that is not a link is refused", () => {
  expect(parseLink("")).toBeNull();
  expect(parseLink("settings")).toBeNull();
});

test("in Expo Go, a link to the development server's address is read", () => {
  const Constants = jest.requireMock("expo-constants").default;
  const before = { ...Constants };
  Constants.executionEnvironment = "storeClient";
  Constants.expoConfig = { ...Constants.expoConfig, hostUri: "192.168.1.2:8081" };
  try {
    expect(parseLink("exp://192.168.1.2:8081/--/settings?from=dev")).toEqual({ path: "/settings", params: { from: "dev" } });
  } finally {
    Object.assign(Constants, before);
  }
});
