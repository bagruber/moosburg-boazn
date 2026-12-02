import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  // Relative Pfade und Hash-Routing: Derselbe Build läuft unter
  // moosburg.eu/boazn/, auf GitHub Pages und später auf einer eigenen
  // Domain, ohne dass base oder eine SPA-Weiterleitung angepasst werden muss.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
