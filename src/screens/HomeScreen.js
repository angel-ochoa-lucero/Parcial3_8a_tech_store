import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>

      <Image source={require('../../assets/logo.png')} style={styles.logo} />

      <Text style={styles.title}>8A Tech Store</Text>
      <Text style={styles.subtitle}>Tecnología al siguiente nivel</Text>

      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085' }}
        style={styles.banner}
      />

      <Text style={styles.sectionTitle}>Categorías</Text>

      <View style={styles.productsContainer}>
        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('ProductList')}>
          <Text style={styles.productText}>Laptops</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('ProductList')}>
          <Text style={styles.productText}>Audífonos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('ProductList')}>
          <Text style={styles.productText}>Smartphones</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ProductList')}>
          <Text style={styles.buttonText}>Productos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Carrito')}>
          <Text style={styles.buttonText}>Carrito 🛒</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A2B' },
  logo: { width: 120, height: 120, alignSelf: 'center', marginTop: 40 },
  title: { fontSize: 34, fontWeight: 'bold', color: '#C77DFF', textAlign: 'center' },
  subtitle: { color: '#9D4EDD', textAlign: 'center', marginBottom: 20 },
  banner: { width: '90%', height: 180, alignSelf: 'center', borderRadius: 15, marginTop: 20 },
  sectionTitle: { fontSize: 22, color: '#fff', textAlign: 'center', marginTop: 30 },
  productsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  productCard: { backgroundColor: '#13263C', width: 110, height: 90, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  productText: { color: '#C77DFF', fontWeight: 'bold' },
  buttonsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 30, marginBottom: 40 },
  button: { backgroundColor: '#7B2CBF', padding: 15, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});

export default HomeScreen;