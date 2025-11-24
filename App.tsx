import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "./src/pages/SplashScreen";
import UsersPage from "./src/pages/UsersPage";

// Define os nomes das rotas e parametros
// (ambas sem parametro)
export type RootStackParamList = {
  Splash: undefined;
  Users: undefined;
};

// Criacao da stack de navegacao
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // Utiliza NavigationContainer para gerenciar o estado de navegacao do app
    <NavigationContainer>
      {/* Define as telas do app na stack */}
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Tela de splash exibida ao abrir o app */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        {/* Tela inicial com listagem de usuarios */}
        <Stack.Screen name="Users" component={UsersPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}