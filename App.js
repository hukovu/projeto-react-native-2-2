import { View, Text } from "react-native"
import React from "react"
import HomeScreen from "./src/components/screens/HomeScreen"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"
import LoginScreen from "./src/components/LoginScreen"
import DetailsScreen from "./src/components/screens/DetailsScreen"

const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={ { headerTitleAlign: 'center' }}>
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Tela de Longin' }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Cursos' }}
        />

        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Detalhes do Curso' }}
        />
        {/* cada screen recebe um nome e o componente que sera renderizado */}

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App
