// tokens.css must be identical in assay-board and assay-docs. Compares this
// repo's copy with the sibling checkout; skips (and says so) if there is none.
import { existsSync, readFileSync } from "node:fs";

const FILE = "src/styles/tokens.css";
const { name } = JSON.parse(readFileSync("package.json", "utf8"));
const other = name === "assay-board" ? "assay-docs" : "assay-board";
const theirs = `../${other}/${FILE}`;
if (!existsSync(theirs)) {
  console.log(`tokens NOT compared: no ${other} checkout next to this one`);
} else if (readFileSync(FILE, "utf8") !== readFileSync(theirs, "utf8")) {
  console.error(`${FILE} differs from ${theirs}; copy the newer file over the older one`);
  process.exit(1);
} else {
  console.log(`tokens ok: identical to ${other}`);
}
