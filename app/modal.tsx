import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>Modal</ThemedText>
      <View style={styles.divider} />
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText style={styles.linkText}>← Go to home</ThemedText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0a0a0a",
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: "#e8e8e8",
    marginBottom: 20,
  },
  link: {
    paddingVertical: 8,
  },
  linkText: {
    fontSize: 14,
    color: "#888",
  },
});
