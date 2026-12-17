import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Midnight Pantry Rescue Recipe Cards: one structured recipe card,
// 600-950 characters (hard cap 1000), several lines, with ingredients,
// exact ratios, a step-by-step method and one pro tip.
const ENTRY = `Midnight Chili-Peanut Noodles (1 serving, 10 min, one pot)
Need: 85g instant ramen or spaghetti; sauce 2:2:1:1 — 2 tbsp peanut butter, 2 tbsp soy sauce, 1 tbsp rice vinegar or lime, 1 tbsp chili crisp (or flakes in oil); 2 tsp sugar; 1 small garlic clove, grated; peas, spring onion or an egg (optional).
1. Boil noodles in 500ml unsalted water (sauce is salty) to just shy of done: ramen 2 min, spaghetti 1 min under packet time. Peas in for the last 30 seconds.
2. Meanwhile whisk all sauce ingredients in your bowl with 3 tbsp hot noodle water until glossy, like thin honey.
3. Drain, saving a mug of water. Tip noodles into the bowl; toss 30 seconds, loosening 1 tbsp at a time until strands are coated.
4. Taste: vinegar for brightness, sugar if harsh, soy if flat, chili if timid. Top with spring onion or a fried egg.
Pro tip: sauce first, noodles second — hot noodles seize cold peanut butter into clumps; loosening first keeps it silky.`;

const chars = [...ENTRY].length;
if (chars < 600 || chars > 950) {
  throw new Error(`entry is ${chars} characters, must be 600-950`);
}
if (!ENTRY.includes("\n")) throw new Error("entry must span several lines");

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
if (!readFileSync(outPath).equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${outPath} (${chars} characters)`);
