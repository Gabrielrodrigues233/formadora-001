import { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen({ navigation }: any) {
  const [nameInput, setNameInput] = useState("");
  const { setName } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja Online</Text>

      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="#aaa"
        value={nameInput}
        onChangeText={setNameInput}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (!nameInput) return;
          setName(nameInput);
          navigation.navigate("Home");
        }}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    marginBottom: 30,
    textAlign: "center",
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});