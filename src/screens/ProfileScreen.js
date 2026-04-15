import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.image} />
      <Text style={styles.name}>Angel Ochoa</Text>
      <Text style={styles.email}>angel@email.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B1A2B", justifyContent: "center", alignItems: "center" },
  image: { width: 120, height: 120 },
  name: { color: "#C77DFF", fontSize: 20 },
  email: { color: "#fff" }
});