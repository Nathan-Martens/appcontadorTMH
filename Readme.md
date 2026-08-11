# 📱 Contador de Cliques — React Native

Aplicativo desenvolvido em **React Native com Expo** como atividade prática da disciplina de **TMH**.

O projeto consiste em um contador de cliques simples, desenvolvido com o objetivo de praticar conceitos fundamentais do desenvolvimento de aplicações mobile utilizando React Native, principalmente **componentes, estados, eventos e estilização**.

## 🎯 Objetivo

O objetivo da atividade é desenvolver uma aplicação mobile simples utilizando React Native, colocando em prática o gerenciamento de estado através do Hook `useState` e a interação do usuário com componentes da interface.

O aplicativo permite que o usuário:

* ➕ Incremente o contador;
* ➖ Decremente o contador;
* 🔄 Zere o contador;
* 👀 Visualize a quantidade atual de cliques.

## 🛠️ Tecnologias utilizadas

* **React Native** — desenvolvimento da interface mobile;
* **Expo** — execução e gerenciamento do projeto;
* **React** — construção dos componentes e gerenciamento de estado;
* **JavaScript** — linguagem utilizada no desenvolvimento;
* **React Native Web** — suporte para execução na Web.

### Principais versões

| Tecnologia       | Versão   |
| ---------------- | -------- |
| React            | 19.2.3   |
| React Native     | 0.86.2   |
| Expo             | ~57.0.11 |
| React Native Web | ^0.21.2  |

## 📂 Estrutura do projeto

```text
appcontadorTMH/
├── assets/
│   ├── icon.png
│   ├── android-icon-foreground.png
│   ├── android-icon-background.png
│   ├── android-icon-monochrome.png
│   └── favicon.png
│
├── src/
│   └── componentes/
│       └── AulaHookSimples.js
│
├── App.js
├── app.json
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## 🧩 Funcionamento

O principal componente da aplicação é o `AulaHookSimples`, localizado em:

```text
src/componentes/AulaHookSimples.js
```

Nesse componente, o valor do contador é armazenado utilizando o Hook `useState`:

```javascript
const [contador, setContador] = useState(0);
```

A aplicação possui três ações principais:

### ➕ Incrementar

O botão `+` adiciona 1 ao valor atual do contador.

### ➖ Decrementar

O botão `-` remove 1 do contador, mas o aplicativo impede que o valor fique abaixo de zero.

### 🔄 Zerar

O botão `Zerar` redefine o contador para `0`.

## 🖥️ Interface

A aplicação apresenta uma interface simples e centralizada, contendo:

* Texto indicando a quantidade de cliques;
* Valor atual do contador;
* Botão para adicionar;
* Botão para remover;
* Botão para zerar;
* Identificação do projeto e do desenvolvedor.

O componente principal utiliza `StyleSheet` do React Native para definir cores, tamanhos, espaçamentos e demais características visuais.

## 🚀 Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

* **Node.js**
* **npm**
* **Expo**

Também é possível utilizar um dispositivo físico ou um emulador Android/iOS.

### 1. Clone o repositório

```bash
git clone https://github.com/Nathan-Martens/appcontadorTMH.git
```

### 2. Acesse a pasta

```bash
cd appcontadorTMH
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o projeto

```bash
npm start
```

Após iniciar o Expo, será possível executar a aplicação utilizando um dispositivo físico ou emulador.

## 📱 Executando no Android

Com um emulador Android configurado, utilize:

```bash
npm run android
```

## 🍎 Executando no iOS

Em um ambiente compatível com iOS:

```bash
npm run ios
```

## 🌐 Executando na Web

O projeto também possui suporte para execução no navegador:

```bash
npm run web
```

## 📚 Conceitos praticados

Durante o desenvolvimento da atividade foram praticados conceitos importantes do React Native:

* Componentização;
* Hooks do React;
* `useState`;
* Manipulação de eventos;
* `TouchableOpacity`;
* `StyleSheet`;
* Estruturação de projetos React Native;
* Gerenciamento de dependências com npm;
* Execução de aplicações utilizando Expo.

## 🎓 Atividade acadêmica

Este projeto foi desenvolvido como atividade prática da disciplina de **TMH**, tendo como finalidade exercitar os conceitos apresentados em aula relacionados ao desenvolvimento de aplicações utilizando **React Native**.

## 👨‍💻 Autor

**Nathan Martens**

Projeto desenvolvido em 2026.

## 📄 Licença

Este projeto está disponibilizado sob a licença **MIT**.

---

⭐ Projeto desenvolvido para fins acadêmicos e de aprendizado em desenvolvimento mobile com React Native.
