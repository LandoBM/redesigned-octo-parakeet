import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

// STATIC imports — REQUIRED for React Native
import fieldTrip1 from "../assets/images/fieldTrip4.jpg";
import kidStudy from "../assets/images/kidStudy.jpg";
import kidCarpet from "../assets/images/kidCarpet.jpg";
import kidsReading from "../assets/images/kidsReading.jpg";
import mascot from "../assets/images/mascot.png";

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* HERO SECTION */}
      <ImageBackground
        source={fieldTrip1}
        style={styles.hero}
        imageStyle={{ opacity: 0.55 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.heroTitle}>Summer Crest Learning Academy</Text>
          <Text style={styles.heroSubtitle}>
            A safe place for students to learn, explore, and grow.
          </Text>
        </View>
      </ImageBackground>

      {/* IMAGE GRID */}
      <View style={styles.gridSection}>
        <View style={styles.row}>
          <Image source={kidStudy} style={styles.largeImage} />

          <View style={styles.column}>
            <Image source={kidCarpet} style={styles.smallImage} />
            <Image source={kidsReading} style={styles.smallImage} />
          </View>
        </View>
      </View>

      {/* MASCOT SECTION */}
      <View style={styles.mascotSection}>
        <Text style={styles.mascotTitle}>Leo the Lion!</Text>
        <Image source={mascot} style={styles.mascot} />
      </View>

      {/* DASHBOARD HEADER */}
      <Text style={styles.title}>Tools & Resources</Text>
      <Text style={styles.subtitle}>
        Helpful tools for parents & students, all in one place.
      </Text>

      {/* BUTTONS */}
      <View style={styles.buttonContainer}>

        {/* IMPORTANT DATES */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/important-dates")}
        >
          <Text style={styles.buttonText}>📅 Important Dates</Text>
        </TouchableOpacity>

        {/* PAY TUITION */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/pay-tuition")}
        >
          <Text style={styles.buttonText}>💳 Pay Tuition</Text>
        </TouchableOpacity>

        {/* SCHEDULE CONFERENCE */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/conference")}
        >
          <Text style={styles.buttonText}>👥 Schedule Conference</Text>
        </TouchableOpacity>

      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f3f6fa",
    paddingBottom: 40,
  },

  hero: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 10,
  },

  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },

  heroSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginTop: 8,
  },

  gridSection: {
    padding: 16,
  },

  row: {
    flexDirection: "row",
  },

  largeImage: {
    width: "60%",
    height: 220,
    borderRadius: 12,
    marginRight: 12,
  },

  column: {
    width: "40%",
    justifyContent: "space-between",
  },

  smallImage: {
    width: "100%",
    height: 100,
    borderRadius: 12,
    marginBottom: 12,
  },

  mascotSection: {
    padding: 20,
    alignItems: "center",
  },

  mascot: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    marginBottom: 12,
  },

  mascotTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#223f75",
    marginBottom: 6,
  },

  mascotText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    color: "#1a3d7c",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#4b5563",
    marginBottom: 20,
  },

  buttonContainer: {
    paddingHorizontal: 20,
    gap: 18,
  },

  button: {
    backgroundColor: "#1a3d7c",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "black",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  buttonText: {
    fontSize: 17,
    color: "white",
    fontWeight: "600",
  },
});

