import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

// Propriedades do componente
type Props = {
  title: string; // titulo exibido no appheader
  showBack?: boolean; // define se exibe o botao de voltar
};

export default function AppHeader({ title, showBack = false }: Props) {
  // Hook para acessar a navegacao
  const navigation = useNavigation();

  // Retorna o componente
  return (
    // SafeAreaView garante que o header respeite a area segura do dispositivo
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        {/* Exibe botao de voltar somente quando showBack for true */}
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconWrapper}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        ) : (
          // Se nao houver botao, exibe placeholder para manter o alinhamento do titulo
          <View style={styles.iconPlaceholder} />
        )}

        <Text style={styles.title}>{title}</Text>

        {/* Placeholder para manter o alinhamento do titulo */}
        <View style={styles.iconPlaceholder} />
      </View>
    </SafeAreaView>
  );
}

// Estilizacao do componente
const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#53D4FF",
  },
  container: {
    height: 55,
    backgroundColor: "#53D4FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  iconWrapper: {
    padding: 6,
  },
  iconPlaceholder: {
    width: 30, // mantem layout simetrico sem botão
  },
});