// astro.config.mjs
import { defineConfig } from "astro/config";
import path from "path";
import sitemap from "astro-sitemap";

export default defineConfig({
  output: "static",

  site: "https://eskuvoiszimfoniak.hu", // ← ide kell a site URL

  vite: {
    resolve: {
      alias: {
        "@": path.resolve("./src")
      }
    },
  },

  integrations: [
    sitemap({
      exclude: [
        '/hu/legal',
        '/en/legal',
      ],
    }),
  ],
});
