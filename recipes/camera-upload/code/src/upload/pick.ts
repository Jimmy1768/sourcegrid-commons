import * as ImagePicker from "expo-image-picker";

// Taking a photo with the camera, or choosing one from the phone's photos.
// Images only, at quality 0.8. Each answers the file, or null when the person
// cancels. `size` is the file's size in bytes when the phone says it.

export type PickedFile = { uri: string; name: string; mimeType: string; size?: number };

const OPTIONS: ImagePicker.ImagePickerOptions = { mediaTypes: ["images"], quality: 0.8 };

function fileOf(result: ImagePicker.ImagePickerResult): PickedFile | null {
  if (result.canceled || !result.assets?.length) return null;
  const asset = result.assets[0];
  const name = asset.fileName || asset.uri.split("/").pop() || "photo.jpg";
  return { uri: asset.uri, name, mimeType: asset.mimeType ?? "image/jpeg", size: asset.fileSize };
}

// The camera. The screen asks for its permission first, through
// app-permissions' gate.
export async function takePhoto(): Promise<PickedFile | null> {
  return fileOf(await ImagePicker.launchCameraAsync(OPTIONS));
}

// The phone's photos, through the system's own picker.
export async function choosePhoto(): Promise<PickedFile | null> {
  return fileOf(await ImagePicker.launchImageLibraryAsync(OPTIONS));
}
