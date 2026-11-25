import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  server: {
    port: 5173,
    // Se a 5173 estiver ocupada, dá erro em vez de abrir em outra porta
    // (o CORS do backend só aceita a 5173).
    strictPort: true,
    // Proxy: o front chama /api e /task e o Vite repassa para o backend.
    proxy: {
      "/api": "http://localhost:8080",
      "/task": "http://localhost:8080",
    },
  },
});
