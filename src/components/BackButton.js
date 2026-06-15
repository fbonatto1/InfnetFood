import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function BackButton({
  color = "#FFFFFF",
  backgroundColor = "rgba(0, 0, 0, 0.25)",
}) {
  const navigation = useNavigation();

  function voltar() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("Home");
    }
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.backButton,
        { backgroundColor },
        pressed && styles.backButtonPressed,
      ]}
      onPress={voltar}
    >
      <Ionicons name="arrow-back" size={24} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    zIndex: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },

  backButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
});