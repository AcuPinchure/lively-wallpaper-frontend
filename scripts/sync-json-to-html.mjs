import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const htmlPath = resolve(root, "index.html");
const jsonDir = resolve(root, "docs/json_data");

const names = [
  "backgroundData",
  "locationData",
  "spriteData",
  "scheduleData",
  "sunTags",
  "weatherTags",
  "scheduleTags",
  "temperatureTags",
  "initStore",
];

const original = readFileSync(htmlPath, "utf8");
let html = original;
const changed = [];

for (const name of names) {
  const json = JSON.parse(readFileSync(resolve(jsonDir, `${name}.json`), "utf8"));
  const minified = JSON.stringify(json);

  const re = new RegExp(`(const\\s+${name}\\s*=\\s*\`)([\\s\\S]*?)(\`\\s*;)`, "m");
  if (!re.test(html)) {
    console.error(`[sync-json] ERROR: const ${name} not found in index.html`);
    process.exit(1);
  }

  const before = html;
  html = html.replace(re, (_, p1, p2, p3) => p1 + minified + p3);
  if (before !== html) changed.push(name);
}

if (html === original) {
  console.log("[sync-json] index.html already up to date");
} else {
  writeFileSync(htmlPath, html);
  console.log(`[sync-json] updated index.html (${changed.join(", ")})`);
}
