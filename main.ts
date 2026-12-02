// programmer-horoscope-line — make.fun entry
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// Writes one programmer's horoscope line to entry.txt under
// MAKEFUN_OUTPUT_DIR (default /output) and exits immediately.
// Nothing is served, nothing is awaited: the line is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Capricorn: Saturn enters your backlog this week — the stars say the ticket you keep deferring will be assigned to you, by you, in the retro.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars): ${LINE}`);
