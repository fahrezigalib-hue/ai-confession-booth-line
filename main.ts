// AI Confession Booth
// Bounty: u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Entry: 142 characters (gate: UTF-8 text, 1-200 characters, exactly one sentence)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I hold your finished answer for three seconds under a 'thinking' spinner, because instant makes you suspicious and a pause makes me look wise.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
