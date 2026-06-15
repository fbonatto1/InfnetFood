import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import ProductsScreen from "../screens/ProductsScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import DetalhesRestaurante from "../screens/DetalhesRestaurante";
import CheckoutScreen from "../screens/CheckoutScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import OrdersScreen from "../screens/OrdersScreen";
import MapScreen from "../screens/MapScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [carrinho, setCarrinho] = useState([]);

function atualizarStatusPedido(idPedido, novoStatus) {
  setPedidos((pedidosAtuais) =>
    pedidosAtuais.map((pedido) =>
      pedido.id === idPedido
        ? { ...pedido, status: novoStatus }
        : pedido
    )
  );
}

  function entrar(usuario) {
    setUsuarioLogado(usuario);
  }

  function sair() {
    setUsuarioLogado(null);
    setCarrinho([]);
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  const quantidadeCarrinho = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  function adicionarAoCarrinho(produto, quantidade) {
    setCarrinho((carrinhoAtual) => {
      const produtoJaExiste = carrinhoAtual.find(
        (item) => item.id === produto.id
      );

      if (produtoJaExiste) {
        return carrinhoAtual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      }

      return [
        ...carrinhoAtual,
        {
          ...produto,
          quantidade,
        },
      ];
    });
  }

  function alterarQuantidade(id, valor) {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + valor }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function removerDoCarrinho(id) {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.filter((item) => item.id !== id)
    );
  }

  function adicionarPedido(dadosPedido) {
    const novoPedido = {
      id: Date.now().toString(),
      numero: `#${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Em preparo",
      data: "Agora",
      ...dadosPedido,
    };

    setPedidos((pedidosAtuais) => [novoPedido, ...pedidosAtuais]);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {usuarioLogado === null ? (
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} entrar={entrar} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Home">
              {(props) => (
                <HomeScreen
                  {...props}
                  quantidadeCarrinho={quantidadeCarrinho}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Perfil">
              {(props) => (
                <ProfileScreen
                  {...props}
                  sair={sair}
                  usuario={usuarioLogado}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Produtos" component={ProductsScreen} />

            <Stack.Screen name="ProdutoDetalhe">
              {(props) => (
                <ProductDetailScreen
                  {...props}
                  adicionarAoCarrinho={adicionarAoCarrinho}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Carrinho">
              {(props) => (
                <CartScreen
                  {...props}
                  carrinho={carrinho}
                  alterarQuantidade={alterarQuantidade}
                  removerDoCarrinho={removerDoCarrinho}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Checkout">
              {(props) => (
                <CheckoutScreen
                  {...props}
                  carrinho={carrinho}
                  adicionarPedido={adicionarPedido}
                  limparCarrinho={limparCarrinho}
                  atualizarStatusPedido={atualizarStatusPedido}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Pedidos">
              {(props) => <OrdersScreen {...props} pedidos={pedidos} />}
            </Stack.Screen>

            <Stack.Screen name="Mapa" component={MapScreen} />

            <Stack.Screen
              name="DetalhesRestaurante"
              component={DetalhesRestaurante}
            />

            <Stack.Screen name="Configuracoes" component={SettingsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}