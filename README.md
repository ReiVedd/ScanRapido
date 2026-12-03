# Leitor de QR Code (ScanRápido)

Aplicativo mobile desenvolvido em React Native no Expo Snack utilizando o recurso nativo de **câmera** (`expo-camera`) para leitura de QR Codes com registro de histórico na sessão.

## Link do Projeto no Expo Snack

- **Expo Snack:** [Acessar projeto no Snack](https://snack.expo.dev/@reived/14a1cd)

## Funcionalidades

- **Leitura de QR Code em tempo real:** captura códigos usando a câmera traseira do dispositivo com guia visual na tela.
- **Tratamento de permissão:** solicita autorização da câmera e exibe uma tela informativa com botão para conceder acesso ou abrir as configurações caso a permissão seja negada.
- **Controle de lanterna:** permite ligar e desligar o flash durante a leitura.
- **Abertura de links:** identifica automaticamente endereços `http://` e `https://` e oferece botão para abrir no navegador.
- **Histórico de leituras:** segunda tela que lista todos os códigos escaneados na sessão com o horário de cada leitura e opção para limpar a lista.

## Tecnologias Utilizadas

- React Native
- Expo Snack
- `expo-camera`

## Estrutura do Projeto

```text
.
├── App.js
├── package.json
└── screens
    ├── ScannerScreen.js
    └── HistoricoScreen.js
```

## Como Testar

1. Acesse o link do projeto no **Expo Snack**.
2. Selecione a aba **My Device** no Snack.
3. Abra o aplicativo **Expo Go** no celular e escaneie o QR Code exibido na tela para testar a câmera diretamente no dispositivo.

## Autor

**Diogenes Raimundo da Silva** — [@ReiVedd](https://github.com/ReiVedd)
