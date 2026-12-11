import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

// The screen expo-router shows when a link, or a route, names no screen in
// the app: one sentence and one button to the first screen.
export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Not found</Text>
      <Text style={styles.text}>This link names no screen in the app.</Text>
      <Pressable accessibilityRole="button" onPress={() => router.replace("/")} style={styles.button}>
        <Text style={styles.buttonText}>Go to the first screen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 28, fontWeight: "700" },
  text: { fontSize: 16 },
  button: { marginTop: 12, paddingVertical: 12 },
  buttonText: { fontSize: 18, color: "#0a60d8" },
});
