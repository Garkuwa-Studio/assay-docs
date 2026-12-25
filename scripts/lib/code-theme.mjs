// Code colours, from Figma's article page: keywords and attributes in blue,
// names and strings in the text colour, comments quieter. Built from the
// tokens, because the highlighter needs plain colour values.
import { themeToken } from "./tokens.mjs";

/** @param {"dark" | "light"} type */
export function codeTheme(type) {
  /** @param {string} name */
  const t = (name) => themeToken(type, name);
  return {
    name: `assay-${type}`,
    type,
    colors: { "editor.background": t("bg"), "editor.foreground": t("text-soft") },
    settings: [
      { settings: { foreground: t("text-soft") } },
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: t("text-subtle") },
      },
      {
        scope: [
          "keyword",
          "storage",
          "meta.attribute",
          "constant.language",
          "support.type.property-name",
          "entity.name.tag",
        ],
        settings: { foreground: t("accent-text") },
      },
      { scope: ["keyword.operator"], settings: { foreground: t("text-soft") } },
      {
        scope: [
          "entity.name.type",
          "support.type",
          "support.class",
          "entity.name.function",
          "string",
        ],
        settings: { foreground: t("text") },
      },
    ],
  };
}
