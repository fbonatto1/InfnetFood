import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import ProductCard from "../components/ProductCard";
import { useTheme } from "../context/ThemeContext";

const produtosPorCategoria = {
  Lanches: [
    {
      id: "lanches-1",
      nome: "Burger Clássico",
      descricao: "Hambúrguer artesanal com queijo, alface e molho especial.",
      preco: 24.9,
      imagem: require("../../assets/categorias/lanches.png"),
      larguraImagem: 65,
      alturaImagem: 65,
    },
    {
      id: "lanches-2",
      nome: "Cheeseburger Duplo",
      descricao: "Dois hambúrgueres, queijo derretido e pão brioche.",
      preco: 32.9,
      imagem: require("../../assets/categorias/xduplo.png"),
    },
  ],

  Pizzas: [
    {
      id: "pizzas-1",
      nome: "Pizza Margherita",
      descricao: "Molho de tomate, mussarela, manjericão e azeite.",
      preco: 39.9,
      imagem: require("../../assets/categorias/marguerita.png"),
      larguraImagem: 130,
      alturaImagem: 130,
    },
    {
      id: "pizzas-2",
      nome: "Pizza Pepperoni",
      descricao: "Mussarela, pepperoni e molho especial da casa.",
      preco: 44.9,
      imagem: require("../../assets/categorias/pepperoni.png"),
      larguraImagem: 120,
      alturaImagem: 120,
    },
  ],

  "Sabores do Brasil": [
    {
      id: "brasileira-1",
      nome: "Feijoada Completa",
      descricao: "Feijoada com arroz, couve, farofa e laranja.",
      preco: 34.9,
      imagem: require("../../assets/categorias/feijoada.png"),
    },
    {
      id: "brasileira-2",
      nome: "Prato Feito",
      descricao: "Arroz, feijão, bife, batata frita e salada.",
      preco: 27.9,
      imagem: require("../../assets/categorias/pratoFeito.png"),
      larguraImagem: 105,
      alturaImagem: 105,
    },
  ],

  Japonesa: [
    {
      id: "japonesa-1",
      nome: "Combo Sushi",
      descricao: "Seleção com sushis, sashimis e hot roll.",
      preco: 49.9,
      imagem: require("../../assets/categorias/japonesa.png"),
    },
    {
      id: "japonesa-2",
      nome: "Temaki Salmão",
      descricao: "Temaki de salmão fresco com cream cheese.",
      preco: 29.9,
      imagem: require("../../assets/categorias/temakiSalmao.png"),
      larguraImagem: 110,
      alturaImagem: 110,
    },
  ],

  Italiana: [
    {
      id: "italiana-1",
      nome: "Macarrão à Bolonhesa",
      descricao: "Massa com molho bolonhesa, queijo e manjericão.",
      preco: 31.9,
      imagem: require("../../assets/categorias/italiana.png"),
    },
    {
      id: "italiana-2",
      nome: "Lasanha da Casa",
      descricao: "Lasanha com molho vermelho, queijo e carne.",
      preco: 35.9,
      imagem: require("../../assets/categorias/lasanha.png"),
      larguraImagem: 110,
      alturaImagem: 110,
    },
  ],

  Churrasco: [
    {
      id: "churrasco-1",
      nome: "Costela BBQ",
      descricao: "Costela assada com molho barbecue e acompanhamentos.",
      preco: 45.9,
      imagem: require("../../assets/categorias/porkribs.png"),
      larguraImagem: 95,
      alturaImagem: 95,
    },
    {
      id: "churrasco-2",
      nome: "Picanha na Brasa",
      descricao: "Picanha grelhada com arroz, farofa, vinagrete e batata frita.",
      preco: 42.9,
      imagem: require("../../assets/categorias/churrasco.png"),
    },
  ],

  Sobremesas: [
    {
      id: "sobremesas-1",
      nome: "Açaí Completo",
      descricao: "Açaí com banana, morango, granola e leite condensado.",
      preco: 22.9,
      imagem: require("../../assets/categorias/sobremesas.png"),
      larguraImagem: 140,
      alturaImagem: 100,
    },
    {
      id: "sobremesas-2",
      nome: "Brownie com Sorvete",
      descricao: "Brownie quente servido com sorvete de creme.",
      preco: 19.9,
      imagem: require("../../assets/categorias/brownieSorvete.png"),
      larguraImagem: 100,
      alturaImagem: 100,
    },
  ],

  Bebidas: [
    {
      id: "bebidas-1",
      nome: "Refrigerante",
      descricao: "Lata 350ml gelada.",
      preco: 6.9,
      imagem: require("../../assets/categorias/refrigerante.png"),
      larguraImagem: 90,
      alturaImagem: 90,
    },
    {
      id: "bebidas-2",
      nome: "Suco Natural",
      descricao: "Suco natural de laranja 500ml.",
      preco: 9.9,
      imagem: require("../../assets/categorias/sucoLaranja.png"),
    },
  ],
};

export default function ProductsScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { categoria } = route.params;

  const produtos = produtosPorCategoria[categoria.nome] || [];

  function abrirDetalhes(produto) {
    navigation.navigate("ProdutoDetalhe", {
      produto,
      categoria,
    });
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
          <Text style={styles.titulo}>{categoria.nome}</Text>
          <Text style={styles.subtitulo}>
            Escolha um produto para ver os detalhes
          </Text>
        </View>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            produto={item}
            onPress={() => abrirDetalhes(item)}
          />
        )}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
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
    paddingBottom: 32,
  },
});