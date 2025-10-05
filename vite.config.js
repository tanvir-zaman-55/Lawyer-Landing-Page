import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      // 👇 explicitly point to your config
      configFile: "./tailwind.config.js",
    }),
  ],
});
