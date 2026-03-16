# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


📌 MiniBlog - React + Firebase

Este projeto consiste em uma aplicação de MiniBlog desenvolvida utilizando React no frontend e Firebase como backend. A aplicação permite que usuários criem contas, façam login e gerenciem publicações dentro de um sistema simples de blog.

O principal objetivo do projeto é praticar e demonstrar o uso de Hooks no React, além de explorar conceitos importantes como autenticação, gerenciamento de estado global, rotas protegidas e integração com banco de dados em tempo real.

🚀 Funcionalidades

Cadastro de usuários

Autenticação de login

Criação de posts

Edição de posts

Exclusão de posts

Busca e filtragem de posts

Rotas protegidas para usuários autenticados

Gerenciamento de estado global

🛠 Tecnologias Utilizadas

React – biblioteca para construção da interface.

Firebase – utilizado para autenticação e banco de dados.

React Router – gerenciamento de rotas da aplicação.

Context API – controle de estado global.

JavaScript – linguagem principal do projeto.

CSS – estilização da interface.

📚 Conceitos Aplicados
🔐 Autenticação de Usuários

A autenticação é realizada utilizando o Firebase Authentication, permitindo que usuários se registrem e façam login na plataforma. Após a autenticação, o sistema mantém o usuário logado utilizando controle de estado global.

🧭 Rotas Protegidas

A aplicação utiliza o React Router para navegação entre páginas. Algumas rotas são protegidas, ou seja, apenas usuários autenticados podem acessá-las, como:

Criar post

Editar post

Dashboard do usuário

Caso o usuário não esteja autenticado, ele é redirecionado para a página de login.

⚙️ Uso de Hooks

Um dos focos principais do projeto é o uso de Hooks customizados para organizar e reutilizar lógica dentro da aplicação.

Os hooks são utilizados para operações como:

📥 Resgatar dados (Fetch)

Recuperação de posts armazenados no banco de dados do Firebase.

➕ Inserção de dados

Permite que usuários criem novas publicações.

✏️ Atualização de dados (Update)

Usuários podem editar seus próprios posts.

❌ Deleção de dados

Permite excluir posts do banco de dados.

🔎 Query e busca

Utilização de consultas no banco de dados para buscar posts por palavras-chave ou filtros.

🌐 Context API

A Context API é utilizada para gerenciar informações globais da aplicação, principalmente:

Estado do usuário autenticado

Controle de login/logout

Compartilhamento de dados entre componentes

Isso evita o problema de prop drilling, tornando a arquitetura do projeto mais organizada.

📂 Estrutura Geral do Projeto

A aplicação é organizada em diferentes camadas para facilitar manutenção e escalabilidade:

Pages – páginas principais da aplicação

Components – componentes reutilizáveis

Hooks – hooks customizados para lógica de dados

Context – gerenciamento de estado global

Services – integração com o Firebase

🎯 Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de:

Praticar React avançado

Trabalhar com hooks customizados

Integrar aplicações com Firebase

Implementar autenticação de usuários

Criar rotas protegidas

Aplicar boas práticas de organização de código

✅ Esse projeto simula um sistema simples de blog, onde usuários podem compartilhar conteúdos e gerenciar suas próprias publicações.