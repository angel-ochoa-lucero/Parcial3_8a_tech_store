import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation }) {

  const products = [
    { id: "1", name: "Laptop Gamer", price: "18999", description: "Laptop potente", image: require("../../assets/laptop.jpg") },
    { id: "2", name: "Audífonos Bluetooth", price: "799", description: "Buen sonido", image: require("../../assets/audifonos.jpg") },
    { id: "3", name: "Smartphone", price: "12499", description: "Alta calidad", image: require("../../assets/cel.jpg") }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} navigation={navigation} />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B1A2B", padding: 20 },
  title: { fontSize: 24, color: "#C77DFF", textAlign: "center", marginBottom: 20 }
});