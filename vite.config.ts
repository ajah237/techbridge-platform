import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    VitePWA({
      selfDestroying: true,
      registerType: "autoUpdate",
      injectRegister: false,
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "logo.png"],
      devOptions: { enabled: false },
      manifest: {
        name: "TechBridge — Hackathons, Bootcamps & Innovation Programs",
        short_name: "TechBridge",
        description:
          "TechBridge empowers innovators through hackathons, bootcamps, internships, and digital skills training worldwide.",
        theme_color: "#3B5BFF",
        background_color: "#0B1220",
        display: "standalone",
        orientation: "portrait",
        scope: "/",
        start_url: "/?utm_source=pwa",
        lang: "en",
        categories: ["education", "productivity"],
        icons: [
          { src: "/pwa-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/pwa-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/pwa-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
          { name: "Browse Events", short_name: "Events", url: "/events" },
          { name: "Read Blog", short_name: "Blog", url: "/blog" },
          { name: "Dashboard", short_name: "Dashboard", url: "/dashboard" },
        ],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
