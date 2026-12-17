import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./", // relative paths: works under any repo name on GitHub Pages
  server: {
    port: 5174,
    host: true,
  },
});
