import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import * as Linking from "expo-linking";

import type { PermissionState } from "./state";

// Shows its children when the permission is granted and, otherwise, a notice:
// a spinner while there is no answer, a message and a retry button when the
// system can ask again, and a message and an "Open settings" button when it
// cannot. Every word is a prop the project replaces.

export type PermissionWords = {
  loading: string;
  denied: string;
  retry: string;
  blocked: string;
  openSettings: string;
};

export const DEFAULT_WORDS: PermissionWords = {
  loading: "Checking permission…",
  denied: "This needs your permission.",
  retry: "Ask again",
  blocked: "Permission is turned off. You can turn it on in Settings.",
  openSettings: "Open settings",
};

type Props = {
  state: PermissionState;
  onRetry: () => unknown;
  words?: Partial<PermissionWords>;
  children: ReactNode;
};

export function PermissionGate({ state, onRetry, words, children }: Props) {
  const text = { ...DEFAULT_WORDS, ...words };

  if (state === "ready") return <>{children}</>;

  if (state === "loading") {
    return (
      <View style={styles.notice} accessibilityLabel={text.loading}>
        <ActivityIndicator />
      </View>
    );
  }

  if (state === "denied") {
    return (
      <View style={styles.notice}>
        <Text style={styles.message}>{text.denied}</Text>
        <Pressable accessibilityRole="button" onPress={() => onRetry()} style={styles.button}>
          <Text style={styles.buttonText}>{text.retry}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.notice}>
      <Text style={styles.message}>{text.blocked}</Text>
      <Pressable accessibilityRole="button" onPress={() => Linking.openSettings()} style={styles.button}>
        <Text style={styles.buttonText}>{text.openSettings}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 16 },
  message: { fontSize: 16, textAlign: "center" },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: "#0a60d8" },
  buttonText: { fontSize: 16, color: "#ffffff" },
});
