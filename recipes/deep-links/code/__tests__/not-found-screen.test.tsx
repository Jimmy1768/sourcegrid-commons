import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import NotFoundScreen from "../app/+not-found";

jest.mock("expo-router", () => ({ router: { replace: jest.fn() } }));

test("the not-found screen shows its button, and the button goes to the first screen", () => {
  render(<NotFoundScreen />);

  const button = screen.getByRole("button", { name: "Go to the first screen" });
  fireEvent.press(button);

  expect(router.replace).toHaveBeenCalledWith("/");
});
