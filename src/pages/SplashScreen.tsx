import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

// Define o tipo das propriedades recebidas
type Props = NativeStackScreenProps<RootStackParamList, "Splash">;

export default function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    // Timer de 2 segundos antes redirecionar para a tela usuarios
    const timer = setTimeout(() => {
      navigation.replace("Users");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Layout da tela de splash, com icone, nome do app e indicador de carregamento
  return (
    <View style={styles.container}>
      <MaterialIcons name="photo-library" size={100} color="#fff" />
      <Text style={styles.title}>Photos Album App</Text>
      <ActivityIndicator color="#fff" size="large" />
    </View>
  );
}

// Estilizacao dos componentes
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#53D4FF",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 24,
  },
});