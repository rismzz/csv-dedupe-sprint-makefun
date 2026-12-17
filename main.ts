import { mkdirSync, writeFileSync } from "node:fs";

const text = `import { readFileSync, readdirSync, writeFileSync } from "node:fs";

// One pass: header once, then each whole data line the first time it appears.
const id = readdirSync("/input").find((f) => f.endsWith(".in"))?.slice(0, -3) ?? "entry";
const rows = readFileSync("/input/" + id + ".in", "utf8").split("\n");
if (rows.at(-1) === "") rows.pop(); // ignore a single trailing empty line
const seen = new Set();
const kept = rows.length ? [rows[0]] : [];
for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  if (!seen.has(row)) { seen.add(row); kept.push(row); }
}
writeFileSync("/output/" + id + ".out", kept.length ? kept.join("\n") + "\n" : "");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
