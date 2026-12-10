import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import Constants from "expo-constants";
import { router } from "expo-router";

import { PermissionGate } from "../src/permissions/PermissionGate";
import { usePermission } from "../src/permissions/usePermission";
import { choose, savePairing } from "../src/pairing/holder";
import { redeem } from "../src/pairing/redeem";
import { createScanSession, type ScanState } from "../src/pairing/scanSession";

// The pairing screen: the back camera, reading QR codes only, over
// app-permissions' gate. One scan locks the session until the server answers.
// On success the new Dependent is saved, chosen, and the person goes to the
// first screen; a code the server refuses shows a notice and a way to scan
// again. Leaving the screen resets the session.
//
// Every word here is the project's own.

export const WORDS = {
  validating: "Checking the code…",
  invalid: "That code did not work. Ask for a new one and scan again.",
  scanAgain: "Scan again",
  cancel: "Cancel",
};

export default function PairScreen() {
  const [answer, request] = useCameraPermissions();
  const permission = usePermission(answer, request);
  const [state, setState] = useState<ScanState>("scanning");

  const session = useMemo(
    () =>
      createScanSession({
        redeem: (code) =>
          redeem(code, Constants.deviceName ?? "Unknown device", Platform.OS === "ios" ? "ios" : "android"),
        save: savePairing,
      }),
    []
  );

  useEffect(() => () => session.reset(), [session]);

  async function onScanned({ data }: { data: string }) {
    if (session.state !== "scanning") return;
    setState("validating");
    const ended = await session.scan(data);
    if (ended === "success" && session.pairing) {
      await choose(session.pairing.dependent_id);
      router.replace("/");
      return;
    }
    if (ended) setState(ended);
  }

  function scanAgain() {
    session.reset();
    setState("scanning");
  }

  return (
    <PermissionGate state={permission.state} onRetry={permission.retry}>
      {state === "validating" ? (
        <View style={styles.notice}>
          <ActivityIndicator />
          <Text style={styles.message}>{WORDS.validating}</Text>
        </View>
      ) : state === "invalid" ? (
        <View style={styles.notice}>
          <Text style={styles.message}>{WORDS.invalid}</Text>
          <Pressable accessibilityRole="button" onPress={scanAgain} style={styles.button}>
            <Text style={styles.buttonText}>{WORDS.scanAgain}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.camera}>
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            onBarcodeScanned={state === "scanning" ? onScanned : undefined}
          />
          <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.cancel}>
            <Text style={styles.buttonText}>{WORDS.cancel}</Text>
          </Pressable>
        </View>
      )}
    </PermissionGate>
  );
}

const styles = StyleSheet.create({
  camera: { flex: 1 },
  notice: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 16 },
  message: { fontSize: 16, textAlign: "center" },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: "#0a60d8" },
  buttonText: { fontSize: 16, color: "#ffffff" },
  cancel: { position: "absolute", bottom: 48, alignSelf: "center", padding: 12, borderRadius: 8, backgroundColor: "#00000099" },
});
