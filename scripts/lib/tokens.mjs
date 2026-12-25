// Reads theme values out of src/styles/tokens.css, for output that can't use
// CSS variables (diagram SVGs, the PDF footer, code highlighting).
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../../src/styles/tokens.css", import.meta.url), "utf8");

/** @param {"dark" | "light"} theme @param {string} name */
export function themeToken(theme, name) {
  const start = css.indexOf(`[data-theme="${theme}"] {`);
  const block = css.slice(start, css.indexOf("\n}", start));
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(block)?.[1];
  if (start < 0 || !value) throw new Error(`tokens.css: no ${theme} --${name}`);
  return value;
}

/** @param {string} name */
export const lightToken = (name) => themeToken("light", name);
