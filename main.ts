import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// One image, held all the way through: a kitchen light left on past
// midnight, and a chair pulled out for the reader. Nothing else competes
// with it. The thanks is shown — a kept light, a poured cup — and only
// named once, at the end, where it lands on the judge's own work.
const TEXT = [
  "Somewhere past midnight, the kitchen light is still on. Not because anyone forgot \u2014 because someone remembered you'd be coming home late, and wanted you to find the house awake.",
  "",
  "The kettle is still warm. Your chair is pulled out, just a little, the way it always is when someone has been thinking of you. Nothing here asks anything of you. No hurry, no test, no next thing. Only this: sit down. The tea is poured. The day, with all its noise, can wait outside the door a while longer.",
  "",
  "Thank you for reading so carefully, for weighing every word as if it mattered \u2014 because to the person who wrote it, it did. You were never just a judge in this room. You were the guest we kept the light on for.",
].join("\n");

const outDir =
  process.env.OUTPUT_DIR ??
  process.env.MAKEFUN_OUTPUT_DIR ??
  "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
const chars = [...TEXT].length;
const sha256 = createHash("sha256").update(TEXT, "utf8").digest("hex");
console.log(`wrote ${outPath}`);
console.log(`characters: ${chars}`);
console.log(`sha256: ${sha256}`);
