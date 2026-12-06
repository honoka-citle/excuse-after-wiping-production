// The Excuse You Blurt Out After Wiping Production — maximum: 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const blurt = `Good news: I just freed up 40 GB on the production server, and the backups were taking up most of it.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), blurt, "utf8");
