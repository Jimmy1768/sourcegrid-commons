import React from "react";
import { Text } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import * as Linking from "expo-linking";

import { DEFAULT_WORDS, PermissionGate } from "../src/permissions/PermissionGate";

jest.mock("expo-linking", () => ({ openSettings: jest.fn() }));

function gate(state: "loading" | "ready" | "denied" | "blocked", onRetry = jest.fn(), words = {}) {
  render(
    <PermissionGate state={state} onRetry={onRetry} words={words}>
      <Text>The camera</Text>
    </PermissionGate>
  );
  return onRetry;
}

test("ready shows the children", () => {
  gate("ready");
  expect(screen.getByText("The camera")).toBeTruthy();
});

test("loading shows neither the children nor a button", () => {
  gate("loading");
  expect(screen.queryByText("The camera")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});

test("denied shows the notice and a retry, and no settings button", () => {
  const onRetry = gate("denied");
  expect(screen.queryByText("The camera")).toBeNull();
  expect(screen.getByText(DEFAULT_WORDS.denied)).toBeTruthy();
  expect(screen.queryByText(DEFAULT_WORDS.openSettings)).toBeNull();

  fireEvent.press(screen.getByText(DEFAULT_WORDS.retry));
  expect(onRetry).toHaveBeenCalledTimes(1);
});

test("blocked shows the settings button and no retry", () => {
  gate("blocked");
  expect(screen.queryByText("The camera")).toBeNull();
  expect(screen.getByText(DEFAULT_WORDS.blocked)).toBeTruthy();
  expect(screen.queryByText(DEFAULT_WORDS.retry)).toBeNull();

  fireEvent.press(screen.getByText(DEFAULT_WORDS.openSettings));
  expect(Linking.openSettings).toHaveBeenCalledTimes(1);
});

test("the project's own words replace the defaults", () => {
  gate("denied", jest.fn(), { denied: "We need the camera to scan the code.", retry: "Try again" });
  expect(screen.getByText("We need the camera to scan the code.")).toBeTruthy();
  expect(screen.getByText("Try again")).toBeTruthy();
});
