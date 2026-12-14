// A test file's own jest.mock of a module the shared setup fakes replaces the
// fake, so a test that needs an answer from expo/fetch gives one itself.
import { fetch } from "expo/fetch";

jest.mock("expo/fetch", () => ({
  fetch: jest.fn(() => Promise.resolve({ answer: 42 })),
}));

test("a test's own jest.mock of expo/fetch replaces the shared fake", async () => {
  await expect(fetch("https://example.invalid/")).resolves.toEqual({ answer: 42 });
});
