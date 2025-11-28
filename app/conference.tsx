import { View, Text, StyleSheet, TouchableOpacity, Linking} from "react-native";
import {LinearGradient} from 'expo-linear-gradient'

export default function Conference() {
  function handleSchedule() {
    Linking.openURL("https://calendly.com/");
  }
  function goBack(){
    Linking.openURL("/home")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Schedule a Conference</Text>
      <Text style={styles.subtitle}>
        Book a time to meet with your child’s teacher.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleSchedule}>
        <Text style={styles.buttonText}>Open Scheduling Form</Text>
      </TouchableOpacity>
   
      <Text style={styles.subtitle}>
        Back to Homepage
      </Text>
      <TouchableOpacity style={styles.buttonTwo} onPress={goBack}>
        <Text style={styles.buttonText}>Go Back</Text>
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
  buttonTwo: {
    backgroundColor: "#",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 40,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
