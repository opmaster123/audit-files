import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
    chunkSizeWarningLimit: 2600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor-react",
              priority: 20,
              test: /[\\/]node_modules[\\/](react|react-dom|react-router-dom|scheduler)[\\/]/,
            },
            {
              name: "vendor-ui",
              priority: 20,
              test: /[\\/]node_modules[\\/](lucide-react|@radix-ui)[\\/]/,
            },
            {
              name: "data-audit-map",
              priority: 15,
              test: /[\\/]src[\\/]data[\\/](internalAuditMapContent|internalAuditMasteryData|departmentOperationalCycles)/,
            },
            {
              name: "interview-data-risks",
              priority: 15,
              test: /[\\/]src[\\/]data[\\/]interviewTraining[\\/].*subSectorFamousRisks/,
            },
            {
              name: "interview-data-achievements",
              priority: 15,
              test: /[\\/]src[\\/]data[\\/]interviewTraining[\\/].*subSectorAchievements/,
            },
            {
              name: "interview-data-subsectors",
              priority: 15,
              test: /[\\/]src[\\/]data[\\/]interviewTraining[\\/].*subSectorsPart/,
            },
            {
              name: "interview-data-questions",
              priority: 15,
              test: /[\\/]src[\\/]data[\\/]interviewTraining[\\/].*(sectorInterviewPlaybook|sectorThemeQuestionsBuilder)/,
            },
            {
              name: "interview-data-core",
              priority: 10,
              test: /[\\/]src[\\/]data[\\/]interviewTraining[\\/]/,
            },
          ],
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
