import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { UserModel } from "../models/UserModel";

// Interface das propriedades do UserCard
interface UserCardProps {
  user: UserModel; // Dados do usuario do card
  onPress?: () => void; // Acao do botao albuns
}

export default function UserCard({ user, onPress }: UserCardProps) {
  return (
    // Container principal do card
    <View style={styles.card}>
      {/* Avatar com a inicial do nome do usuario */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user.name?.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* Nome e username */}
      <View style={styles.textContainer}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.username}>@{user.username}</Text>
      </View>

      {/* Botao de albuns do usuario */}
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && { opacity: 0.6 }
        ]}
      >
        {/* Ícone do botao */}
        <MaterialIcons name="folder" size={18} color="#fff" />
        {/* Texto do botao */}
        <Text style={styles.buttonText}>Álbuns</Text>
      </Pressable>
    </View>
  );
}

// Estilizacao do componente
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F3F3",
    padding: 14,
    marginBottom: 10,
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D9D9D9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: "#555",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#53D4FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});