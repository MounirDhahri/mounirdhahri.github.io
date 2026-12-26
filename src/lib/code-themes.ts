import { ExpressiveCodeTheme } from "astro-expressive-code";
import { createCssVariablesTheme } from "shiki";

// Fills Shiki's css-variables theme with real colours, which Expressive Code needs.
function codeTheme(type: "light" | "dark", colors: Record<string, string>) {
  const base = JSON.stringify(createCssVariablesTheme({ name: `site-${type}` }));
  const filled = base.replace(/var\(--shiki-([\w-]+)\)/g, (_, key) => colors[key] ?? colors.foreground);
  return new ExpressiveCodeTheme({ ...JSON.parse(filled), type });
}

export const codeThemes = [
  codeTheme("light", {
    foreground: "#09090b",
    background: "#fafafa",
    "token-comment": "#a19595",
    "token-keyword": "#f47067",
    "token-string": "#00a99a",
    "token-function": "#429996",
    "token-constant": "#2b70c5",
    "token-parameter": "#4e8fdf",
    "token-string-expression": "#ae42a0",
    "token-punctuation": "#8996a3",
    "token-link": "#8d85ff",
  }),
  codeTheme("dark", {
    foreground: "#fafafa",
    background: "#09090b",
    "token-comment": "#a19595",
    "token-keyword": "#f47067",
    "token-string": "#00a99a",
    "token-function": "#6eafad",
    "token-constant": "#b3cceb",
    "token-parameter": "#4e8fdf",
    "token-string-expression": "#bf7db6",
    "token-punctuation": "#8996a3",
    "token-link": "#8d85ff",
  }),
];
