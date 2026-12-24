import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one funny line about a New Year's resolution already broken,
// and how it was broken. Limit: 160 characters.
const entry =
  "My New Year's resolution was to stop snoozing my alarm, which I broke on January 1st by snoozing it nine times and calling it interval training.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 160) throw new Error(`entry too long: ${text.length} > 160`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/resolution/i.test(text)) throw new Error("entry must name the resolution");
  if (!/broke/i.test(text)) throw new Error("entry must say how it was broken");
  if (!/January/i.test(text)) throw new Error("entry must pin the failure to January");
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(JSON.stringify({ entry, characters: entry.length, limit: 160, ok: true }));
