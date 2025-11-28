import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function ImportantDates() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Important Dates</Text>
      <Text style={styles.subtitle}>
        Stay updated on key school events, holidays, and reminders.
      </Text>

      <View style={styles.box}>
        <Text style={styles.boxText}>
          Your school calendar will appear here. You can list events, deadlines,
          and reminders for parents and students.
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
