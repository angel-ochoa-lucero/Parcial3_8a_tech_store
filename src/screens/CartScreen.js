import React from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";

export default function CartScreen({ cart, setCart }) {

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  const removeItem = (index) => {
    Alert.alert(
      "Eliminar producto",
      "¿Seguro que deseas eliminar este producto?",
      [
        {
          text: "Cancelar",
          onPress: () => console.log("Cancelado"),
          style: "cancel"
        },
        {
          text: "Eliminar",
          onPress: () => {
            const newCart = cart.filter((_, i) => i !== index);
            setCart(newCart);
          }
        }
      ]
    );
  };

  const clearCart = () => {
    Alert.alert(
      "Vaciar carrito",
      "¿Seguro que deseas vaciar el carrito?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Sí, vaciar",
          onPress: () => setCart([])
        }
      ]
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Carrito 🛒</Text>

      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}

        renderItem={({ item, index }) => (
          <View style={styles.item}>

            <Image source={item.image} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>

            <TouchableOpacity onPress={() => removeItem(index)}>
              <Text style={styles.delete}>❌</Text>
            </TouchableOpacity>

          </View>
        )}

        ListEmptyComponent={
          <Text style={styles.empty}>
            Tu carrito está vacío 😢
          </Text>
        }
      />

      <Text style={styles.total}>
        Total: ${total} | Productos: {cart.length}
      </Text>

      <TouchableOpacity style={styles.button} onPress={clearCart}>
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1A2B",
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#C77DFF",
    textAlign: "center",
    marginBottom: 20
  },
  item: {
    flexDirection: "row",
    backgroundColor: "#13263C",
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    paddingRight: 10
  },
  image: {
    width: 80,
    height: 80
  },
  info: {
    flex: 1,
    padding: 10
  },
  name: {
    color: "#fff",
    fontWeight: "bold"
  },
  price: {
    color: "#9D4EDD"
  },
  delete: {
    fontSize: 22
  },
  empty: {
    textAlign: "center",
    color: "#aaa",
    marginTop: 50
  },
  total: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
    marginTop: 10
  },
  button: {
    backgroundColor: "#7B2CBF",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  }
});