import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ product, navigation }) {
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("ProductDetail", {
          name: product.name,
          price: product.price,
          image: product.image,
          description: product.description
        })
      }
    >
      <View style={styles.card}>

        <Image
          source={product.image}
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price}</Text>
        </View>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 4
  },

  image: {
    width: "100%",
    height: 200
  },

  info: {
    padding: 10
  },

  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  price: {
    fontSize: 16,
    color: "green"
  }

});