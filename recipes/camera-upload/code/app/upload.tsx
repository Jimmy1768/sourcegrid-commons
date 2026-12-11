import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

import { PermissionGate } from "../src/permissions/PermissionGate";
import { usePermission } from "../src/permissions/usePermission";
import { useSession } from "../src/session";
import { choosePhoto, takePhoto, type PickedFile } from "../src/upload/pick";
import { sendUpload } from "../src/upload/send";

// Take a photo or choose one, see it, and send it. The camera sits behind
// app-permissions' gate; choosing from the photos uses the system's picker.
const WORDS = {
  idle: "Take a photo or choose one.",
  sending: "Sending…",
  sent: "Sent.",
  too_large: "This photo is too large to send.",
  refused: "The server did not take this photo.",
  unreachable: "Could not reach the server. Try again.",
  signedOut: "Sign in to send a photo.",
};

export default function UploadScreen() {
  const [answer, request] = ImagePicker.useCameraPermissions();
  const camera = usePermission(answer, request);
  const { token } = useSession();
  const [file, setFile] = useState<PickedFile | null>(null);
  const [status, setStatus] = useState<string>(WORDS.idle);

  const pick = async (how: () => Promise<PickedFile | null>) => {
    const picked = await how();
    if (picked) {
      setFile(picked);
      setStatus(WORDS.idle);
    }
  };

  const send = async () => {
    if (!file) return;
    if (!token) return setStatus(WORDS.signedOut);
    setStatus(WORDS.sending);
    const sent = await sendUpload(file, token);
    setStatus(sent.result === "success" ? WORDS.sent : WORDS[sent.reason]);
  };

  return (
    <View style={styles.container}>
      <PermissionGate state={camera.state} onRetry={camera.retry}>
        <Pressable accessibilityRole="button" onPress={() => pick(takePhoto)} style={styles.button}>
          <Text style={styles.buttonText}>Take a photo</Text>
        </Pressable>
      </PermissionGate>
      <Pressable accessibilityRole="button" onPress={() => pick(choosePhoto)} style={styles.button}>
        <Text style={styles.buttonText}>Choose a photo</Text>
      </Pressable>
      {file ? <Image source={{ uri: file.uri }} style={styles.preview} accessibilityLabel={file.name} /> : null}
      <Pressable accessibilityRole="button" disabled={!file} onPress={send} style={styles.button}>
        <Text style={styles.buttonText}>Send</Text>
      </Pressable>
      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  button: { paddingVertical: 12 },
  buttonText: { fontSize: 18, color: "#0a60d8" },
  preview: { width: "100%", aspectRatio: 1, borderRadius: 8 },
  status: { fontSize: 16 },
});
