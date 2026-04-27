# Todo List App

> Projeto desenvolvido durante o módulo de Fundamentos de React do DevQuest.

Uma aplicação de lista de tarefas (to-do list) construída com React, TypeScript e Tailwind CSS, aplicando conceitos fundamentais do React como hooks personalizados, context API e manipulação de estado.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🚀 Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Remover tarefas
- ✅ Filtrar tarefas (Todas, Ativas, Concluídas)
- ✅ Limpar tarefas concluídas
- 🌙 Suporte a tema claro/escuro

## 🛠️ Tecnologias

- **React** — Biblioteca UI
- **TypeScript** — Tipagem estática
- **Vite** — Build tool
- **Tailwind CSS** — Estilização

## 📋 Pré-requisitos

- Node.js (v18+)
- npm ou yarn

## ⚡ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/todolist-app.git

# Acesse o diretório
cd todolist-app

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## 📁 Estrura do Projeto

```
src/
├── components/
│   ├── TodoContainer/   # Container principal
│   ├── TodoForm/        # Formulário de adição
│   ├── TodoHeader/      # Cabeçalho com título
│   └── TodoList/        # Lista de tarefas
├── contexts/
│   ├── ThemeContext.ts  # Contexto de tema
│   ├── ThemeProvider.tsx # Provider do tema
│   └── theme.ts         # Configurações de tema
├── hooks/
│   └── useTodo.ts       # Hook personalizado
├── styles/
│   └── globals.css      # Estilos globais
├── App.tsx              # Componente principal
└── main.tsx            # Ponto de entrada
```

## 🎯 Conceitos Aplicados

- **Hooks Personalizados** — `useTodo` para lógica de tarefas
- **Context API** — Gerenciamento de tema claro/escuro
- **TypeScript** — Tipagem de interfaces e props
- **Form Handling** — Manipulação de formulários com FormData

---

Desenvolvido com 💜 durante o módulo de React do DevQuest