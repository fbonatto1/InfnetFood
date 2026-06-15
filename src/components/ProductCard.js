import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function ProductCard({ produto, onPress }) {
  const { colors } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        pressed && styles.cardPressionado,
      ]}
      onPress={onPress}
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
          style={[
            styles.imagem,
            {
              width: produto.larguraImagem || 82,
              height: produto.alturaImagem || 82,
            },
          ]}
          resizeMode="contain"
        />
      </View>

      <View style={styles.info}>
        <Text style={[styles.nome, { color: colors.text }]}>
          {produto.nome}
        </Text>

        <Text style={[styles.descricao, { color: colors.subtext }]}>
          {produto.descricao}
        </Text>

        <Text style={[styles.preco, { color: colors.accent }]}>
          R$ {produto.preco.toFixed(2)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    elevation: 3,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  cardPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  imagemBox: {
    width: 90,
    height: 90,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  imagem: {
    width: 82,
    height: 82,
  },

  info: {
    flex: 1,
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },

  descricao: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },

  preco: {
    fontSize: 16,
    fontWeight: "bold",
  },
});