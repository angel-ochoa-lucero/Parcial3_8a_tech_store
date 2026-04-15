import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, cart, setCart }) {

  const { name, price, image, description } = route.params;

  return (
    <View style={styles.container}>

      <Image source={image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>${price}</Text>
        <Text style={styles.description}>{description}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            const newProduct = { name, price, image };
            setCart([...cart, newProduct]);
            alert("Producto agregado al carrito 🛒");
          }}
        >
          <Text style={styles.buttonText}>Agregar al carrito</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#13263C"
  },
  image: {
    width: "100%",
    height: 300
  },
  content: {
    padding: 20
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2ED3E6",
    marginBottom: 10
  },
  price: {
    fontSize: 20,
    color: "#00FF9C",
    marginBottom: 10
  },
  description: {
    fontSize: 16,
    color: "#fff"
  },
  button: {
    backgroundColor: "#2ED3E6",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center"
  },
  buttonText: {
    color: "#0B1A2B",
    fontWeight: "bold"
  }
});