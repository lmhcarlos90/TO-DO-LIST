# TO-DO-LIST

A modern todo application built with **React 19 + TypeScript + Vite**, featuring a sleek dark theme with Neon Noir design.

## Features

- ✅ Add, toggle, and delete todo items
- 🔍 Filter by all / active / completed
- 💾 Automatic save to localStorage
- 🌙 Dark neon-themed UI
- 📱 Responsive design

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9 (or pnpm / yarn)

## Installation

```bash
# Clone the repository
git clone https://github.com/lmhcarlos90/TO-DO-LIST.git

# Navigate into the project directory
cd TO-DO-LIST

# Install dependencies
npm install
```

## Start Development Server

```bash
npm run dev
```

Open the URL shown in the terminal (default: http://localhost:5173).

## Build for Production

```bash
npm run build
```

The output will be generated in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── TodoInput.tsx    # Add new todo
│   ├── TodoFilter.tsx   # Filter buttons
│   ├── TodoList.tsx     # Todo list container
│   └── TodoItem.tsx     # Single todo item
├── hooks/
│   └── useTodos.ts      # State management & localStorage
├── types.ts             # TypeScript type definitions
├── App.tsx              # Root component
├── App.css              # Global styles
└── main.tsx             # Entry point
```

## Notes

- Data is stored in your browser's **localStorage**. Clearing browser data will delete your todos.
- This project uses **Vite** as the build tool — fast HMR in development and optimized production builds.
- Built with **React 19** and **TypeScript 6**.
