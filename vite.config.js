// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // Please make sure that '@tanstack/router-plugin' is passed before '@vitejs/plugin-react'
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    react(),
    // ...,
  ],
  server: {
    proxy: {
      "/api": {
        target:
          "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
