import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import rehypeExternalLinks from "rehype-external-links";
import { remarkCallouts } from "./src/lib/callouts";

const site = "https://mounirdhahri.github.io";

// https://astro.build/config
export default defineConfig({
  site,
  redirects: { "/crossposts": "/blog" },
  integrations: [sitemap(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkCallouts],
    rehypePlugins: [
      [
        rehypeExternalLinks,
        {
          target: "_blank",
          rel: ["noopener"],
          test: (link) => !String(link.properties.href).startsWith(site),
        },
      ],
    ],
    shikiConfig: {
      theme: "css-variables",
    },
  },
});
