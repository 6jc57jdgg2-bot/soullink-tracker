// Setzt VERSION in sw.js auf eine Prüfsumme aller App-Dateien.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
const here = name => new URL(name, import.meta.url);
const sw = readFileSync(here("sw.js"), "utf8");
const names = [...sw.match(/const FILES = \[([^\]]*)\]/)[1].matchAll(/"([^"]+)"/g)].map(m => m[1]).filter(n => n !== "./");
const hash = createHash("sha256").update(sw.replace(/const VERSION = "[^"]*"/, ""));
for (const name of names) hash.update(name).update(readFileSync(here(name)));
const version = hash.digest("hex").slice(0, 12);
writeFileSync(here("sw.js"), sw.replace(/const VERSION = "[^"]*"/, `const VERSION = "${version}"`));
console.log(version);
