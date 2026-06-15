import { useEffect, useRef, useState } from "react";
import { View, StyleSheet, Text, Image, Animated } from "react-native";
import { Asset } from "expo-asset";

import AppNavigator from "./src/navigation/AppNavigator";
import { ThemeProvider } from "./src/context/ThemeContext";
import { configurarNotificacoes } from "./src/services/notificacoes";

export default function App() {
  useEffect(() => {
  configurarNotificacoes();
}, []);
  const [carregouAssets, setCarregouAssets] = useState(false);
  const progresso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progresso, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    async function carregarAssets() {
      try {
        await Asset.loadAsync([
          require("./assets/InfnetLogo.png"),

          require("./assets/categorias/lanches.png"),
          require("./assets/categorias/pizzas.png"),
          require("./assets/categorias/feijoada.png"),
          require("./assets/categorias/japonesa.png"),
          require("./assets/categorias/italiana.png"),
          require("./assets/categorias/churrasco.png"),
          require("./assets/categorias/sobremesas.png"),
          require("./assets/categorias/bebidas.png"),
          require("./assets/categorias/xduplo.png"),
          require("./assets/categorias/combo_lanches.png"),
          require("./assets/categorias/marguerita.png"),
          require("./assets/categorias/pepperoni.png"),
          require("./assets/categorias/pratoFeito.png"),
          require("./assets/categorias/temakiSalmao.png"),
          require("./assets/categorias/lasanha.png"),
          require("./assets/categorias/porkribs.png"),
          require("./assets/categorias/brownieSorvete.png"),
          require("./assets/categorias/refrigerante.png"),
          require("./assets/categorias/sucoLaranja.png"),
        ]);

        setCarregouAssets(true);
      } catch (erro) {
        console.log("Erro ao carregar imagens:", erro);
        setCarregouAssets(true);
      }
    }

  carregarAssets();
}, [progresso]);

  const larguraBarra = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  if (!carregouAssets) {
    return (
      <View style={styles.loading}>
        <View style={styles.loadingCard}>
          <Image
            source={require("./assets/InfnetLogo.png")}
            style={styles.loadingLogo}
            resizeMode="contain"
          />

          <Text style={styles.loadingTitle}>InfnetFood</Text>
          <Text style={styles.loadingSubtitle}>FOOD DELIVERY</Text>

          <View style={styles.loadingBar}>
            <Animated.View
              style={[
                styles.loadingBarFill,
                { width: larguraBarra },
              ]}
            />
          </View>

          <Text style={styles.loadingText}>
            Preparando o InfnetFood para você...
          </Text>
        </View>
      </View>
    );
  }

    return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: "#A40106",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  loadingCard: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  loadingLogo: {
    width: 130,
    height: 130,
    marginBottom: 12,
  },

  loadingTitle: {
    color: "#CA0002",
    fontSize: 30,
    fontWeight: "bold",
  },

  loadingSubtitle: {
    marginTop: 2,
    color: "#190A07",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
  },

  loadingBar: {
    width: "80%",
    height: 8,
    backgroundColor: "#F3F4F6",
    borderRadius: 999,
    marginTop: 22,
    overflow: "hidden",
  },

  loadingBarFill: {
    height: "100%",
    backgroundColor: "#FFB000",
    borderRadius: 999,
  },

  loadingText: {
    marginTop: 16,
    color: "#6B7280",
    fontSize: 14,
    textAlign: "center",
  },
});