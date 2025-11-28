import React, { useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { useRouter } from "expo-router";
import mascot from "../assets/images/mascot.png"; // update if your path differs

export default function Index() {
  const router = useRouter();

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current; 
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade-in + bounce
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true
        }),
        Animated.spring(bounceAnim, {
          toValue: 1,
          friction: 4,
          tension: 50,
          useNativeDriver: true
        })
      ]),
      Animated.timing(textFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true
      }),
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true
      })
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      
      {/* ANIMATED MASCOT */}
      <Animated.Image
        source={mascot}
        style={[
          styles.mascot,
          {
            opacity: fadeAnim,
            transform: [
              {
                scale: bounceAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.6, 1]
                })
              }
            ]
          }
        ]}
      />

      {/* TEXT */}
      <Animated.Text style={[styles.title, { opacity: textFade }]}>
        Summer Crest Learning Academy
      </Animated.Text>

      {/* FUN LINE UNDER TITLE */}
      <Animated.Text style={[styles.subtitle, { opacity: textFade }]}>
        “Let’s learn something amazing today!”
      </Animated.Text>

      {/* ENTER BUTTON */}
      <Animated.View style={{ opacity: buttonFade }}>
        <TouchableOpacity
          style={styles.enterButton}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.enterText}>Enter</Text>
        </TouchableOpacity>
      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6fa",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20
  },
  mascot: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginBottom: 20
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1a3d7c",
    textAlign: "center",
    marginTop: 10
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginTop: 8,
    textAlign: "center",
    fontStyle: "italic"
  },
  enterButton: {
    marginTop: 40,
    backgroundColor: "#1a3d7c",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  enterText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600"
  }
});




