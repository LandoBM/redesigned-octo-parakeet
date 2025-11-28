import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";

export default function PayTuition() {
  function handlePayment() {
    Linking.openURL("https://www.paypal.com/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pay Tuition</Text>
      <Text style={styles.subtitle}>
        Securely submit tuition payments online.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handlePayment}>
        <Text style={styles.buttonText}>Go to Payment Portal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f3f6fa",
    flex: 1,
    justifyContent: "center",
  },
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
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#1a3d7c",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 40,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
