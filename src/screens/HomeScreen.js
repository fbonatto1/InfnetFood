import { useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "../context/ThemeContext";

const categorias = [
  {
    id: "1",
    nome: "Lanches",
    imagem: require("../../assets/categorias/combo_lanches.png"),
    cor: "#F7F7F7",
    largura: 80,
    altura: 80,
  },
  {
    id: "2",
    nome: "Pizzas",
    imagem: require("../../assets/categorias/pizzas.png"),
    cor: "#F7F7F7",
    largura: 60,
    altura: 60,
    marginTop: 10,
  },
  {
    id: "3",
    nome: "Sabores\ndo Brasil",
    chave: "Sabores do Brasil",
    imagem: require("../../assets/categorias/feijoada.png"),
    cor: "#F7F7F7",
    largura: 60,
    altura: 60,
  },
  {
    id: "4",
    nome: "Japonesa",
    imagem: require("../../assets/categorias/japonesa.png"),
    cor: "#F7F7F7",
    largura: 55,
    altura: 55,
  },
  {
    id: "5",
    nome: "Italiana",
    imagem: require("../../assets/categorias/italiana.png"),
    cor: "#F7F7F7",
    largura: 50,
    altura: 50,
  },
  {
    id: "6",
    nome: "Churrasco",
    imagem: require("../../assets/categorias/churrasco.png"),
    cor: "#F7F7F7",
    largura: 65,
    altura: 65,
  },
  {
    id: "7",
    nome: "Sobremesas",
    imagem: require("../../assets/categorias/sobremesas.png"),
    cor: "#F7F7F7",
    largura: 100,
    altura: 100,
  },
  {
    id: "8",
    nome: "Bebidas",
    imagem: require("../../assets/categorias/bebidas.png"),
    cor: "#F7F7F7",
    largura: 110,
    altura: 110,
  },
];

export default function HomeScreen({ navigation, quantidadeCarrinho }) {
  const { colors, darkMode } = useTheme();
  const [busca, setBusca] = useState("");

  const categoriasFiltradas = categorias.filter((item) =>
    item.nome.toLowerCase().includes(busca.trim().toLowerCase())
  );

  function renderCategoria({ item }) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.categoriaCard,
          {
            backgroundColor: darkMode ? "#1F2937" : colors.card,
            borderColor: darkMode ? "rgba(255,255,255,0.12)" : colors.border,
          },
          pressed && styles.botaoPressionado,
        ]}
        onPress={() =>
        navigation.navigate("Produtos", {
          categoria: {
            ...item,
            nome: item.chave || item.nome,
          },
        })
      }
      >
        <View
          style={[
            styles.emojiBox,
            {
              backgroundColor: darkMode ? "#2D3748" : item.cor,
              borderColor: darkMode ? "rgba(255,255,255,0.08)" : "transparent",
            },
          ]}
        >
          <Image
            source={item.imagem}
            style={[
              styles.categoriaImagem,
              {
                width: item.largura,
                height: item.altura,
                marginTop: item.marginTop,
              },
            ]}
            resizeMode="contain"
          />
        </View>

        <Text style={[styles.categoriaNome, { color: colors.text }]}>
          {item.nome}
        </Text>
      </Pressable>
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
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.topo}>
            <View style={styles.header}>
              <View>
                <Text style={styles.localizacaoLabel}>Entregar em</Text>
                <Text style={styles.localizacao}>Centro, Rio de Janeiro</Text>
              </View>

              <View style={styles.headerActions}>
                <Pressable
                  style={({ pressed }) => [
                    styles.cartButton,
                    pressed && styles.botaoPressionado,
                  ]}
                  onPress={() => navigation.navigate("Carrinho")}
                >
                  <Ionicons name="cart-outline" size={20} color="#A40106" />

                  {quantidadeCarrinho > 0 && (
                    <View style={styles.cartBadge}>
                      <Text style={styles.cartBadgeText}>
                        {quantidadeCarrinho}
                      </Text>
                    </View>
                  )}
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.cartButton,
                    pressed && styles.botaoPressionado,
                  ]}
                  onPress={() => navigation.navigate("Configuracoes")}
                >
                  <Ionicons
                    name="settings-outline"
                    size={20}
                    color="#A40106"
                  />
                </Pressable>
              </View>
            </View>

            <View style={styles.boasVindas}>
              <Text style={styles.saudacao}>Olá, seja bem-vindo 👋</Text>
              <Text style={styles.subtitulo}>
                O que você quer comer hoje?
              </Text>
            </View>

            <View
              style={[
                styles.buscaBox,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons
                name="search"
                size={20}
                color={darkMode ? "#CBD5E1" : "#94A3B8"}
              />

              <TextInput
                style={[
                  styles.buscaInput,
                  {
                    color: colors.text,
                  },
                ]}
                placeholder="Buscar categoria"
                placeholderTextColor={colors.subtext}
                value={busca}
                onChangeText={setBusca}
                returnKeyType="search"
              />

              {busca.length > 0 && (
                <Pressable onPress={() => setBusca("")}>
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={darkMode ? "#CBD5E1" : "#94A3B8"}
                  />
                </Pressable>
              )}
            </View>
          </View>

          <View
            style={[
              styles.conteudo,
              {
                backgroundColor: colors.background,
              },
            ]}
          >
            <View style={styles.atalhos}>
              <Pressable
                style={({ pressed }) => [
                  styles.atalhoCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                  pressed && styles.botaoPressionado,
                ]}
                onPress={() => navigation.navigate("Perfil")}
              >
                <Ionicons
                  name="person-outline"
                  size={24}
                  color={darkMode ? "#F36F01" : "#CA0002"}
                />

                <Text style={[styles.atalhoTexto, { color: colors.text }]}>
                  Perfil
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.atalhoCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                  pressed && styles.botaoPressionado,
                ]}
                onPress={() => navigation.navigate("Pedidos")}
              >
                <Ionicons
                  name="receipt-outline"
                  size={24}
                  color={darkMode ? "#F36F01" : "#CA0002"}
                />

                <Text style={[styles.atalhoTexto, { color: colors.text }]}>
                  Pedidos
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.atalhoCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                  pressed && styles.botaoPressionado,
                ]}
                onPress={() => navigation.navigate("Mapa")}
              >
                <Ionicons
                  name="map-outline"
                  size={24}
                  color={darkMode ? "#F36F01" : "#CA0002"}
                />

                <Text style={[styles.atalhoTexto, { color: colors.text }]}>
                  Mapa
                </Text>
              </Pressable>
            </View>

            <View style={styles.cupomBox}>
              <View>
                <Text style={styles.cupomTitulo}>Cupom especial</Text>
                <Text style={styles.cupomTexto}>
                  Use INFNET10 e economize hoje
                </Text>
              </View>

              <View style={styles.cupomTag}>
                <Text style={styles.cupomTagText}>10%</Text>
              </View>
            </View>

            <View style={styles.tituloLinha}>
              <Text style={[styles.tituloSecao, { color: colors.text }]}>
                Categorias
              </Text>

              {busca.length > 0 && (
                <Text style={[styles.resultadoTexto, { color: colors.subtext }]}>
                  {categoriasFiltradas.length} resultado(s)
                </Text>
              )}
            </View>

<FlatList
  data={categoriasFiltradas}
  keyExtractor={(item) => item.id}
  renderItem={renderCategoria}
  numColumns={3}
  scrollEnabled={false}
  columnWrapperStyle={styles.linhaCategorias}
  contentContainerStyle={styles.listaCategorias}
  ListEmptyComponent={
    <View style={styles.semResultadoBox}>
      <Ionicons
        name="search-outline"
        size={28}
        color={colors.subtext}
      />

      <Text
        style={[
          styles.semResultadoTitulo,
          {
            color: colors.text,
          },
        ]}
      >
        Nenhuma categoria encontrada
      </Text>

      <Text
        style={[
          styles.semResultadoTexto,
          {
            color: colors.subtext,
          },
        ]}
      >
        Tente buscar por Lanches, Pizzas, Bebidas ou Sobremesas.
      </Text>
    </View>
  }
/>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 36,
  },

  topo: {
    backgroundColor: "#A40106",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },

  header: {
    marginTop: 8,
    marginBottom: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  localizacaoLabel: {
    color: "#FFE8E8",
    fontSize: 12,
  },

  localizacao: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 2,
  },

  boasVindas: {
    marginBottom: 18,
  },

  saudacao: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitulo: {
    color: "#FFE8E8",
    fontSize: 15,
    marginTop: 4,
  },

  buscaBox: {
    height: 50,
    borderRadius: 25,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
  },

  buscaInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 30,
  },

  atalhos: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  atalhoCard: {
    flex: 1,
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  atalhoTexto: {
    fontSize: 14,
    fontWeight: "700",
  },

  cupomBox: {
    backgroundColor: "#CA0002",
    borderRadius: 22,
    padding: 18,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderLeftWidth: 6,
    borderLeftColor: "#FEC614",
  },

  cupomTitulo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  cupomTexto: {
    color: "#FDEBD3",
    fontSize: 13,
    marginTop: 4,
  },

  cupomTag: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#FF7B00",
    alignItems: "center",
    justifyContent: "center",
  },

  cupomTagText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  tituloLinha: {
    marginBottom: 14,
  },

  tituloSecao: {
    fontSize: 21,
    fontWeight: "bold",
  },

  resultadoTexto: {
    fontSize: 13,
    marginTop: 4,
  },

  listaCategorias: {
    paddingBottom: 20,
  },

  linhaCategorias: {
  gap: 14,
  marginBottom: 14,
  },

categoriaCard: {
  width: "30.5%",
  height: 112,
  borderRadius: 18,
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 10,
  borderWidth: 1,
  elevation: 3,
  shadowColor: "#000000",
  shadowOpacity: 0.1,
  shadowRadius: 7,
  shadowOffset: { width: 0, height: 3 },
},

  emojiBox: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    borderWidth: 1,
  },

  categoriaImagem: {},

  categoriaNome: {
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },

  semResultadoBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 34,
    paddingHorizontal: 20,
  },

  semResultadoTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },

  semResultadoTexto: {
    fontSize: 13,
    marginTop: 6,
    textAlign: "center",
    lineHeight: 18,
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },

  cartButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginRight: -6,
  },

  cartBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FF7B00",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: "#CA0002",
  },

  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
});