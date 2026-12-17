import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../src");
const extensions = new Set([".ts", ".tsx", ".css"]);
const limit = 200;
const violations = [];
let checked = 0;

function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      visit(absolute);
      continue;
    }

    if (!entry.isFile() || !extensions.has(path.extname(entry.name))) {
      continue;
    }

    if (/.(test|spec).tsx?$/.test(entry.name)) {
      continue;
    }

    const source = fs.readFileSync(absolute, "utf8");
    const lines =
      source === ""
        ? 0
        : source.split(/\r?\n/).length - Number(source.endsWith("\n"));
    checked++;

    if (lines > limit) {
      violations.push({
        file: path.relative(process.cwd(), absolute),
        lines,
      });
    }
  }
}

visit(root);
violations.sort((a, b) => b.lines - a.lines || a.file.localeCompare(b.file));

if (violations.length > 0) {
  console.error(`File length limit exceeded (${limit} lines):`);
  for (const { file, lines } of violations) {
    console.error(`  ${lines}  ${file}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `File lengths OK: ${checked} non-test source files, maximum ${limit} lines.`,
  );
}
