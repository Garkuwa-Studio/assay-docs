// Reads light-theme values out of src/styles/tokens.css, for output that can't
// use CSS variables (diagram SVGs, the PDF footer).
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../../src/styles/tokens.css", import.meta.url), "utf8");

/** @param {string} name */
export function lightToken(name) {
  const start = css.indexOf('\n[data-theme="light"] {');
  const block = css.slice(start, css.indexOf("}", start));
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(block)?.[1];
  if (start < 0 || !value) throw new Error(`tokens.css: no light --${name}`);
  return value;
}
