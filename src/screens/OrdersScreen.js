import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

export default function OrdersScreen({ pedidos }) {
  const { colors } = useTheme();


function getStatusStyle(status) {
  if (status === "Confirmado") {
    return {
      backgroundColor: "#E0F2FE",
      textColor: "#0369A1",
      borderColor: "#7DD3FC",
    };
  }

  if (status === "Em preparo") {
    return {
      backgroundColor: "#FEF3C7",
      textColor: "#92400E",
      borderColor: "#FBBF24",
    };
  }

  if (status === "Saiu para entrega") {
    return {
      backgroundColor: "#FFEDD5",
      textColor: "#C2410C",
      borderColor: "#FDBA74",
    };
  }

  if (status === "Entregue") {
    return {
      backgroundColor: "#DCFCE7",
      textColor: "#166534",
      borderColor: "#86EFAC",
    };
  }

  return {
    backgroundColor: "#E5E7EB",
    textColor: "#374151",
    borderColor: "#D1D5DB",
  };
}

  function renderPedido({ item }) {
    return (
      <View
        style={[
          styles.pedidoCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.pedidoHeader}>
          <Text style={[styles.pedidoNumero, { color: colors.text }]}>
            Pedido {item.numero}
          </Text>

          <View
  style={[
    styles.statusBadge,
    {
      backgroundColor: getStatusStyle(item.status).backgroundColor,
      borderColor: getStatusStyle(item.status).borderColor,
    },
  ]}
>
  <Text
    style={[
      styles.statusTexto,
      {
        color: getStatusStyle(item.status).textColor,
      },
    ]}
  >
    {item.status}
  </Text>
</View>
        </View>

        <Text style={styles.restaurante}>{item.restaurante}</Text>

        <Text style={[styles.itens, { color: colors.subtext }]}>
          {item.itens}
        </Text>

        {item.endereco && (
          <Text style={[styles.infoExtra, { color: colors.subtext }]}>
            Entrega: {item.endereco}
          </Text>
        )}

        {item.pagamento && (
          <Text style={[styles.infoExtra, { color: colors.subtext }]}>
            Pagamento: {item.pagamento}
          </Text>
        )}

        <View
          style={[
            styles.pedidoFooter,
            {
              borderTopColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.data, { color: colors.subtext }]}>
            {item.data}
          </Text>

          <Text style={styles.total}>R$ {item.total.toFixed(2)}</Text>
        </View>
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
        <BackButton color="#A40106" backgroundColor="#FFFFFF" />

        <View style={styles.headerTexto}>
          <Text style={styles.titulo}>Meus Pedidos</Text>
          <Text style={styles.subtitulo}>Acompanhe seus pedidos atuais</Text>
        </View>
      </View>

      {pedidos.length === 0 ? (
        <View style={styles.vazioContainer}>
          <Text style={[styles.vazioTitulo, { color: colors.text }]}>
            Nenhum pedido encontrado
          </Text>

          <Text style={[styles.vazioTexto, { color: colors.subtext }]}>
            Seus pedidos confirmados aparecerão aqui.
          </Text>
        </View>
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id}
          renderItem={renderPedido}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
        />
      )}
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

  pedidoCard: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    elevation: 3,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  pedidoHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 12,
  },

  pedidoNumero: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
  },

statusBadge: {
  paddingVertical: 5,
  paddingHorizontal: 10,
  borderRadius: 20,
  borderWidth: 1,
},

statusTexto: {
  fontSize: 12,
  fontWeight: "bold",
},

restaurante: {
  color: "#E60012",
  fontSize: 15,
  fontWeight: "bold",
  marginBottom: 6,
},
  itens: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },

  infoExtra: {
    fontSize: 13,
    marginBottom: 4,
  },

  pedidoFooter: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  data: {
    fontSize: 13,
  },

  total: {
    color: "#F36F01",
    fontSize: 16,
    fontWeight: "bold",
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