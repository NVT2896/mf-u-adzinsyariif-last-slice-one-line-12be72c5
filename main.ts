import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";
const line =
  "Four friends swore they were stuffed at 10:40 PM, then crept back at 1:10 AM to gnaw cold crust bones beside me in the box.";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
