import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's excuse, spoken in its own voice.
// Cap is 100 characters: this line is 63, so it always passes the gate.
const line = "I screamed for twenty minutes. You called it a lullaby. I quit.";
if (line.length < 1 || line.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly the line, no trailing newline, so the gate counts 63 characters.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
