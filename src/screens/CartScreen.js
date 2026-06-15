import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

export default function CartScreen({
  carrinho,
  alterarQuantidade,
  removerDoCarrinho,
  navigation,
}) {
  const { colors } = useTheme();

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  function renderItem({ item }) {
    return (
      <View
        style={[
          styles.itemCard,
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
            source={item.imagem}
            style={styles.itemImagem}
            resizeMode="contain"
          />
        </View>

        <View style={styles.itemInfo}>
          <Text style={[styles.itemNome, { color: colors.text }]}>
            {item.nome}
          </Text>

          <Text style={[styles.itemPreco, { color: colors.accent }]}>
            R$ {item.preco.toFixed(2)} cada
          </Text>

          <Text style={[styles.itemSubtotal, { color: colors.subtext }]}>
            {item.quantidade} {item.quantidade === 1 ? "unidade" : "unidades"} • Subtotal{" "}
            <Text style={[styles.itemSubtotalValor, { color: colors.text }]}>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </Text>
          </Text>

          <View style={styles.quantidadeArea}>
            <Pressable
              style={styles.quantidadeBotao}
              onPress={() => alterarQuantidade(item.id, -1)}
            >
              <Text style={styles.quantidadeTextoBotao}>-</Text>
            </Pressable>

            <View style={[styles.quantidadeBadge, { backgroundColor: colors.input }]}>
              <Text style={[styles.quantidadeTexto, { color: colors.text }]}>
                {item.quantidade}
              </Text>
            </View>

            <Pressable
              style={styles.quantidadeBotao}
              onPress={() => alterarQuantidade(item.id, 1)}
            >
              <Text style={styles.quantidadeTextoBotao}>+</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
  style={[
    styles.removerBotao,
    {
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ]}
  onPress={() => removerDoCarrinho(item.id)}
>
  <Text style={[styles.remover, { color: colors.accent }]}>Remover</Text>
</Pressable>
      </View>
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
        <BackButton color="#CA0002" backgroundColor="#FFFFFF" />

        <View style={styles.headerTexto}>
          <Text style={styles.titulo}>Carrinho</Text>
          <Text style={styles.subtitulo}>Revise os itens do seu pedido</Text>
        </View>
      </View>

      {carrinho.length === 0 ? (
        <View style={styles.vazioContainer}>
          <Text style={[styles.vazioTitulo, { color: colors.text }]}>
            Seu carrinho está vazio
          </Text>

          <Text style={[styles.vazioTexto, { color: colors.subtext }]}>
            Adicione produtos para montar seu pedido.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={carrinho}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.lista}
            showsVerticalScrollIndicator={false}
          />

          <View
            style={[
              styles.resumo,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View>
              <Text style={[styles.totalLabel, { color: colors.subtext }]}>
                Total
              </Text>

              <Text style={[styles.totalValor, { color: colors.text }]}>
                R$ {total.toFixed(2)}
              </Text>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.botaoFinalizar,
                pressed && styles.botaoPressionado,
              ]}
              onPress={() => navigation.navigate("Checkout")}
            >
              <Text style={styles.botaoFinalizarTexto}>Finalizar pedido</Text>
            </Pressable>
          </View>
        </>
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
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
itemSubtotal: {
  fontSize: 12,
  marginTop: 4,
},

itemSubtotalValor: {
  fontWeight: "bold",
},
  headerTexto: {
    marginTop: 58,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitulo: {
    color: "#FFE8E8",
    fontSize: 14,
    marginTop: 6,
  },

  lista: {
    padding: 20,
    paddingBottom: 140,
  },

  itemCard: {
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

  imagemBox: {
    width: 76,
    height: 76,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  itemImagem: {
    width: 66,
    height: 66,
  },

  itemInfo: {
    flex: 1,
  },

  itemNome: {
    fontSize: 15,
    fontWeight: "bold",
  },

itemPreco: {
  fontSize: 14,
  fontWeight: "bold",
  marginTop: 4,
},
quantidadeBadge: {
  minWidth: 36,
  height: 28,
  borderRadius: 14,
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 8,
},
  quantidadeArea: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  quantidadeBotao: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#CA0002",
    alignItems: "center",
    justifyContent: "center",
  },

  quantidadeTextoBotao: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  quantidadeTexto: {
    fontSize: 16,
    fontWeight: "bold",
  },

removerBotao: {
  paddingHorizontal: 10,
  paddingVertical: 7,
  borderRadius: 14,
  borderWidth: 1,
},

remover: {
  fontSize: 12,
  fontWeight: "bold",
},
  resumo: {
    borderRadius: 24,
    paddingTop: 18,
    paddingBottom: 24,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginBottom: 24,
    borderWidth: 1,
    elevation: 4,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  totalLabel: {
    fontSize: 13,
    marginBottom: 4,
  },

  totalValor: {
    fontSize: 24,
    fontWeight: "bold",
  },

  botaoFinalizar: {
    backgroundColor: "#CA0002",
    height: 48,
    paddingHorizontal: 22,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 150,
  },

  botaoFinalizarTexto: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  vazioContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  vazioTitulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  vazioTexto: {
    fontSize: 15,
    textAlign: "center",
  },
});