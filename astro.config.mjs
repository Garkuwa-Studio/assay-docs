// @ts-check
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import { codeTheme } from "./scripts/lib/code-theme.mjs";

// SITE_URL overrides the production origin (canonical and share URLs), e.g.
// for a preview deploy. Defaults to the live domain so a build without the
// variable never ships localhost URLs.
const site = process.env.SITE_URL || "https://docs.assay.wtf";

// Browsers keep favicons for a long time. The version changes with the file, so
// a new icon shows up straight away.
const iconVersion = createHash("sha256")
  .update(readFileSync("public/favicon.svg"))
  .digest("hex")
  .slice(0, 8);

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Assay docs",
      description:
        "Open proof of reserves and circuit breakers for real-world assets and stablecoins on Stellar. By Garkuwa Labs.",
      logo: {
        dark: "./src/assets/lockup-on-black.svg",
        light: "./src/assets/lockup-on-light.svg",
        alt: "",
        replacesTitle: true,
      },
      favicon: `/favicon.svg?v=${iconVersion}`,
      editLink: { baseUrl: "https://github.com/Garkuwa-Studio/assay-docs/edit/main/" },
      customCss: [
        "@fontsource-variable/fraunces/opsz.css",
        "@fontsource-variable/inter-tight/wght.css",
        "@fontsource-variable/jetbrains-mono/wght.css",
        "./src/styles/tokens.css",
        "./src/styles/assay.css",
      ],
      head: [
        { tag: "meta", attrs: { property: "og:image", content: `${site}/og.png` } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        { tag: "meta", attrs: { name: "twitter:site", content: "@assaydotwtf" } },
      ],
      components: {
        Footer: "./src/components/Footer.astro",
        Head: "./src/components/Head.astro",
        Header: "./src/components/Header.astro",
        Hero: "./src/components/Hero.astro",
        MarkdownContent: "./src/components/MarkdownContent.astro",
        MobileMenuFooter: "./src/components/MobileMenuFooter.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Pagination: "./src/components/Pagination.astro",
        TableOfContents: "./src/components/TableOfContents.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
        TwoColumnContent: "./src/components/TwoColumnContent.astro",
      },
      expressiveCode: {
        themes: [codeTheme("dark"), codeTheme("light")],
        useStarlightUiThemeColors: false,
      },
      credits: false,
      lastUpdated: false,
      // Files in public/ aren't pages; scripts/check-dist.mjs checks they exist.
      plugins: [starlightLinksValidator({ exclude: ["/assay-architecture.pdf", "/diagrams/**"] })],
      sidebar: [
        {
          label: "Understand",
          items: [
            "understand/what-is-assay",
            "understand/why-it-matters",
            "understand/how-it-works",
            "understand/reading-the-board",
            "understand/reserve-reports",
            "understand/circuit-breaker",
            "understand/compare",
            "understand/limits",
            "understand/faq",
            "understand/glossary",
          ],
        },
        {
          label: "Build",
          items: [
            "build/quickstart",
            "build/testnet-setup",
            "build/registry-demo",
            "build/circuit-breaker-demo",
            "build/issuers",
            "build/protocols",
            "build/verify-a-report",
          ],
        },
        {
          label: "Reference",
          items: [
            "build/status-rules",
            "build/evidence-checks",
            "reference/contracts",
            "reference/registry",
            "reference/guard",
            "reference/demo-pool",
            "reference/sdk",
            "reference/scripts",
            "reference/report-format",
            "reference/board-data",
          ],
        },
        {
          label: "Project",
          items: [
            "project/architecture",
            "project/flow-map",
            "project/roadmap",
            "project/adoption",
            "project/safeguards",
            "project/testnet",
            "project/video",
            "project/corrections",
            "project/security",
            "project/contributing",
            "project/changelog",
          ],
        },
        {
          label: "Evidence",
          collapsed: true,
          items: [
            "evidence/census",
            "evidence/stack-status",
            "evidence/d0-recommendation",
            "evidence/prior-art",
            "evidence/testnet-log",
            "evidence/demo-run",
            "evidence/audit",
            "evidence/remediation-log",
          ],
        },
      ],
    }),
  ],
});
