import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { apiBaseUrl } from "../src/api";
import { clearToken, useSession } from "../src/session";

// The settings screen: which server the app talks to, and the Forget this
// device button. Forgetting clears the credential on the phone and goes to the
// first screen. This screen makes no call to the API.
export default function SettingsScreen() {
  const router = useRouter();
  const { loading } = useSession();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  async function forgetDevice() {
    await clearToken();
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Server</Text>
        <Text style={styles.value}>{apiBaseUrl()}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={forgetDevice}
      >
        <Text style={styles.buttonText}>Forget this device</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { flex: 1, padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: "700" },
  row: { gap: 2 },
  label: { fontSize: 13, color: "#6b6b70" },
  value: { fontSize: 16 },
  button: {
    backgroundColor: "#b00020",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
