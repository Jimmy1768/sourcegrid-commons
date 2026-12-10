import React from "react";
import { render, screen } from "@testing-library/react-native";
import { useCameraPermissions } from "expo-camera";

import PairScreen from "../app/pair";

jest.mock("expo-camera", () => {
  const { Text } = require("react-native");
  return {
    useCameraPermissions: jest.fn(),
    CameraView: () => <Text>The camera</Text>,
  };
});
jest.mock("expo-router", () => ({ router: { back: jest.fn(), replace: jest.fn() } }));
jest.mock("expo-linking", () => ({ openSettings: jest.fn() }));
jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(async () => null),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

function withPermission(answer: object | null) {
  (useCameraPermissions as jest.Mock).mockReturnValue([answer, jest.fn()]);
  render(<PairScreen />);
}

test("with the camera granted, the screen shows the camera and a cancel button", () => {
  withPermission({ granted: true, status: "granted", canAskAgain: true });
  expect(screen.getByText("The camera")).toBeTruthy();
  expect(screen.getByText("Cancel")).toBeTruthy();
});

test("otherwise it shows the permission's notice, not the camera", () => {
  withPermission({ granted: false, status: "denied", canAskAgain: true });
  expect(screen.queryByText("The camera")).toBeNull();
  expect(screen.getByText("Ask again")).toBeTruthy();

  withPermission({ granted: false, status: "denied", canAskAgain: false });
  expect(screen.getByText("Open settings")).toBeTruthy();
});
