import { View, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {
  const { name } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Usuário</Text>
        <Text style={styles.name}>{name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 30,
    borderRadius: 15,
    width: "80%",
    alignItems: "center",
  },
  label: {
    color: "#94a3b8",
    marginBottom: 5,
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});