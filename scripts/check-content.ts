/**
 * Release guard: fails if any [[placeholder]] or `pending:` marker remains in
 * the content files. Run automatically by `npm run build:release`.
 *
 *   npm run check:content
 */
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src", "data");
const problems: string[] = [];

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  const lines = fs.readFileSync(path.join(dir, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    if (line.trim().startsWith("//") || line.trim().startsWith("*")) return;
    const where = `src/data/${file}:${i + 1}`;
    for (const m of line.matchAll(/\[\[(.+?)\]\]/g)) problems.push(`${where}  placeholder  → ${m[1]}`);
    const pending = line.match(/^\s*pending:\s*"(.+)"/);
    if (pending) problems.push(`${where}  pending      → ${pending[1]}`);
  });
}

if (problems.length) {
  console.error(`\n✖ ${problems.length} item(s) still need client information or confirmation:\n`);
  for (const p of problems) console.error("  " + p);
  console.error("\nResolve these before a production release.\n");
  process.exit(1);
}
console.log("✓ No placeholders or pending items — content is release-ready.");
