import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function configurarNotificacoes() {
  const { status } = await Notifications.requestPermissionsAsync();

  if (status !== "granted") {
    return false;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("pedidos", {
      name: "Status dos pedidos",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
    });
  }

  return true;
}

export async function notificarPedidoConfirmado() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Pedido confirmado ✅",
      body: "Seu pedido foi recebido pelo InfnetFood.",
      sound: "default",
    },
    trigger: {
      seconds: 1,
      channelId: "pedidos",
    },
  });
}

export async function simularStatusPedido() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Pedido em preparo 👨‍🍳",
      body: "O restaurante já começou a preparar seu pedido.",
      sound: "default",
    },
    trigger: {
      seconds: 10,
      channelId: "pedidos",
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Pedido saiu para entrega 🛵",
      body: "Seu pedido está a caminho.",
      sound: "default",
    },
    trigger: {
      seconds: 20,
      channelId: "pedidos",
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Pedido entregue ✅",
      body: "Seu pedido foi entregue. Bom apetite!",
      sound: "default",
    },
    trigger: {
      seconds: 25,
      channelId: "pedidos",
    },
  });
}