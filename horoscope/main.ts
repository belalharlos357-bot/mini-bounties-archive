import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Libra: Friday evening brings unexpected intimacy with three strangers gathered around a warm glow, watching your emergency rollback fail in prod.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
