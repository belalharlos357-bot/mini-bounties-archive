import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: adulthood runs fine until 4 p.m. Sunday, then buzzes with dread over Monday's inbox and frozen chicken; no return label.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
