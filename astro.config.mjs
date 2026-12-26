import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import rehypeExternalLinks from "rehype-external-links";
import mermaid from "astro-mermaid";
import icon from "astro-icon";
import { remarkCallouts } from "./src/lib/callouts";
import { codeThemes } from "./src/lib/code-themes";

const site = "https://mounirdhahri.github.io";

// https://astro.build/config
export default defineConfig({
  site,
  redirects: { "/crossposts": "/blog" },
  integrations: [
    mermaid({ theme: "neutral", autoTheme: true, enableLog: false }),
    sitemap(),
    expressiveCode({
      themes: codeThemes,
      themeCssSelector: (theme) => (theme.type === "dark" ? ".dark" : ":root:not(.dark)"),
      useDarkModeMediaQuery: false,
      styleOverrides: {
        borderRadius: "0.375rem",
        borderColor: "color-mix(in srgb, currentColor 18%, transparent)",
        codeFontFamily: "var(--font-mono)",
        codeFontSize: "0.875rem",
        uiFontFamily: "var(--font-mono)",
        frames: { shadowColor: "transparent" },
      },
    }),
    mdx(),
    icon(),
  ],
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
  },
});
