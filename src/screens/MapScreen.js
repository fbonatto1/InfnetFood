import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";

import BackButton from "../components/BackButton";
import { useTheme } from "../context/ThemeContext";

const RESTAURANTS = [
  {
    id: 1,
    name: "Confeitaria Colombo",
    address: "R. Gonçalves Dias, 32 - Centro",
    category: "Café & Doces",
    rating: 4.8,
    phone: "(21) 2505-1500",
    menu: "Café colonial, bolos, salgados finos",
    lat: -22.9068,
    lng: -43.1729,
  },
  {
    id: 2,
    name: "Bar Luiz",
    address: "R. da Carioca, 39 - Centro",
    category: "Bar & Petiscos",
    rating: 4.6,
    phone: "(21) 2262-6900",
    menu: "Joelho de porco, chopp gelado, bolinho de bacalhau",
    lat: -22.9085,
    lng: -43.1765,
  },
  {
    id: 3,
    name: "Restaurante Albamar",
    address: "Praça Marechal Âncora, 186 - Centro",
    category: "Frutos do Mar",
    rating: 4.5,
    phone: "(21) 2240-8378",
    menu: "Moqueca, camarão, peixe grelhado",
    lat: -22.9025,
    lng: -43.1712,
  },
  {
    id: 4,
    name: "Cais do Oriente",
    address: "R. Visconde de Itaboraí, 8 - Centro",
    category: "Fusion",
    rating: 4.4,
    phone: "(21) 2203-0178",
    menu: "Culinária oriental e brasileira",
    lat: -22.901,
    lng: -43.174,
  },
  {
    id: 5,
    name: "Lapa Burger",
    address: "Av. Mem de Sá, 23 - Lapa",
    category: "Hamburguer",
    rating: 4.3,
    phone: "(21) 99999-1111",
    menu: "Smash burger, batata frita, milk-shake",
    lat: -22.912,
    lng: -43.181,
  },
  {
    id: 6,
    name: "Pizzaria Centro RJ",
    address: "R. Uruguaiana, 10 - Centro",
    category: "Pizza",
    rating: 4.2,
    phone: "(21) 99999-2222",
    menu: "Pizzas tradicionais e especiais",
    lat: -22.9055,
    lng: -43.179,
  },
  {
    id: 7,
    name: "Sushi Carioca",
    address: "R. Assembléia, 77 - Centro",
    category: "Japonês",
    rating: 4.7,
    phone: "(21) 99999-3333",
    menu: "Combinados, temaki, uramaki",
    lat: -22.904,
    lng: -43.1755,
  },
  {
    id: 8,
    name: "Churrascaria Gaúcha",
    address: "Av. Rio Branco, 45 - Centro",
    category: "Churrasco",
    rating: 4.5,
    phone: "(21) 99999-4444",
    menu: "Rodízio completo, picanha, costela",
    lat: -22.903,
    lng: -43.178,
  },
  {
    id: 9,
    name: "Veggie Centro",
    address: "R. da Quitanda, 55 - Centro",
    category: "Vegetariano",
    rating: 4.4,
    phone: "(21) 99999-5555",
    menu: "Pratos veganos e vegetarianos do dia",
    lat: -22.9075,
    lng: -43.1745,
  },
  {
    id: 10,
    name: "Padaria Flor de Lis",
    address: "R. Primeiro de Março, 68 - Centro",
    category: "Padaria",
    rating: 4.3,
    phone: "(21) 99999-6666",
    menu: "Pães artesanais, croissants, café",
    lat: -22.9015,
    lng: -43.176,
  },
];

const getGoogleMapsHTML = (restaurants) => {
const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

  const markers = restaurants
    .map(
      (r) => `
        var marker${r.id} = new google.maps.Marker({
          position: { lat: ${r.lat}, lng: ${r.lng} },
          map: map,
          title: '${r.name}',
          icon: {
            url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
          }
        });

        var info${r.id} = new google.maps.InfoWindow({
          content: '<div style="font-family:sans-serif;max-width:210px;padding:6px"><b style="color:#190A07">${r.name}</b><br><span style="color:#F36F01;font-size:12px;font-weight:bold">${r.category}</span><br>⭐ ${r.rating}<br><small style="color:#666">${r.address}</small></div>'
        });

        marker${r.id}.addListener('click', function() {
          info${r.id}.open(map, marker${r.id});
          window.ReactNativeWebView.postMessage(JSON.stringify({ id: ${r.id} }));
        });
      `
    )
    .join("\n");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #ffffff; }
        #map { width: 100vw; height: 100vh; }
      </style>
    </head>
    <body>
      <div id="map"></div>

      <script>
        function initMap() {
          var map = new google.maps.Map(document.getElementById('map'), {
            center: { lat: -22.9068, lng: -43.1740 },
            zoom: 15,
            mapTypeControl: false,
            fullscreenControl: false,
            streetViewControl: false,
            styles: [
              { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] }
            ]
          });

          ${markers}
        }
      </script>

      <script
        src="https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap"
        async defer>
      </script>
    </body>
    </html>
  `;
};

const openInGoogleMaps = (restaurant) => {
  const { lat, lng, name } = restaurant;
  const label = encodeURIComponent(name);

  Linking.openURL(
    `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_name=${label}`
  );
};

export default function MapScreen({ navigation }) {
  const { colors, darkMode } = useTheme();

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const accentColor = darkMode ? "#FEC614" : "#F36F01";

  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      const restaurant = RESTAURANTS.find((r) => r.id === data.id);

      if (restaurant) {
        setSelectedRestaurant(restaurant);
        setModalVisible(true);
      }
    } catch (e) {
      console.log("Erro ao ler restaurante do mapa:", e);
    }
  };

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
          <Ionicons name="map-outline" size={28} color="#FFFFFF" />
        </View>

        <Text style={styles.headerTitle}>Mapa de Restaurantes</Text>
        <Text style={styles.headerSub}>Centro do Rio de Janeiro</Text>
      </View>

      <WebView
        style={styles.map}
        originWhitelist={["*"]}
        source={{ html: getGoogleMapsHTML(RESTAURANTS) }}
        onMessage={handleMessage}
        javaScriptEnabled
        domStorageEnabled
      />

      <View
        style={[
          styles.listContainer,
          {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.listTitle, { color: colors.subtext }]}>
          📍 {RESTAURANTS.length} restaurantes encontrados
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {RESTAURANTS.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={[
                styles.chip,
                {
                  backgroundColor: colors.input,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => {
                setSelectedRestaurant(restaurant);
                setModalVisible(true);
              }}
            >
              <Text style={[styles.chipText, { color: colors.text }]}>
                {restaurant.name}
              </Text>

              <Text style={[styles.chipRating, { color: colors.subtext }]}>
                ⭐ {restaurant.rating}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.card,
              },
            ]}
          >
            {selectedRestaurant && (
              <View style={styles.modalBody}>
                <View style={styles.modalHeader}>
                  <View
                    style={[
                      styles.modalCategoryBadge,
                      {
                        backgroundColor: darkMode ? colors.input : "#FFF7ED",
                        borderColor: accentColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.modalCategoryText,
                        {
                          color: accentColor,
                        },
                      ]}
                    >
                      {selectedRestaurant.category}
                    </Text>
                  </View>

                  <Text style={[styles.modalRating, { color: colors.text }]}>
                    ⭐ {selectedRestaurant.rating}
                  </Text>
                </View>

                <Text style={[styles.modalName, { color: colors.text }]}>
                  {selectedRestaurant.name}
                </Text>

                <Text style={[styles.modalAddress, { color: colors.subtext }]}>
                  📍 {selectedRestaurant.address}
                </Text>

                <Text style={[styles.modalPhone, { color: colors.subtext }]}>
                  📞 {selectedRestaurant.phone}
                </Text>

                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor: colors.border,
                    },
                  ]}
                />

                <Text style={[styles.modalMenuTitle, { color: colors.text }]}>
                  🍽️ Destaques do cardápio
                </Text>

                <Text style={[styles.modalMenu, { color: colors.subtext }]}>
                  {selectedRestaurant.menu}
                </Text>

                <View style={styles.botoesRow}>
                  <TouchableOpacity
                    style={[
                      styles.mapsButton,
                      {
                        backgroundColor: darkMode ? colors.input : "#FFF7ED",
                        borderColor: accentColor,
                      },
                    ]}
                    onPress={() => openInGoogleMaps(selectedRestaurant)}
                  >
                    <Ionicons
                      name="navigate-outline"
                      size={16}
                      color={accentColor}
                    />

                    <Text
                      style={[
                        styles.mapsButtonText,
                        {
                          color: accentColor,
                        },
                      ]}
                    >
                      Google Maps
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => {
                      setModalVisible(false);
                      navigation.navigate("DetalhesRestaurante", {
                        restaurante: selectedRestaurant,
                      });
                    }}
                  >
                    <Ionicons
                      name="restaurant-outline"
                      size={16}
                      color="#FFFFFF"
                    />

                    <Text style={styles.detailsButtonText}>Ver cardápio</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.closeButton,
                {
                  backgroundColor: colors.input,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={[styles.closeButtonText, { color: colors.text }]}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 12,
  },

  headerSub: {
    color: "#FFE8E8",
    fontSize: 14,
    marginTop: 4,
  },

  map: {
    flex: 1,
  },

  listContainer: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderTopWidth: 1,
  },

  listTitle: {
    fontSize: 12,
    marginBottom: 8,
  },

  chip: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    alignItems: "center",
    borderWidth: 1,
  },

  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },

  chipRating: {
    fontSize: 11,
    marginTop: 2,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },

  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },

  modalBody: {
    padding: 22,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    gap: 12,
  },

  modalCategoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1.5,
  },

  modalCategoryText: {
    fontWeight: "700",
    fontSize: 13,
  },

  modalRating: {
    fontSize: 15,
    fontWeight: "700",
  },

  modalName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  modalAddress: {
    fontSize: 14,
    marginBottom: 4,
  },

  modalPhone: {
    fontSize: 14,
  },

  divider: {
    height: 1,
    marginVertical: 14,
  },

  modalMenuTitle: {
    fontWeight: "700",
    marginBottom: 6,
  },

  modalMenu: {
    fontStyle: "italic",
    lineHeight: 20,
  },

  botoesRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
  },

  mapsButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
  },

  mapsButtonText: {
    fontWeight: "bold",
    fontSize: 14,
  },

  detailsButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#A40106",
  },

  detailsButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  closeButton: {
    margin: 16,
    marginTop: 0,
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
  },

  closeButtonText: {
    fontWeight: "600",
    fontSize: 15,
  },
});