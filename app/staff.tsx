import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Staff() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Our Staff</Text>
      <Text style={styles.subtitle}>
        Meet the dedicated team supporting our students every day.
      </Text>

      <View style={styles.box}>
        <Text style={styles.boxText}>
          You can add staff photos, names, and roles here — similar to the web
          version. This section is fully customizable.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f3f6fa" },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1a3d7c",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#444",
    marginBottom: 20,
  },
  box: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d0d7e2",
  },
  boxText: { fontSize: 16, color: "#333", lineHeight: 22 },
});
