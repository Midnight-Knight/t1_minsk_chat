import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteSingleFile(), // добавляем сюда
  ],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
    preprocessorOptions: {
      scss: {
        additionalData: "",
      },
    },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    "process.env": {},
  },
  build: {
    lib: {
      entry: "src/registerChatClient/index.tsx",
      name: "ChatClient",
      fileName: "chat-client",
      formats: ["iife"], // можно оставить iife или umd
    },
    cssCodeSplit: false, // не выносить CSS
    rollupOptions: {
      external: [], // если хочешь, чтобы react/react-dom встраивались внутрь
      output: {
        inlineDynamicImports: true, // объединить все чанки
        entryFileNames: "chat-client.js", // итоговый файл
      },
    },
    target: "esnext",
  },
})
