/** Links shared by the header, the small-screen menu and the footer. */
export const BOARD = "https://assay.wtf/board/";
export const CORE = "https://github.com/Garkuwa-Studio/assay";

/** Header links. `section` is the side menu group that marks one as current. */
export const sections = [
  { section: "Understand", href: "/understand/what-is-assay/" },
  { section: "Build", href: "/build/quickstart/" },
  { section: "Reference", href: "/reference/contracts/" },
];

export const footerLinks = [
  { href: "https://assay.wtf/", label: "Board" },
  { href: CORE, label: "Core repo" },
  { href: "https://github.com/Garkuwa-Studio/assay-docs", label: "Docs repo" },
  { href: "https://github.com/Garkuwa-Studio", label: "GitHub organisation" },
  { href: "https://x.com/assaydotwtf", label: "X", me: true },
  { href: "https://www.linkedin.com/company/assaydotwtf/", label: "LinkedIn", me: true },
];

type Entry = App.Locals["starlightRoute"]["sidebar"][number];

/** The side menu group the page is in, e.g. "Build". */
export function currentSection(sidebar: Entry[]): string | undefined {
  const holds = (e: Entry): boolean =>
    e.type === "link" ? e.isCurrent : e.entries.some((x) => holds(x));
  return sidebar.find((e) => e.type === "group" && holds(e))?.label;
}

/** The docs home has its own header, hero and search box. */
export const isHome = (id: string) => id === "" || id === "index";
