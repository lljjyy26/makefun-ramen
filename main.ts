import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Warm the bowl, simmer silky chicken broth with soy, miso and sesame, boil fresh ramen 2 minutes, add chili crisp, top with six-minute egg, scallions, nori and chashu, and swirl black garlic oil last.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
