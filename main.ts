// One-line Yelp review, written by the noodles themselves — third packet
// this week, boiled at 2 a.m. instead of letting anyone sleep.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Third packet this week, boiled at 2 a.m. in yesterday's unwashed mug while you skip sleep for a 9 a.m. deadline — I'm not dinner, I'm the only thing you've finished all week.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
