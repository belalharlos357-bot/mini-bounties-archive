import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Unburied Sun";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
