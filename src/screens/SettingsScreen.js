import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

export default function SettingsScreen() {
  const { darkMode, setDarkMode, colors } = useTheme();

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

        <View style={styles.headerIcon}>
          <Ionicons name="settings-outline" size={28} color="#FFFFFF" />
        </View>

        <Text style={styles.titulo}>Configurações</Text>
        <Text style={styles.subtitulo}>Personalize sua experiência</Text>
      </View>

      <View style={styles.conteudo}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.row}>
            <View
              style={[
                styles.iconeTema,
                {
                  backgroundColor: colors.input,
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons
                name={darkMode ? "moon" : "sunny"}
                size={24}
                color={darkMode ? "#FEC614" : "#F36F01"}
              />
            </View>

            <View style={styles.textArea}>
              <Text style={[styles.cardTitulo, { color: colors.text }]}>
                Tema escuro
              </Text>

              <Text style={[styles.cardTexto, { color: colors.subtext }]}>
                {darkMode ? "Modo escuro ativado" : "Modo claro ativado"}
              </Text>
            </View>

            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: "#A538F1", true: "#8B0205" }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View
          style={[
            styles.previewCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.previewTitulo, { color: colors.text }]}>
            Prévia do tema
          </Text>

          <Text style={[styles.previewTexto, { color: colors.subtext }]}>
            As cores principais do app mudam de acordo com o tema escolhido.
          </Text>

          <View
            style={[
              styles.previewBox,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.previewLinha}>
              <View style={styles.previewAvatar}>
                <Ionicons name="fast-food-outline" size={22} color="#CA0002" />
              </View>

              <View style={styles.previewTextos}>
                <Text style={[styles.previewNome, { color: colors.text }]}>
                  InfnetFood
                </Text>

                <Text style={[styles.previewDescricao, { color: colors.subtext }]}>
                  Pedido pronto para ser confirmado
                </Text>
              </View>
            </View>

            <Text style={[styles.previewPreco, { color: colors.accent }]}>
              R$ 39.90
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.botaoPreview,
              {
                backgroundColor: colors.button,
              },
              pressed && styles.botaoPressionado,
            ]}
          >
            <Text style={[styles.botaoPreviewTexto, { color: colors.buttonText }]}>
              Exemplo de botão
            </Text>
          </Pressable>
        </View>
      </View>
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

  headerIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 16,
  },

  subtitulo: {
    color: "#FFE8E8",
    fontSize: 14,
    marginTop: 6,
  },

  conteudo: {
    flex: 1,
    padding: 20,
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

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconeTema: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  textArea: {
    flex: 1,
    paddingRight: 16,
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
  },

  cardTexto: {
    fontSize: 14,
    marginTop: 5,
  },

  previewCard: {
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  previewTitulo: {
    fontSize: 17,
    fontWeight: "bold",
  },

  previewTexto: {
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },

  previewBox: {
    borderRadius: 18,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
  },

  previewLinha: {
    flexDirection: "row",
    alignItems: "center",
  },

  previewAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  previewTextos: {
    flex: 1,
  },

  previewNome: {
    fontSize: 15,
    fontWeight: "bold",
  },

  previewDescricao: {
    fontSize: 13,
    marginTop: 3,
  },

  previewPreco: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
  },

  botaoPreview: {
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },

  botaoPreviewTexto: {
    fontSize: 14,
    fontWeight: "bold",
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
});