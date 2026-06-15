import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

const BASE_URL = "https://free-food-menus-api-two.vercel.app";

const CATEGORIA_ENDPOINT = {
  "Café & Doces": "/desserts",
  "Bar & Petiscos": "/best-foods",
  "Frutos do Mar": "/best-foods",
  Fusion: "/best-foods",
  Hamburguer: "/burgers",
  Pizza: "/pizzas",
  Japonês: "/best-foods",
  Churrasco: "/steaks",
  Vegetariano: "/breads",
  Padaria: "/breads",
};

const MenuItemCard = ({ item }) => {
  const { colors, darkMode } = useTheme();

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgErro, setImgErro] = useState(false);

  const accentColor = darkMode ? "#FEC614" : "#F36F01";

  return (
    <View
      style={[
        styles.menuCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.menuImgBox}>
        {!imgLoaded && !imgErro && (
          <View
            style={[
              styles.imgSkeleton,
              {
                backgroundColor: colors.input,
              },
            ]}
          >
            <ActivityIndicator size="small" color={accentColor} />
          </View>
        )}

        {imgErro && (
          <View
            style={[
              styles.imgPlaceholder,
              {
                backgroundColor: colors.input,
              },
            ]}
          >
            <Ionicons
              name="fast-food-outline"
              size={32}
              color={colors.subtext}
            />
            <Text style={[styles.imgPlaceholderText, { color: colors.subtext }]}>
              Sem foto
            </Text>
          </View>
        )}

        {!imgErro && (
          <Image
            source={{ uri: item.img }}
            style={[styles.menuImg, !imgLoaded && { opacity: 0 }]}
            resizeMode="cover"
            onLoadEnd={() => setImgLoaded(true)}
            onError={() => {
              setImgErro(true);
              setImgLoaded(true);
            }}
          />
        )}
      </View>

      <View style={styles.menuInfo}>
        <Text style={[styles.menuNome, { color: colors.text }]} numberOfLines={1}>
          {item.name}
        </Text>

        <Text
          style={[styles.menuDsc, { color: colors.subtext }]}
          numberOfLines={2}
        >
          {item.dsc}
        </Text>

        <View style={styles.menuRodape}>
          <Text style={[styles.menuPreco, { color: accentColor }]}>
            R$ {Number(item.price).toFixed(2)}
          </Text>

          <View
            style={[
              styles.menuRating,
              {
                backgroundColor: darkMode ? colors.input : "#FFF3E0",
                borderColor: darkMode ? colors.border : "#FFE0B2",
              },
            ]}
          >
            <Ionicons name="star" size={12} color={accentColor} />
            <Text style={[styles.menuRatingText, { color: accentColor }]}>
              {item.rate}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default function DetalhesRestaurante({ route }) {
  const { colors, darkMode } = useTheme();

  const { restaurante } = route.params;

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);

  const accentColor = darkMode ? "#FEC614" : "#F36F01";

  const buscarMenu = useCallback(async () => {
    try {
      setLoading(true);
      setErro(false);

      const endpoint = CATEGORIA_ENDPOINT[restaurante.category] || "/best-foods";

      const response = await fetch(`${BASE_URL}${endpoint}`);
      const data = await response.json();

      const shuffled = data.sort(() => 0.5 - Math.random());
      setMenuItems(shuffled.slice(0, 6));
    } catch (e) {
      console.log("Erro ao buscar menu:", e);
      setErro(true);
    } finally {
      setLoading(false);
    }
  }, [restaurante.category]);

  useEffect(() => {
    buscarMenu();
  }, [buscarMenu]);

  function abrirNoMaps() {
    const { lat, lng, name } = restaurante;
    const label = encodeURIComponent(name);

    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_name=${label}`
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <BackButton color="#A40106" backgroundColor="#FFFFFF" />

          <View style={styles.headerIcon}>
            <Ionicons name="restaurant-outline" size={28} color="#FFFFFF" />
          </View>

          <Text style={styles.headerTitle}>{restaurante.name}</Text>
          <Text style={styles.headerSub}>{restaurante.category}</Text>
        </View>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.ratingRow}>
            <View
              style={[
                styles.ratingBadge,
                {
                  backgroundColor: darkMode ? colors.input : "#FFF3E0",
                  borderColor: darkMode ? colors.border : "#FFE0B2",
                },
              ]}
            >
              <Ionicons name="star" size={14} color={accentColor} />
              <Text style={[styles.ratingText, { color: accentColor }]}>
                {restaurante.rating}
              </Text>
            </View>

            <Text style={[styles.ratingLabel, { color: colors.subtext }]}>
              Avaliação dos clientes
            </Text>
          </View>

          <View
            style={[
              styles.divider,
              {
                backgroundColor: colors.border,
              },
            ]}
          />

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIconBox,
                {
                  backgroundColor: darkMode ? colors.input : "#FFF7ED",
                  borderColor: darkMode ? colors.border : "#FFE0B2",
                },
              ]}
            >
              <Ionicons name="location-outline" size={20} color={accentColor} />
            </View>

            <View style={styles.infoTextos}>
              <Text style={[styles.infoLabel, { color: colors.subtext }]}>
                Endereço
              </Text>

              <Text style={[styles.infoValor, { color: colors.text }]}>
                {restaurante.address}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIconBox,
                {
                  backgroundColor: darkMode ? colors.input : "#FFF7ED",
                  borderColor: darkMode ? colors.border : "#FFE0B2",
                },
              ]}
            >
              <Ionicons name="call-outline" size={20} color={accentColor} />
            </View>

            <View style={styles.infoTextos}>
              <Text style={[styles.infoLabel, { color: colors.subtext }]}>
                Telefone
              </Text>

              <Text style={[styles.infoValor, { color: colors.text }]}>
                {restaurante.phone}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIconBox,
                {
                  backgroundColor: darkMode ? colors.input : "#FFF7ED",
                  borderColor: darkMode ? colors.border : "#FFE0B2",
                },
              ]}
            >
              <Ionicons name="fast-food-outline" size={20} color={accentColor} />
            </View>

            <View style={styles.infoTextos}>
              <Text style={[styles.infoLabel, { color: colors.subtext }]}>
                Destaques
              </Text>

              <Text style={[styles.infoValor, { color: colors.text }]}>
                {restaurante.menu}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.mapsButton} onPress={abrirNoMaps}>
            <Ionicons name="navigate-outline" size={18} color="#FFFFFF" />
            <Text style={styles.mapsButtonText}>Como chegar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.secao}>
          <Text style={[styles.secaoTitulo, { color: colors.text }]}>
            🍽️ Cardápio
          </Text>

          <Text style={[styles.secaoSub, { color: colors.subtext }]}>
            Itens disponíveis hoje
          </Text>

          {loading && (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={accentColor} />
              <Text style={[styles.loadingText, { color: colors.subtext }]}>
                Carregando cardápio...
              </Text>
            </View>
          )}

          {erro && !loading && (
            <View style={styles.erroBox}>
              <Ionicons name="wifi-outline" size={32} color={colors.subtext} />

              <Text style={[styles.erroText, { color: colors.subtext }]}>
                Não foi possível carregar o cardápio
              </Text>

              <TouchableOpacity
                style={[
                  styles.tentarNovamente,
                  {
                    backgroundColor: darkMode ? colors.input : "#FFF7ED",
                    borderColor: accentColor,
                  },
                ]}
                onPress={buscarMenu}
              >
                <Text
                  style={[
                    styles.tentarNovamenteText,
                    {
                      color: accentColor,
                    },
                  ]}
                >
                  Tentar novamente
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {!loading && !erro && (
            <FlatList
              data={menuItems}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => <MenuItemCard item={item} />}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
              contentContainerStyle={{ paddingBottom: 8 }}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    paddingTop: 18,
    paddingBottom: 22,
    paddingHorizontal: 20,
    backgroundColor: "#A40106",
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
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

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 12,
  },

  headerSub: {
    color: "#FFE8E8",
    fontSize: 14,
    marginTop: 4,
  },

  infoCard: {
    margin: 16,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    elevation: 3,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },

  ratingText: {
    fontWeight: "bold",
    fontSize: 15,
  },

  ratingLabel: {
    fontSize: 13,
  },

  divider: {
    height: 1,
    marginBottom: 16,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 14,
  },

  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  infoTextos: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  infoValor: {
    fontSize: 14,
    marginTop: 2,
    lineHeight: 20,
  },

  mapsButton: {
    backgroundColor: "#A40106",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 14,
    marginTop: 6,
  },

  mapsButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  secao: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  secaoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
  },

  secaoSub: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 16,
  },

  menuCard: {
    borderRadius: 16,
    flexDirection: "row",
    overflow: "hidden",
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  menuImgBox: {
    width: 100,
    height: 100,
    position: "relative",
  },

  menuImg: {
    width: 100,
    height: 100,
  },

  imgSkeleton: {
    position: "absolute",
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },

  imgPlaceholder: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  imgPlaceholderText: {
    fontSize: 10,
    fontWeight: "600",
  },

  menuInfo: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },

  menuNome: {
    fontSize: 15,
    fontWeight: "bold",
  },

  menuDsc: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },

  menuRodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },

  menuPreco: {
    fontSize: 15,
    fontWeight: "bold",
  },

  menuRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
  },

  menuRatingText: {
    fontSize: 12,
    fontWeight: "600",
  },

  loadingBox: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 12,
  },

  loadingText: {
    fontSize: 14,
  },

  erroBox: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 10,
  },

  erroText: {
    fontSize: 14,
  },

  tentarNovamente: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 4,
    borderWidth: 1.5,
  },

  tentarNovamenteText: {
    fontWeight: "600",
  },
});