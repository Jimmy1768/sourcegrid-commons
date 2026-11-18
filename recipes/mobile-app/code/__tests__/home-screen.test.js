import React from "react";
import { render, screen } from "@testing-library/react-native";
import * as SecureStore from "expo-secure-store";

import HomeScreen from "../app/index";

// The home screen asks the phone for two things a test cannot give it: the
// token kept in the device's secure store, and the API's answer for the person
// that token belongs to. Both are mocked here -- the store holds a token and
// the API names a signed-in person -- so the screen has what a signed-in
// person's phone gives it. The screen itself, the session hook that reads the
// store and the API client that calls fetch are the app's own code, unmocked.
jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

// The screen is rendered on its own, outside any navigator, so expo-router is
// mocked: a redirect and the link to settings render nothing here.
jest.mock("expo-router", () => ({
  Redirect: () => null,
  Link: () => null,
}));

// One smoke test: the app's first screen renders for a signed-in person and
// shows its heading.
test("the home screen shows Home for a signed-in person", async () => {
  SecureStore.getItemAsync.mockResolvedValue("smoke-test-token");
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
    text: async () =>
      JSON.stringify({ user: { id: 1, email_address: "smoke@example.com" } }),
  });

  try {
    render(React.createElement(HomeScreen));

    expect(await screen.findByText("Home")).toBeTruthy();
    expect(
      await screen.findByText("Signed in as smoke@example.com")
    ).toBeTruthy();
  } finally {
    fetchMock.mockRestore();
  }
});
