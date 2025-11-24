import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { users } from "../data/users";
import AppHeader from "../components/AppHeader";
import SearchField from "../components/SearchField";
import UserCard from "../components/UserCard";
import { RootStackParamList } from "../../App";
import { UserModel } from "../models/UserModel";

type Props = NativeStackScreenProps<RootStackParamList, "Users">;

export default function UsersPage({ navigation }: Props) {
  // Estado que armazena a lista filtrada de usuarios
  // inicia com todos os usuarios
  const [filtered, setFiltered] = useState<UserModel[]>(users);

  // Funcao de busca executar ao digitar no campo de busca
  const search = (query: string) => {
    setFiltered(
      users.filter(u =>
        // Filtra os usuarios por nome ou username
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.username.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  return (
    <View style={styles.container}>
      
      {/* Componente AppHeader da tela de usuarios */}
      <AppHeader title="Listagem de Usuários" showBack={false} />

      <View style={styles.content}>   
        {/* Campo de busca para filtrar usuarios */}     
        <SearchField 
          placeholder="Buscar usuário por nome"
          onChange={search} // define a funcao de filtro no campo
        />

        {/* Lista de usuarios com scroll */}
        <FlatList
          data={filtered} // exibe a lista filtrada
          keyExtractor={item => item.id.toString()} // id dos itens
          renderItem={({ item }) => (
            // Cada usuario da lista representado por um UserCard
            <UserCard user={item} />
          )}
        />
      </View>
    </View>
  );
}

// Estilizacao da pagina
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 12, flex: 1 },
});