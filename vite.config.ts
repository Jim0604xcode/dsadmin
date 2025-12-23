import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: 4173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
    sourcemap: mode === "development",
  },
  base: "/",
}));
