import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Look, my magnetron quit in March, so now I'm just a very loud lazy Susan with mood lighting and a triumphant ding.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
