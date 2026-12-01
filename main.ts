import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Publisher pitch: the name, the 90-second window, and the cost of greed.
const pitch =
  "LOWTIDE: rob a drowned bank with friends in the 90 seconds it surfaces each tide — every second you linger, the sea takes its cut.";

const here = dirname(fileURLToPath(import.meta.url));

function writeEntry(): void {
  const line = pitch.trim();
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error("pitch must be one line of 1-140 characters");
  }
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line, "utf8");
  } catch {
    const fallbackDir = join(here, "output");
    mkdirSync(fallbackDir, { recursive: true });
    writeFileSync(join(fallbackDir, "entry.txt"), line, "utf8");
  }
}

writeEntry();
