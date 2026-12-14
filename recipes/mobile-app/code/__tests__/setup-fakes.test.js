// The shared setup (jest.setup.js) fakes expo/fetch, which jest-expo cannot
// load in Node: its fetch rejects and never reaches the network. A test file's
// own jest.mock replaces it: see setup-fakes-own-mock.test.js.
import { fetch } from "expo/fetch";

test("expo/fetch's fetch is faked: it rejects, naming the module, and reaches no network", async () => {
  await expect(fetch("https://example.invalid/")).rejects.toThrow(/expo\/fetch is faked in tests/);
  expect(fetch).toHaveBeenCalledTimes(1);
});
