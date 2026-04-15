<h1 align="center">🎨 Delivra Agency — Interface de Usuário Tropical & Responsiva</h1>

<p align="center">
  O <strong>Delivra Agency Front-End</strong> é uma interface moderna e intuitiva construída para proporcionar a melhor experiência de compra em um sistema de delivery, com foco em design limpo e agilidade.
</p>

<p align="center">
  Este projeto foi desenvolvido por: <br>
  <strong>Eduarda Aleixo, Gabriel Pereira, Jean Pedro, Júlia Santos, Julio Aguiar, Laís Souza e Wadssa Wacemberg.</strong>
</p>

## 🎯 Objetivo

Desenvolver uma Single Page Application (SPA) que se conecte à API da Delivra Agency, permitindo que o usuário navegue por produtos, filtre opções saudáveis e gerencie seu carrinho de compras em tempo real com uma interface "Clean & Tropical".

## 🚀 Sobre o Projeto

O Front-end foi projetado para ser leve e visualmente atraente. Utilizando React com Vite para performance máxima, a aplicação gerencia estados complexos de produtos e interage diretamente com o back-end para persistir as escolhas do usuário no carrinho.

- 🌿 **Estética Tropical:** Paleta de cores baseada em tons de verde e laranja para transmitir frescor.
- 🛒 **Carrinho Dinâmico:** Gerenciamento de itens através da atualização de status no banco de dados.
- 📱 **Totalmente Responsivo:** Grid adaptável que garante usabilidade em desktops e dispositivos mobile.
- ⚡ **Filtros em Tempo Real:** Visualização instantânea de produtos saudáveis e promoções (Special Price).

## 🛠️ Tecnologias Utilizadas

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,ts,tailwind,vite,html,css" height="40px" />
</p>

- **React + TypeScript:** Desenvolvimento de componentes robustos e tipados.
- **Vite:** Ferramenta de build ultra-rápida para o desenvolvimento moderno.
- **Tailwind CSS:** Estilização utilitária para um layout responsivo e customizado.
- **Axios:** Cliente HTTP para comunicação assíncrona com a API.
- **Lucide/SVGs:** Ícones leves e escaláveis para uma melhor interface.

## ⚙️ Funcionalidades

- **Navegação Inteligente:** Alternância entre a Home e o Carrinho sem recarregamento de página.
- **Gestão de Perfil:** Visualização e cadastro rápido de usuários diretamente pela barra de navegação.
- **Filtro de Saúde:** Destaque visual (emoji 🥗 e bordas verdes) para itens classificados como saudáveis.
- **Manipulação de Preços:** Função para inverter a ordem dos produtos para visualização de preços especiais.

## 💡 Diferenciais Técnicos

- **Interatividade Direta:** O botão "Adicionar 🛒" realiza um `PUT` na API, alterando a disponibilidade do produto para simular a reserva no carrinho.
- **Fallback de Imagens:** Sistema de tratamento de erro que insere imagens padrão caso o link do produto ou do usuário esteja quebrado.
- **Tailwind Mapping:** Integração de temas personalizados no `tailwind.config.js` para manter a identidade visual da Delivra.
- **Clean Code:** Componentização focada em reutilização e facilidade de manutenção.

## 📂 Estrutura de Pastas

```text
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── delivra-logo.png
│   │   └── hero.png
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── tailwind.config.js
└── vite.config.ts
