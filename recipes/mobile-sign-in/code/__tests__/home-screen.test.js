import React from "react";
import { render, screen, waitFor } from "@testing-library/react-native";
import * as SecureStore from "expo-secure-store";

import HomeScreen from "../app/index";

// The signed-in first screen. It replaces the base's test of the bare first
// screen, which this feature's app/index.tsx replaces. The secure store and
// the API are mocked; expo-router's Redirect renders where it sends the person.

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock("expo-router", () => {
  const React = require("react");
  const { Text } = require("react-native");
  return {
    Redirect: ({ href }) => React.createElement(Text, null, `Redirect to ${href}`),
    Link: ({ children }) => React.createElement(Text, null, children),
  };
});

function answer(status, body) {
  return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(body) };
}

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch = jest.fn();
});

test("with no token stored, the first screen sends the person to sign in", async () => {
  SecureStore.getItemAsync.mockResolvedValue(null);

  render(React.createElement(HomeScreen));

  expect(await screen.findByText("Redirect to /sign-in")).toBeTruthy();
  expect(global.fetch).not.toHaveBeenCalled();
});

test("with a token stored, the first screen shows Home and who is signed in", async () => {
  SecureStore.getItemAsync.mockResolvedValue("a-token");
  global.fetch.mockResolvedValue(answer(200, { user: { id: 1, email_address: "person@example.com" } }));

  render(React.createElement(HomeScreen));

  expect(await screen.findByText("Home")).toBeTruthy();
  expect(await screen.findByText("Signed in as person@example.com")).toBeTruthy();
  expect(global.fetch.mock.calls[0][1].headers.Authorization).toBe("Bearer a-token");
});

test("a token the API refuses with 401 is forgotten and the person is sent to sign in", async () => {
  SecureStore.getItemAsync.mockResolvedValue("a-revoked-token");
  global.fetch.mockResolvedValue(answer(401, { error: { code: "unauthorized", message: "A valid token is needed" } }));

  render(React.createElement(HomeScreen));

  expect(await screen.findByText("Redirect to /sign-in")).toBeTruthy();
  await waitFor(() => expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith("api-token"));
});
