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

// react-native-keyboard-controller (chat-keyboard): jest-expo cannot load it
// in Node ("doesn't seem to be linked"), so a test of any screen that imports
// it uses the library's own mock, react-native-keyboard-controller/jest. Its
// hooks return zeros and its components are plain View or ScrollView, so a
// test under it proves structure and no keyboard behaviour.
jest.mock("react-native-keyboard-controller", () =>
  require("react-native-keyboard-controller/jest"),
);
