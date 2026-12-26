import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import { remarkCallouts } from "./src/lib/callouts";
import { codeThemes } from "./src/lib/code-themes";

// https://astro.build/config
export default defineConfig({
  site: "https://mounirdhahri.github.io",
  redirects: { "/crossposts": "/blog" },
  integrations: [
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
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkCallouts],
  },
});
