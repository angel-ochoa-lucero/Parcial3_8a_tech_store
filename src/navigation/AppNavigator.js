import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack({ cart, setCart }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#0B1A2B" },
        headerTintColor: "#C77DFF"
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ProductList" component={ProductListScreen} />
      <Stack.Screen name="ProductDetail">
        {(props) => (
          <ProductDetailScreen {...props} cart={cart} setCart={setCart} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {

  const [cart, setCart] = useState([]);

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#0B1A2B" },
          tabBarActiveTintColor: "#9D4EDD",
          tabBarInactiveTintColor: "#aaa",
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Inicio") iconName = "home";
            else if (route.name === "Carrito") iconName = "cart";
            else if (route.name === "Perfil") iconName = "person";

            return <Ionicons name={iconName} size={size} color={color} />;
          }
        })}
      >

        <Tab.Screen name="Inicio">
          {(props) => <HomeStack {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name="Carrito">
          {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name="Perfil" component={ProfileScreen} />

      </Tab.Navigator>

    </NavigationContainer>
  );
}