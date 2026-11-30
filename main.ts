import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Revised final line: sharpened the defense — temperature contrast,
// texture, and the carbonara payoff, with the combo named up front.
const LINE =
  "Hot Indomie drowned in vanilla ice cream isn't a mistake — the salty broth melts into the cream, the noodles go slick and silky, and every spoonful tastes like the world's laziest carbonara.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log("Wrote entry.txt (" + LINE.length + " chars)");
