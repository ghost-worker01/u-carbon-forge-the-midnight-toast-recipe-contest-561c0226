// Midnight Fire-Honey Toast — make.fun
// Program (harness program/v1): writes one toast recipe to /output/entry.txt.
// The text is the whole entry: one slice of bread, exactly four ordinary
// pantry ingredients, and quick steps a first-time cook can follow.
// (Comment-only edit: no behaviour or output change.)

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Midnight Fire-Honey Toast";

const BREAD =
  "One thick slice of sourdough, toasted golden and crisp.";

const INGREDIENTS =
  "Four pantry ingredients: 1 tbsp peanut butter, 1 tsp honey, a pinch of chilli flakes, a pinch of flaky sea salt.";

const STEPS = [
  "1. Toast the bread golden and hot.",
  "2. Spread on the peanut butter; it melts into the hot crumb.",
  "3. Drizzle the honey in slow ribbons.",
  "4. Scatter over the chilli and salt.",
].join("\n");

const FINISH =
  "Sweet, salty, warm heat: silky peanut butter, honey pooling in the cracks, salt turning it almost caramel, chilli waking you up. Two minutes, one knife, no cooking. Eat it warm.";

const RECIPE = [TITLE, BREAD, INGREDIENTS, STEPS, FINISH].join("\n\n");

// Gate mirror: the sealed scorer needs UTF-8 text of 1-600 chars, not
// only whitespace. Fail loudly here rather than shipping an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 600 || RECIPE.trim().length === 0) {
  throw new Error(`entry length ${RECIPE.length} chars is outside 1-600`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${RECIPE.length} chars)`);
