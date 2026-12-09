import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Four centuries of hungover clubgoers and night-shift caffeine—slather on our SPF 5000 sunscreen, vampire, and finally taste a hydrated 7 a.m. marathon runner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
