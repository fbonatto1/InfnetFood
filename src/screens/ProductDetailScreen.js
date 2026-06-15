import { useRef, useState } from "react";
import { Animated, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

export default function ProductDetailScreen({
  route,
  navigation,
  adicionarAoCarrinho,
}) {
  const { colors } = useTheme();

  const { produto } = route.params;
  const [quantidade, setQuantidade] = useState(1);
  const [mensagem, setMensagem] = useState("");

  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(20)).current;

  function diminuirQuantidade() {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1);
    }
  }

  function aumentarQuantidade() {
    setQuantidade(quantidade + 1);
  }

  function adicionarProduto() {
    adicionarAoCarrinho(produto, quantidade);

    setMensagem(`${quantidade}x ${produto.nome} adicionado ao carrinho`);

    toastOpacity.setValue(0);
    toastTranslateY.setValue(20);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(toastOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(toastTranslateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),

      Animated.delay(1800),

      Animated.parallel([
        Animated.timing(toastOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(toastTranslateY, {
          toValue: 20,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setMensagem("");
      navigation.goBack();
    });
  }

  const total = produto.preco * quantidade;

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
        <BackButton color="#CA0002" backgroundColor="#FFFFFF" />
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
            styles.imagemBox,
            {
              backgroundColor: colors.input,
            },
          ]}
        >
          <Image
            source={produto.imagem}
            style={styles.imagem}
            resizeMode="contain"
          />
        </View>

        <Text style={[styles.nome, { color: colors.text }]}>
          {produto.nome}
        </Text>

        <Text style={[styles.descricao, { color: colors.subtext }]}>
          {produto.descricao}
        </Text>

        <Text style={[styles.preco, { color: colors.accent }]}>
          R$ {produto.preco.toFixed(2)}
        </Text>

        <View style={styles.quantidadeArea}>
          <Pressable
            style={({ pressed }) => [
              styles.quantidadeBotao,
              pressed && styles.botaoPressionado,
            ]}
            onPress={diminuirQuantidade}
          >
            <Text style={styles.quantidadeBotaoTexto}>-</Text>
          </Pressable>

          <View
            style={[
              styles.quantidadeBadge,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.quantidadeTexto, { color: colors.text }]}>
              {quantidade}
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.quantidadeBotao,
              pressed && styles.botaoPressionado,
            ]}
            onPress={aumentarQuantidade}
          >
            <Text style={styles.quantidadeBotaoTexto}>+</Text>
          </Pressable>
        </View>

        <Text style={[styles.subtotalTexto, { color: colors.subtext }]}>
          {quantidade} {quantidade === 1 ? "unidade" : "unidades"} • Subtotal{" "}
          <Text style={[styles.subtotalValor, { color: colors.text }]}>
            R$ {total.toFixed(2)}
          </Text>
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.botaoCarrinho,
            pressed && styles.botaoPressionado,
          ]}
          onPress={adicionarProduto}
        >
          <Text style={styles.botaoTexto}>
            Adicionar ao carrinho • R$ {total.toFixed(2)}
          </Text>
        </Pressable>
      </View>

      {mensagem !== "" && (
        <Animated.View
          style={[
            styles.toast,
            {
              opacity: toastOpacity,
              transform: [{ translateY: toastTranslateY }],
            },
          ]}
        >
          <Text style={styles.toastTexto}>{mensagem}</Text>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    backgroundColor: "#CA0002",
    height: 110,
    paddingHorizontal: 20,
    paddingTop: 18,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },

  card: {
    margin: 20,
    marginTop: -22,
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

  imagemBox: {
    width: 190,
    height: 190,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  imagem: {
    width: 170,
    height: 170,
  },

  nome: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  descricao: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 18,
  },

  preco: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  quantidadeArea: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  quantidadeBotao: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#CA0002",
    alignItems: "center",
    justifyContent: "center",
  },

  quantidadeBotaoTexto: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  quantidadeBadge: {
    minWidth: 48,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 14,
    borderWidth: 1,
  },

  quantidadeTexto: {
    fontSize: 22,
    fontWeight: "bold",
  },

  subtotalTexto: {
    fontSize: 13,
    marginBottom: 20,
    textAlign: "center",
  },

  subtotalValor: {
    fontWeight: "bold",
  },

  botaoCarrinho: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    backgroundColor: "#CA0002",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  toast: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 36,
    backgroundColor: "#1D7139",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    zIndex: 20,
    elevation: 10,
    alignItems: "center",
  },

  toastTexto: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
});