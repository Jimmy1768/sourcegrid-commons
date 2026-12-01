import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

import { useSession } from "../src/session";

// The home screen, and the app's first screen. It makes no call to the API:
// with no credential stored on this phone it says so; with one it says a
// credential is held and offers a link to the settings screen.
export default function HomeScreen() {
  const { loading, token } = useSession();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      {token ? (
        <>
          <Text style={styles.text}>A credential is held on this device</Text>
          <Link href="/settings" style={styles.link}>
            Settings
          </Link>
        </>
      ) : (
        <>
          <Text style={styles.text}>No credential on this device</Text>
          <Text style={styles.text}>A layer puts one there.</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 28, fontWeight: "700" },
  text: { fontSize: 16 },
  link: { fontSize: 18, color: "#0a60d8", marginTop: 12 },
});
