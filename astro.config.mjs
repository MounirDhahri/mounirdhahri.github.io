import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { remarkCallouts } from "./src/lib/callouts";

// https://astro.build/config
export default defineConfig({
  site: "https://mounirdhahri.github.io",
  redirects: { "/crossposts": "/blog" },
  integrations: [sitemap(), mdx(), icon()],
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
