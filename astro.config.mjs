import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import releaseTokens from "./src/plugins/release-tokens.mjs";

export default defineConfig({
  site: "https://pyrite.wiki",
  integrations: [sitemap()],
  markdown: { remarkPlugins: [releaseTokens] },
  vite: {
    plugins: [tailwindcss()],
  },
});
