import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "OUT OF FRAME: Play a crime-scene photographer whose lens erases whatever you crop out—now frame the evidence to hide your own murder.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
