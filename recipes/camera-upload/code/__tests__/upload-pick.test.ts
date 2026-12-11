import * as ImagePicker from "expo-image-picker";

import { choosePhoto, takePhoto } from "../src/upload/pick";

jest.mock("expo-image-picker", () => ({ launchCameraAsync: jest.fn(), launchImageLibraryAsync: jest.fn() }));

const camera = ImagePicker.launchCameraAsync as jest.Mock;
const library = ImagePicker.launchImageLibraryAsync as jest.Mock;

test("a cancelled pick is null", async () => {
  camera.mockResolvedValue({ canceled: true, assets: null });
  library.mockResolvedValue({ canceled: true, assets: null });

  expect(await takePhoto()).toBeNull();
  expect(await choosePhoto()).toBeNull();
});

test("a taken photo is the file, asked for as an image at quality 0.8", async () => {
  camera.mockResolvedValue({
    canceled: false,
    assets: [{ uri: "file:///photos/a.jpg", fileName: "a.jpg", mimeType: "image/jpeg", fileSize: 2048 }],
  });

  expect(await takePhoto()).toEqual({ uri: "file:///photos/a.jpg", name: "a.jpg", mimeType: "image/jpeg", size: 2048 });
  expect(camera).toHaveBeenCalledWith({ mediaTypes: ["images"], quality: 0.8 });
});

test("a chosen photo with no name or type is named from its path, as a JPEG", async () => {
  library.mockResolvedValue({ canceled: false, assets: [{ uri: "file:///photos/b.heic" }] });

  expect(await choosePhoto()).toEqual({ uri: "file:///photos/b.heic", name: "b.heic", mimeType: "image/jpeg", size: undefined });
});
