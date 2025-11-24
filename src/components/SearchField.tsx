import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

// Propriedades do componente
interface Props {
  placeholder: string; // texto exibido no placeholder do campo
  onChange: (value: string) => void; // funcao executada ao digitar algo no campo
}

export default function SearchField({ placeholder, onChange }: Props) {
  return (
    // Container do campo de busca com icone e input
    <View style={styles.container}>
      {/* Ícone de pesquisa */}
      <MaterialIcons name="search" size={22} color="#777" style={styles.icon} />
      {/* Campo de texto para digitacao */}
      <TextInput
        style={styles.input}
        placeholder={placeholder} // texto placeholder passado via props
        onChangeText={onChange} // dispara evento sempre que o texto muda
      />
    </View>
  );
}

// Estilizacao do componente
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    backgroundColor: "#EEE",
    borderRadius: 30,
  }
});