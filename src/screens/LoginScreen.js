import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function LoginScreen({ entrar }) {
  const { colors, darkMode } = useTheme();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erroLogin, setErroLogin] = useState("");
  const [tentouEntrar, setTentouEntrar] = useState(false);
  const [carregandoLogin, setCarregandoLogin] = useState(false);
  const [nomeUsuario, setNomeUsuario] = useState("");

  const usuariosMockados = [
    {
      nome: "Administrador",
      email: "admin@admin.com",
      senha: "admin123",
    },
    {
      nome: "Fábio Bonato",
      email: "fabio@gmail.com",
      senha: "123456",
    },
  ];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const emailValido = emailRegex.test(email.trim());
  const senhaValida = senha.trim().length >= 6;

  const mostrarErroEmail = tentouEntrar && !emailValido;
  const mostrarErroSenha = tentouEntrar && !senhaValida;

  function mostrarLoginSucesso(usuarioEncontrado) {
    Keyboard.dismiss();

    setNomeUsuario(usuarioEncontrado.nome);
    setCarregandoLogin(true);

    setTimeout(() => {
      entrar(usuarioEncontrado);
    }, 1800);
  }

  function fazerLogin() {
    setErroLogin("");
    setTentouEntrar(true);

    if (!email.trim() || !senha.trim()) {
      setErroLogin("Preencha o e-mail e a senha.");
      return;
    }

    if (!emailValido) {
      setErroLogin("Digite um e-mail válido.");
      return;
    }

    if (!senhaValida) {
      setErroLogin("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    const usuarioEncontrado = usuariosMockados.find(
      (usuario) => usuario.email === email && usuario.senha === senha
    );

    if (!usuarioEncontrado) {
      setErroLogin("E-mail ou senha inválidos.");
      return;
    }

    mostrarLoginSucesso(usuarioEncontrado);
  }

  return (
    <KeyboardAvoidingView
      style={[
        styles.pagina,
        {
          backgroundColor: colors.background,
        },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View
        style={[
          styles.cartao,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.topoLaranja}>
          <View style={styles.bolhaGrande} />
          <View style={styles.bolhaMedia} />
          <View style={styles.bolhaPequena} />
        </View>

        <View
          style={[
            styles.logoArea,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Image
            source={require("../../assets/InfnetLogo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text
          style={[
            styles.titulo,
            {
              color: darkMode ? "#FEC614" : "#CA0002",
            },
          ]}
        >
          InfnetFood
        </Text>

        <Text style={[styles.subtitulo, { color: colors.text }]}>
          Food Delivery
        </Text>

        <Text style={[styles.descricao, { color: colors.subtext }]}>
          Peça suas comidas favoritas de forma rápida e prática.
        </Text>

        <View style={styles.campoArea}>
          <TextInput
            style={[
              styles.campo,
              {
                backgroundColor: colors.input,
                color: colors.text,
                borderColor: colors.border,
              },
              email.trim() !== "" && emailValido && styles.inputValido,
              mostrarErroEmail && styles.inputErro,
            ]}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Seu e-mail"
            placeholderTextColor={colors.subtext}
            returnKeyType="next"
            underlineColorAndroid="transparent"
            selectionColor="#CA0002"
            editable={!carregandoLogin}
          />
        </View>

        <View style={styles.campoArea}>
          <TextInput
            style={[
              styles.campo,
              {
                backgroundColor: colors.input,
                color: colors.text,
                borderColor: colors.border,
              },
              senha.trim() !== "" && senhaValida && styles.inputValido,
              mostrarErroSenha && styles.inputErro,
            ]}
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            placeholder="Senha"
            placeholderTextColor={colors.subtext}
            underlineColorAndroid="transparent"
            selectionColor="#CA0002"
            returnKeyType="done"
            onSubmitEditing={fazerLogin}
            editable={!carregandoLogin}
          />
        </View>

        {erroLogin ? <Text style={styles.erro}>{erroLogin}</Text> : null}

        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
            carregandoLogin && styles.botaoDesativado,
          ]}
          onPress={fazerLogin}
          disabled={carregandoLogin}
        >
          <Text style={styles.textoBotao}>
            {carregandoLogin ? "Entrando..." : "Login"}
          </Text>
        </Pressable>

        <Text style={[styles.observacao, { color: colors.subtext }]}>
          Para demonstração, use admin@admin.com e senha admin123.
        </Text>
      </View>

      {carregandoLogin && (
        <View style={styles.loadingOverlay}>
          <View
            style={[
              styles.loadingCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Image
              source={require("../../assets/InfnetLogo.png")}
              style={styles.loadingLogo}
              resizeMode="contain"
            />

            <ActivityIndicator
              size="large"
              color={darkMode ? "#de0028" : "#CA0002"}
            />

            <Text style={[styles.loadingTitulo, { color: colors.text }]}>
              Bem-vindo, {nomeUsuario}!
            </Text>

            <Text style={[styles.loadingTexto, { color: colors.subtext }]}>
              Preparando o InfnetFood para você...
            </Text>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pagina: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  cartao: {
    width: "100%",
    maxWidth: 390,
    minHeight: 690,
    alignSelf: "center",
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    elevation: Platform.OS === "android" ? 8 : 0,
    shadowColor: "#000000",
    shadowOpacity: Platform.OS === "ios" ? 0.2 : 0,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },

  topoLaranja: {
    height: 210,
    backgroundColor: "#CA0002",
    position: "relative",
    overflow: "hidden",
  },

  bolhaGrande: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(253, 166, 4, 1.00)",
    top: -45,
    right: -35,
  },

  bolhaMedia: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(253, 166, 4, 1.00)",
    top: 55,
    left: 18,
  },

  bolhaPequena: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(253, 166, 4, 1.00)",
    top: 92,
    right: 105,
  },

  logoArea: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignSelf: "center",
    marginTop: -65,
    paddingRight: 7,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    elevation: Platform.OS === "android" ? 6 : 0,
    shadowColor: "#000000",
    shadowOpacity: Platform.OS === "ios" ? 0.15 : 0,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  logo: {
    width: 112,
    height: 112,
  },

  titulo: {
    marginTop: 12,
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitulo: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    textAlign: "center",
    textTransform: "uppercase",
  },

  descricao: {
    width: "75%",
    alignSelf: "center",
    marginTop: 18,
    marginBottom: 24,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },

  campoArea: {
    width: "82%",
    alignSelf: "center",
    marginBottom: 14,
  },

  campo: {
    height: 50,
    paddingHorizontal: 18,
    borderRadius: 25,
    borderWidth: 1.5,
    outlineStyle: "none",
    fontSize: 15,
  },

  inputValido: {
    borderColor: "#16A34A",
  },

  inputErro: {
    borderColor: "#DC2626",
  },

  erro: {
    width: "82%",
    alignSelf: "center",
    color: "#DC2626",
    marginBottom: 10,
    fontWeight: "bold",
    textAlign: "center",
  },

  botao: {
    width: "82%",
    height: 52,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    borderRadius: 26,
    backgroundColor: "#CA0002",
  },

  botaoDesativado: {
    opacity: 0.7,
  },

  botaoPressionado: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  observacao: {
    width: "80%",
    alignSelf: "center",
    marginTop: 22,
    fontSize: 12,
    lineHeight: 17,
    textAlign: "center",
  },

  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  loadingCard: {
    width: "100%",
    maxWidth: 320,
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    elevation: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  loadingLogo: {
    width: 95,
    height: 95,
    marginBottom: 18,
  },

  loadingTitulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 18,
  },

  loadingTexto: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
});