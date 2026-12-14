// The fakes for modules jest-expo cannot load; a feature that adds such a
// module adds its fake here, and names it under `adds: fakes` in its
// conventions.yml. Jest loads this file before every test file (package.json,
// jest.setupFiles). A test file's own jest.mock of the same module replaces
// the fake here.
//
// expo/fetch: jest-expo cannot load it in Node, so a test that opens a screen
// importing it fails with "TypeError: Super expression must either be null or
// a function". The fake exports `fetch` alone: any other name a file imports
// from `expo/fetch` is undefined under test. Its `fetch` rejects, so nothing
// leaves the machine; a test that needs an answer mocks `expo/fetch` itself.
jest.mock("expo/fetch", () => ({
  fetch: jest.fn(() =>
    Promise.reject(new Error("expo/fetch is faked in tests: the network is not reached; mock expo/fetch in the test for an answer")),
  ),
}));
