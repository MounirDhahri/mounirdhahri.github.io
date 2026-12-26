import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import mermaid from "astro-mermaid";
import { remarkCallouts } from "./src/lib/callouts";

// https://astro.build/config
export default defineConfig({
  site: "https://mounirdhahri.github.io",
  redirects: { "/crossposts": "/blog" },
  integrations: [mermaid({ theme: "neutral", autoTheme: true, enableLog: false }), sitemap(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkCallouts],
    shikiConfig: {
      theme: "css-variables",
    },
  },
});
