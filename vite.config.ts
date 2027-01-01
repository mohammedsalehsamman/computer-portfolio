import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { seo } from "./scripts/seo";

export default defineConfig(({ mode }) => {
  // The computer has an address of its own. VITE_SITE_URL overrides it, for a preview for example.
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL || "https://os.mohammedsamman.com";

  return {
    plugins: [react(), seo(siteUrl)],
    // Web Analytics exists only on Vercel; elsewhere its script would be a 404
    define: { __VERCEL__: JSON.stringify(!!process.env.VERCEL) },
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: { chunkSizeWarningLimit: 1400 },
  };
});
