import { mkdirSync, writeFileSync } from "node:fs";

// Sunday: the exchanges are shut and the only sound left is crickets.
const entry = "🦗";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
