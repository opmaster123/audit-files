import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/",
  server: {
    host: "::",
    port: process.env.PORT ? parseInt(process.env.PORT) : 8080,
    strictPort: false,
    allowedHosts: true,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
    hmr: {
      overlay: true,
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");
          if (normalized.includes("/node_modules/")) {
            if (
              normalized.includes("/react/") ||
              normalized.includes("/react-dom/") ||
              normalized.includes("/react-router-dom/") ||
              normalized.includes("/scheduler/")
            ) {
              return "vendor-react";
            }
            if (
              normalized.includes("/lucide-react/") ||
              normalized.includes("/@radix-ui/")
            ) {
              return "vendor-ui";
            }
          }
          if (
            normalized.includes("/src/data/internalAuditMapContent") ||
            normalized.includes("/src/data/internalAuditMasteryData") ||
            normalized.includes("/src/data/departmentOperationalCycles")
          ) {
            return "data-audit-map";
          }
          if (normalized.includes("/src/data/interviewTraining/")) {
            if (normalized.includes("subSectorFamousRisks")) {
              return "interview-data-risks";
            }
            if (normalized.includes("subSectorAchievements")) {
              return "interview-data-achievements";
            }
            if (normalized.includes("subSectorsPart")) {
              return "interview-data-subsectors";
            }
            if (
              normalized.includes("sectorInterviewPlaybook") ||
              normalized.includes("sectorThemeQuestionsBuilder")
            ) {
              return "interview-data-questions";
            }
            return "interview-data-core";
          }
        },
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@shared": path.resolve(__dirname, "../shared"),
    },
  },
}));
