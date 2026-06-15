import { Ionicons } from "@expo/vector-icons";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

export default function ProfileScreen({ sair, usuario }) {
  const { colors } = useTheme();

  const usuarioAtual = {
    nome: usuario?.nome || "Usuário",
    email: usuario?.email || "E-mail não informado",
    telefone: usuario?.telefone || "(21) 99999-9999",
    endereco: usuario?.endereco || "Centro, Rio de Janeiro",
  };

  function fazerLogout() {
    Alert.alert(
      "Sair da conta",
      "Deseja realmente sair do InfnetFood?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Sair",
          style: "destructive",
          onPress: sair,
        },
      ]
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <View style={styles.header}>
        <BackButton color="#A40106" backgroundColor="#FFFFFF" />

        <Text style={styles.titulo}>Meu Perfil</Text>
        <Text style={styles.subtitulo}>Informações do usuário logado</Text>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: colors.input,
              borderColor: "#FEC614",
            },
          ]}
        >
          <Ionicons name="person" size={58} color="#CA0002" />
        </View>

        <Text style={[styles.nome, { color: colors.text }]}>
          {usuarioAtual.nome}
        </Text>

        <Text style={[styles.email, { color: colors.subtext }]}>
          {usuarioAtual.email}
        </Text>

        <View
          style={[
            styles.infoBox,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              borderLeftColor: "#F36F01",
            },
          ]}
        >
          <Text style={[styles.label, { color: colors.subtext }]}>
            Telefone
          </Text>

          <Text style={[styles.valor, { color: colors.text }]}>
            {usuarioAtual.telefone}
          </Text>
        </View>

        <View
          style={[
            styles.infoBox,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              borderLeftColor: "#F36F01",
            },
          ]}
        >
          <Text style={[styles.label, { color: colors.subtext }]}>
            Endereço padrão
          </Text>

          <Text style={[styles.valor, { color: colors.text }]}>
            {usuarioAtual.endereco}
          </Text>
        </View>

        <View
          style={[
            styles.infoBox,
            {
              backgroundColor: colors.input,
              borderColor: colors.border,
              borderLeftColor: "#F36F01",
            },
          ]}
        >
          <Text style={[styles.label, { color: colors.subtext }]}>
            Tipo de conta
          </Text>

          <Text style={[styles.valor, { color: colors.text }]}>
            Cliente InfnetFood
          </Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          pressed && styles.botaoPressionado,
        ]}
        onPress={fazerLogout}
      >
        <Ionicons name="log-out-outline" size={17} color="#FFFFFF" />
        <Text style={styles.logoutText}>Sair</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    backgroundColor: "#A40106",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 34,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 58,
  },

  subtitulo: {
    color: "#FFE8E8",
    fontSize: 14,
    marginTop: 6,
  },

  card: {
    margin: 20,
    marginTop: -18,
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    elevation: 4,
    shadowColor: "#000000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 3,
  },

  nome: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },

  email: {
    fontSize: 15,
    marginBottom: 24,
    textAlign: "center",
  },

  infoBox: {
    width: "100%",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderLeftWidth: 4,
  },

  label: {
    fontSize: 13,
    marginBottom: 4,
  },

  valor: {
    fontSize: 15,
    fontWeight: "700",
  },

  logoutButton: {
    height: 42,
    paddingHorizontal: 22,
    borderRadius: 21,
    backgroundColor: "#8B0205",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 18,
  },

  logoutText: {
    marginLeft: 8,
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
});