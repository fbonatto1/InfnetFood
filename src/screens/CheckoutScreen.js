import { useRef, useState } from "react";
import {
  Alert,
  Animated,
  FlatList,
  KeyboardAvoidingView,
  Modal,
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

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";
import { buscarEnderecoPorCep } from "../services/cepService";

import {
  notificarPedidoConfirmado,
  simularStatusPedido,
} from "../services/notificacoes";

export default function CheckoutScreen({
  carrinho,
  navigation,
  adicionarPedido,
  limparCarrinho,
  atualizarStatusPedido,
}) {
  const { colors } = useTheme();

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [numeroEndereco, setNumeroEndereco] = useState("");
  const [complementoEndereco, setComplementoEndereco] = useState("");
  const [cepValido, setCepValido] = useState(false);
  const [carregandoCep, setCarregandoCep] = useState(false);
  const [erroCep, setErroCep] = useState("");

  const [pagamento, setPagamento] = useState("");
  const [totalPedidoConfirmado, setTotalPedidoConfirmado] = useState(0);
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const [erros, setErros] = useState({
    endereco: "",
    pagamento: "",
  });

  const [modalSucesso, setModalSucesso] = useState(false);

  const sucessoOpacity = useRef(new Animated.Value(0)).current;
  const sucessoScale = useRef(new Animated.Value(0.85)).current;

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  async function consultarCep(valorCep) {
    const cepLimpo = valorCep.replace(/\D/g, "");

    setCep(cepLimpo);
    setErroCep("");
    setCepValido(false);
    setEndereco("");

    setErros((errosAtuais) => ({
      ...errosAtuais,
      endereco: "",
    }));

    if (cepLimpo.length !== 8) {
      return;
    }

    try {
      setCarregandoCep(true);

      const dadosEndereco = await buscarEnderecoPorCep(cepLimpo);

      const enderecoFormatado = `${dadosEndereco.logradouro}, ${dadosEndereco.bairro}, ${dadosEndereco.cidade} - ${dadosEndereco.uf}`;

      setEndereco(enderecoFormatado);
      setCepValido(true);
    } catch (error) {
      setErroCep(error.message);
      setCepValido(false);
      setEndereco("");
    } finally {
      setCarregandoCep(false);
    }
  }

  function alterarNumeroEndereco(valor) {
    setNumeroEndereco(valor);

    setErros((errosAtuais) => ({
      ...errosAtuais,
      endereco: "",
    }));
  }

  async function confirmarPedido() {
    if (pedidoConfirmado) return;

    const novosErros = {
      endereco: "",
      pagamento: "",
    };

    if (!cep.trim()) {
      novosErros.endereco = "Informe o CEP de entrega.";
    } else if (cep.length !== 8 || !cepValido) {
      novosErros.endereco = "Informe um CEP válido.";
    } else if (!numeroEndereco.trim()) {
      novosErros.endereco = "Informe o número da casa ou apartamento.";
    }

    if (!pagamento.trim()) {
      novosErros.pagamento = "Selecione o método de pagamento.";
    }

    if (novosErros.endereco || novosErros.pagamento) {
      setErros(novosErros);
      return;
    }

    if (carrinho.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione itens antes de finalizar.");
      return;
    }

    setErros({
      endereco: "",
      pagamento: "",
    });

    setPedidoConfirmado(true);

    const totalFinal = total;
    setTotalPedidoConfirmado(totalFinal);

    const idPedido = Date.now().toString();

    const enderecoCompleto = `${endereco}, nº ${numeroEndereco}${
      complementoEndereco.trim() ? ` - ${complementoEndereco}` : ""
    }`;

    adicionarPedido({
      id: idPedido,
      restaurante: "InfnetFood",
      itens: carrinho
        .map((item) => `${item.quantidade}x ${item.nome}`)
        .join(", "),
      total: totalFinal,
      endereco: enderecoCompleto,
      pagamento,
      status: "Confirmado",
    });

    await notificarPedidoConfirmado();
    await simularStatusPedido();

    setTimeout(() => {
      atualizarStatusPedido(idPedido, "Em preparo");
    }, 5000);

    setTimeout(() => {
      atualizarStatusPedido(idPedido, "Saiu para entrega");
    }, 10000);

    setTimeout(() => {
      atualizarStatusPedido(idPedido, "Entregue");
    }, 15000);

    mostrarModalSucesso();
  }

  function mostrarModalSucesso() {
    setModalSucesso(true);

    sucessoOpacity.setValue(0);
    sucessoScale.setValue(0.85);

    Animated.parallel([
      Animated.timing(sucessoOpacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(sucessoScale, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }

  function irParaPedidos() {
    setModalSucesso(false);
    limparCarrinho();

    navigation.reset({
      index: 1,
      routes: [{ name: "Home" }, { name: "Pedidos" }],
    });
  }

  function renderItem({ item }) {
    return (
      <View style={styles.itemResumo}>
        <Text style={[styles.itemNome, { color: colors.text }]}>
          {item.quantidade}x {item.nome}
        </Text>

        <Text style={[styles.itemPreco, { color: colors.accent }]}>
          R$ {(item.preco * item.quantidade).toFixed(2)}
        </Text>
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
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
      >
        <View style={styles.header}>
          <BackButton color="#A40106" backgroundColor="#FFFFFF" />

          <View style={styles.headerTexto}>
            <Text style={styles.titulo}>Checkout</Text>
            <Text style={styles.subtitulo}>Revise e confirme seu pedido</Text>
          </View>
        </View>

        <ScrollView
          style={styles.conteudo}
          contentContainerStyle={styles.conteudoScroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Resumo do pedido
            </Text>

            <FlatList
              data={carrinho}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              scrollEnabled={false}
            />

            <View
              style={[
                styles.totalLinha,
                {
                  borderTopColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.totalLabel, { color: colors.subtext }]}>
                Total
              </Text>

              <Text style={[styles.totalValor, { color: colors.accent }]}>
                R$ {total.toFixed(2)}
              </Text>
            </View>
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
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Dados de entrega
            </Text>

            <Text style={[styles.label, { color: colors.text }]}>CEP</Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor:
                    erroCep || erros.endereco ? "#CA0002" : colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Digite o CEP"
              placeholderTextColor={colors.subtext}
              value={cep}
              onChangeText={consultarCep}
              keyboardType="numeric"
              maxLength={8}
            />

            {carregandoCep && (
              <Text style={[styles.ajudaTexto, { color: colors.subtext }]}>
                Buscando endereço...
              </Text>
            )}

            {erroCep ? <Text style={styles.erroTexto}>{erroCep}</Text> : null}

            <Text style={[styles.label, { color: colors.text }]}>Endereço</Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Endereço preenchido pelo CEP"
              placeholderTextColor={colors.subtext}
              value={endereco}
              editable={false}
            />

            <Text style={[styles.label, { color: colors.text }]}>Número</Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor: erros.endereco ? "#CA0002" : colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Ex: 123"
              placeholderTextColor={colors.subtext}
              value={numeroEndereco}
              onChangeText={alterarNumeroEndereco}
              keyboardType="numeric"
            />

            {erros.endereco ? (
              <Text style={styles.erroTexto}>{erros.endereco}</Text>
            ) : null}

            <Text style={[styles.label, { color: colors.text }]}>
              Complemento / Apto
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Ex: Apto 45, bloco B"
              placeholderTextColor={colors.subtext}
              value={complementoEndereco}
              onChangeText={setComplementoEndereco}
            />

            <Text style={[styles.label, { color: colors.text }]}>
              Método de pagamento
            </Text>

            <View style={styles.pagamentoOpcoes}>
              {["Pix", "Cartão", "Dinheiro"].map((opcao) => {
                const selecionado = pagamento === opcao;

                return (
                  <Pressable
                    key={opcao}
                    style={[
                      styles.pagamentoBotao,
                      {
                        backgroundColor: selecionado ? "#A40106" : colors.input,
                        borderColor: selecionado ? "#A40106" : colors.border,
                      },
                    ]}
                    onPress={() => {
                      setPagamento(opcao);

                      setErros((errosAtuais) => ({
                        ...errosAtuais,
                        pagamento: "",
                      }));
                    }}
                  >
                    <Text
                      style={[
                        styles.pagamentoTexto,
                        {
                          color: selecionado ? "#FFFFFF" : colors.text,
                        },
                      ]}
                    >
                      {opcao}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {erros.pagamento !== "" && (
              <Text style={styles.erroTexto}>{erros.pagamento}</Text>
            )}

            <Pressable
              style={({ pressed }) => [
                styles.botaoConfirmar,
                pressed && styles.botaoPressionado,
                pedidoConfirmado && styles.botaoDesativado,
              ]}
              onPress={confirmarPedido}
              disabled={pedidoConfirmado}
            >
              <Text style={styles.botaoTexto}>
                {pedidoConfirmado ? "Pedido confirmado" : "Confirmar pedido"}
              </Text>
            </Pressable>
          </View>
        </ScrollView>

        <Modal
          visible={modalSucesso}
          transparent
          animationType="none"
          onRequestClose={irParaPedidos}
        >
          <View style={styles.sucessoOverlay}>
            <Animated.View
              style={[
                styles.sucessoCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  opacity: sucessoOpacity,
                  transform: [{ scale: sucessoScale }],
                },
              ]}
            >
              <View style={styles.sucessoIcone}>
                <Ionicons name="checkmark" size={36} color="#FFFFFF" />
              </View>

              <Text style={[styles.sucessoTitulo, { color: colors.text }]}>
                Pedido confirmado!
              </Text>

              <Text style={[styles.sucessoTexto, { color: colors.subtext }]}>
                Seu pedido foi enviado para preparo.
              </Text>

              <View
                style={[styles.sucessoResumo, { backgroundColor: colors.input }]}
              >
                <Text
                  style={[styles.sucessoResumoLabel, { color: colors.subtext }]}
                >
                  Total do pedido
                </Text>

                <Text
                  style={[styles.sucessoResumoValor, { color: colors.accent }]}
                >
                  R$ {totalPedidoConfirmado.toFixed(2)}
                </Text>

                <Text style={[styles.sucessoPagamento, { color: colors.subtext }]}>
                  Pagamento: {pagamento}
                </Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.sucessoBotao,
                  pressed && styles.botaoPressionado,
                ]}
                onPress={irParaPedidos}
              >
                <Text style={styles.sucessoBotaoTexto}>Ver meus pedidos</Text>
              </Pressable>
            </Animated.View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  header: {
    backgroundColor: "#A40106",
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

  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  conteudoScroll: {
    paddingBottom: 50,
  },

  card: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    elevation: 3,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 14,
  },

  itemResumo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 12,
  },

  itemNome: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
  },

  itemPreco: {
    fontSize: 14,
    fontWeight: "bold",
  },

  totalLinha: {
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  totalLabel: {
    fontSize: 15,
  },

  totalValor: {
    fontSize: 22,
    fontWeight: "bold",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },

  input: {
    height: 50,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 14,
    fontSize: 15,
    borderWidth: 1,
    outlineStyle: "none",
  },

  ajudaTexto: {
    fontSize: 12,
    marginTop: -6,
    marginBottom: 12,
  },

  erroTexto: {
    color: "#F36F01",
    fontSize: 12,
    fontWeight: "700",
    marginTop: -8,
    marginBottom: 12,
  },

  pagamentoOpcoes: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },

  pagamentoBotao: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },

  pagamentoTexto: {
    fontSize: 14,
    fontWeight: "700",
  },

  botaoConfirmar: {
    height: 52,
    borderRadius: 26,
    backgroundColor: "#A40106",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },

  botaoDesativado: {
    opacity: 0.6,
  },

  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  sucessoOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  sucessoCard: {
    width: "100%",
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    elevation: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  sucessoIcone: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  sucessoTitulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  sucessoTexto: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },

  sucessoResumo: {
    width: "100%",
    borderRadius: 18,
    padding: 16,
    marginTop: 20,
    alignItems: "center",
  },

  sucessoResumoLabel: {
    fontSize: 13,
    marginBottom: 4,
  },

  sucessoResumoValor: {
    fontSize: 26,
    fontWeight: "bold",
  },

  sucessoPagamento: {
    fontSize: 13,
    marginTop: 6,
  },

  sucessoBotao: {
    width: "100%",
    height: 52,
    borderRadius: 26,
    backgroundColor: "#A40106",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
  },

  sucessoBotaoTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});