import Constants, { ExecutionEnvironment } from "expo-constants";
import * as Linking from "expo-linking";

// Links into this app. expo-router already opens the screen a link names;
// this file is for the app's own code: reading a link it is handed into a
// screen and its parameters, refusing any link that is not the app's, and
// making a link to one of the app's own screens to share.
//
// A link is the app's own when its scheme is the app config's `scheme`
// (mobileapp://settings), or, in Expo Go during development, Expo Go's own
// (exp://192.168.1.2:8081/--/settings), or when it is an https link from a
// domain the app config names for universal links (ios.associatedDomains,
// android.intentFilters). The base names no domain, so until a project adds
// its own, only the scheme's links are read.

export type LinkTarget = { path: string; params: Record<string, string> };

const EXPO_GO_SCHEMES = ["exp", "exps"];

type IntentFilter = { data?: { host?: string } | { host?: string }[] };

// The schemes a link into this app may use.
export function appSchemes(): string[] {
  const own = [Constants.expoConfig?.scheme ?? []].flat().filter((s): s is string => typeof s === "string");
  const expoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient ? EXPO_GO_SCHEMES : [];
  return [...own, ...expoGo].map((s) => s.toLowerCase());
}

// The web domains a universal link into this app may come from.
export function appHosts(): string[] {
  const ios = (Constants.expoConfig?.ios?.associatedDomains ?? [])
    .filter((d) => d.startsWith("applinks:"))
    .map((d) => d.slice("applinks:".length).split("?")[0]);
  const filters = (Constants.expoConfig?.android?.intentFilters ?? []) as IntentFilter[];
  const android = filters.flatMap((f) => [f.data ?? []].flat()).map((d) => d.host ?? "");
  return [...new Set([...ios, ...android].filter(Boolean).map((h) => h.toLowerCase()))];
}

// Whether the text, decoded, names a parent folder: "..", alone between
// slashes. A link that does is refused, whatever else it says.
function namesParent(text: string): boolean {
  let decoded: string;
  try {
    decoded = decodeURIComponent(text);
  } catch {
    return true;
  }
  return decoded.split(/[/\\]/).some((segment) => segment === "..");
}

function routePath(segments: (string | null | undefined)[]): string {
  const joined = segments
    .filter((s): s is string => !!s)
    .join("/")
    .split("/")
    .filter(Boolean)
    .join("/");
  return `/${joined}`;
}

// Reads a link into the screen it names, as a route path for the router
// ("/" is the first screen), and its parameters. Answers null for a link that
// is not the app's own, by its scheme or its host, and for any link whose
// path names a parent folder.
export function parseLink(url: string): LinkTarget | null {
  if (typeof url !== "string" || url.trim() === "") return null;
  if (namesParent(url.split(/[?#]/)[0])) return null;

  let parsed: ReturnType<typeof Linking.parse>;
  try {
    parsed = Linking.parse(url.trim());
  } catch {
    return null;
  }
  const scheme = parsed.scheme?.toLowerCase();
  if (!scheme) return null;

  let path: string;
  if (scheme === "https") {
    if (!parsed.hostname || !appHosts().includes(parsed.hostname.toLowerCase())) return null;
    path = routePath([parsed.path]);
  } else if (EXPO_GO_SCHEMES.includes(scheme) && appSchemes().includes(scheme)) {
    // Expo Go's links carry the development server's address, then "--",
    // then the screen.
    const after = (parsed.path ?? "").split("--/");
    path = routePath([after.length > 1 ? after.slice(1).join("--/") : ""]);
  } else if (appSchemes().includes(scheme)) {
    // In mobileapp://settings/advanced the first name is read as the host.
    path = routePath([parsed.hostname, parsed.path]);
  } else {
    return null;
  }

  const params: Record<string, string> = {};
  for (const [key, value] of Object.entries(parsed.queryParams ?? {})) {
    if (typeof value === "string") params[key] = value;
  }
  return { path, params };
}

// Makes a link to one of the app's own screens, with parameters, in the form
// the running app answers to: its scheme in a build, Expo Go's address during
// development. A path that names a parent folder is refused with an error.
export function buildLink(path: string, params: Record<string, string> = {}): string {
  if (namesParent(path)) throw new Error("A link cannot name a parent folder");
  return Linking.createURL(routePath([path]).slice(1), { queryParams: params });
}
