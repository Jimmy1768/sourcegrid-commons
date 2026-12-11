import React from "react";
import { render, screen, waitFor } from "@testing-library/react-native";
import * as ImagePicker from "expo-image-picker";

import UploadScreen from "../app/upload";
import { DEFAULT_WORDS } from "../src/permissions/PermissionGate";

jest.mock("expo-image-picker", () => ({
  useCameraPermissions: jest.fn(),
  launchCameraAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));
jest.mock("expo-secure-store", () => ({ getItemAsync: jest.fn(async () => "credential"), setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock("expo-linking", () => ({ openSettings: jest.fn() }));

const permissions = ImagePicker.useCameraPermissions as jest.Mock;

test("with the camera denied, the screen shows the gate's notice, and choosing a photo stays", async () => {
  permissions.mockReturnValue([{ granted: false, status: "denied", canAskAgain: false }, jest.fn()]);

  render(<UploadScreen />);

  expect(await screen.findByText(DEFAULT_WORDS.blocked)).toBeTruthy();
  expect(screen.queryByText("Take a photo")).toBeNull();
  expect(screen.getByText("Choose a photo")).toBeTruthy();
});

test("with the camera granted, the screen offers both buttons and Send", async () => {
  permissions.mockReturnValue([{ granted: true, status: "granted", canAskAgain: true }, jest.fn()]);

  render(<UploadScreen />);

  await waitFor(() => expect(screen.getByText("Take a photo")).toBeTruthy());
  expect(screen.getByText("Choose a photo")).toBeTruthy();
  expect(screen.getByText("Send")).toBeTruthy();
});
