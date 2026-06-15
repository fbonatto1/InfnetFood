# InfnetFood - App de Delivery

InfnetFood é um aplicativo mobile de delivery de comidas desenvolvido em React Native com Expo, como projeto acadêmico do curso de Engenharia de Software do Instituto Infnet.

O aplicativo simula um fluxo completo de pedido, permitindo que o usuário faça login, visualize categorias de alimentos, acesse produtos, adicione itens ao carrinho, preencha os dados de entrega, finalize o pedido e acompanhe o status da entrega.

## Funcionalidades

* Tela de login com validação simples
* Listagem de categorias de alimentos
* Listagem de produtos por categoria
* Tela de detalhes dos produtos
* Carrinho de compras
* Checkout com validação de dados
* Integração com API ViaCEP para preenchimento automático do endereço
* Campo obrigatório de CEP, número e método de pagamento
* Simulação de notificações locais com Expo Notifications
* Tela de acompanhamento de pedidos
* Atualização automática do status do pedido
* Tema claro e escuro
* Tela de configurações
* Interface adaptada para dispositivos móveis

## Tecnologias utilizadas

* React Native
* Expo
* JavaScript
* React Navigation
* Expo Notifications
* Expo Asset
* Expo Vector Icons
* React Native Paper
* React Native WebView
* React Native Safe Area Context
* API ViaCEP
* Context API

## Integração com API externa

O projeto utiliza a API pública ViaCEP para buscar informações de endereço a partir do CEP informado pelo usuário na tela de checkout.

Ao digitar um CEP válido, o aplicativo consulta a API e preenche automaticamente o endereço com logradouro, bairro, cidade e UF.

Exemplo de CEP para teste:

```txt
20010-020
```

Caso o CEP seja inválido ou não seja encontrado, o aplicativo exibe uma mensagem de erro para o usuário.

## Notificações simuladas

O app utiliza Expo Notifications para simular notificações locais relacionadas ao status do pedido.

Após confirmar um pedido, o usuário recebe notificações como:

* Pedido confirmado
* Pedido em preparo
* Pedido saiu para entrega
* Pedido entregue

Além disso, a tela de pedidos atualiza o status automaticamente, permitindo acompanhar a evolução do pedido dentro do aplicativo.

**Observação:** as notificações locais devem ser testadas preferencialmente em um dispositivo físico com Expo Go, pois o comportamento pode variar no navegador.

## Como executar o projeto

### Pré-requisitos

Antes de começar, é necessário ter instalado:

* Node.js
* npm
* Expo Go no celular

### Passo a passo

Clone o repositório:

```bash
git clone https://github.com/fbonatto1/infnetfood.git
```

Acesse a pasta do projeto:

```bash
cd infnetfood
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npx expo start
```

Depois, escaneie o QR Code com o aplicativo Expo Go no celular.

## Compatibilidade com Expo Go

Durante os testes, foi identificado que versões mais recentes do Expo SDK podem apresentar incompatibilidade com o aplicativo Expo Go instalado em alguns dispositivos iOS.

Para garantir que o projeto rode corretamente no Expo Go, o projeto foi ajustado para utilizar o Expo SDK 54, com versões compatíveis do React Native e das bibliotecas relacionadas.

Caso o projeto apresente erro de incompatibilidade com o Expo Go, recomenda-se conferir se o arquivo `package.json` está utilizando versões compatíveis com o SDK 54.

Exemplo de dependências utilizadas:

```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.3",
    "@react-navigation/native": "*",
    "@react-navigation/native-stack": "*",
    "expo": "~54.0.0",
    "expo-asset": "~12.0.9",
    "expo-constants": "~18.0.8",
    "expo-notifications": "~0.32.12",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-native": "0.81.1",
    "react-native-paper": "4.9.2",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0",
    "react-native-webview": "13.15.0"
  }
}
```

Após ajustar o `package.json`, remova as dependências antigas:

```bash
rm -rf node_modules package-lock.json
```

No Windows, esses arquivos também podem ser apagados manualmente pela pasta do projeto.

Depois, instale novamente as dependências:

```bash
npm install
```

Em seguida, execute:

```bash
npx expo install --fix
```

Por fim, inicie o projeto limpando o cache:

```bash
npx expo start -c
```

Caso ainda exista problema de conexão entre o computador e o celular, execute com tunnel:

```bash
npx expo start --tunnel -c
```

## Usuário de teste

Para acessar o app, utilize:

```txt
E-mail: admin@admin.com
Senha: admin123
```

## Prints da aplicação

Os prints da aplicação estão disponíveis na pasta `screenshots`, localizada na raiz do projeto.

### Login

![Tela de Login](./screenshots/login.png)

### Home

![Tela Home](./screenshots/home.png)

### Produtos

![Tela Produtos](./screenshots/produtos.png)

### Detalhes do Produto

![Tela Detalhes do Produto](./screenshots/detalhes-produto.png)

### Carrinho

![Tela Carrinho](./screenshots/carrinho.png)

### Checkout

![Tela Checkout](./screenshots/checkout.png)

### Pedido Confirmado

![Pedido Confirmado](./screenshots/pedido-confirmado.png)

### Pedidos

![Tela Pedidos](./screenshots/pedidos.png)

### Dark Mode

![Dark Mode](./screenshots/darkmode.png)

## Estrutura do projeto

```txt
InfnetFood/
├── assets/
│   ├── categorias/
│   └── InfnetLogo.png
├── screenshots/
├── src/
│   ├── components/
│   │   ├── BackButton.js
│   │   └── ProductCard.js
│   ├── context/
│   │   └── ThemeContext.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── CartScreen.js
│   │   ├── CheckoutScreen.js
│   │   ├── DetalhesRestaurante.js
│   │   ├── HomeScreen.js
│   │   ├── LoginScreen.js
│   │   ├── MapScreen.js
│   │   ├── OrdersScreen.js
│   │   ├── ProductDetailScreen.js
│   │   ├── ProductsScreen.js
│   │   ├── ProfileScreen.js
│   │   └── SettingsScreen.js
│   └── services/
│       ├── cepService.js
│       └── notificacoes.js
├── App.js
├── package.json
└── README.md
```

## Principais telas

* Login: tela inicial para acesso ao aplicativo.
* Home: exibe as categorias de alimentos.
* Produtos: lista os produtos disponíveis em cada categoria.
* Detalhes do Produto: mostra informações detalhadas do item selecionado.
* Carrinho: exibe os produtos adicionados ao pedido.
* Checkout: permite preencher dados de entrega e pagamento.
* Pedido Confirmado: exibe a confirmação visual após a finalização do pedido.
* Pedidos: mostra os pedidos realizados e seus status.
* Configurações: permite alternar entre tema claro e escuro.

## Autor

Desenvolvido por Fábio Bonato como projeto acadêmico do curso de Engenharia de Software do Instituto Infnet.
