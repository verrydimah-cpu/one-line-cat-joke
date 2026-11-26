// One-Line Cat Joke entry for make.fun's "The One-Line Cat Joke That Lands".
// Writes the single-line joke to entry.txt inside the output directory.
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable, falling back to /output, exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a dog's blind admiration as the setup, the cat — who has seen
// the search history — as the turn. One line, no padding, nothing after
// the punchline.
const JOKE = "My dog thinks I'm a genius; my cat has seen my search history.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
