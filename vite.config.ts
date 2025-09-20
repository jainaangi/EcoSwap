import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";
import { mochaPlugins } from "@getmocha/vite-plugins";

export default defineConfig({
  plugins: [
    ...mochaPlugins(process.env as Record<string, string>),
    react(),
    cloudflare(),
  ],
  server: {
    // allow all hosts in dev (useful in containers/VMs)
    allowedHosts: true,
  },
  build: {
    chunkSizeWarningLimit: 5000, // suppress warning for big bundles
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // easy imports like @/components
    },
  },
});
