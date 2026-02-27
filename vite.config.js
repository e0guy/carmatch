import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api-fipe": {
        target: "https://parallelum.com.br",
        changeOrigin: true,
        secure: true,
        rewrite: (path) =>
          path.replace(/^\/api-fipe/, "/fipe/api/v2"),
      },
    },
  },
});