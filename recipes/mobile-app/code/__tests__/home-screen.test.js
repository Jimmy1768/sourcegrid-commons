import React from "react";
import { render, screen } from "@testing-library/react-native";
import * as SecureStore from "expo-secure-store";

import HomeScreen from "../app/index";

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Redirect: () => null,
  Link: () => null,
}));

test("the home screen shows Home for a person with a credential", async () => {
  SecureStore.getItemAsync.mockResolvedValue("smoke-test-token");

  render(React.createElement(HomeScreen));

  expect(await screen.findByText("Home")).toBeTruthy();
  expect(
    await screen.findByText("A credential is held on this device")
  ).toBeTruthy();
});
