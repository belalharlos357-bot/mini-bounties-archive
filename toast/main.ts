import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Skillet Soy-Caramel Hot-Honey Toast
Bread: 1 thick slice country white or sourdough.
Pantry (4 items): 1.5 tbsp salted butter, 1 tbsp honey, 1/2 tsp soy sauce, 1/4 tsp red pepper flakes.
Steps: 1) Melt butter in a small skillet over medium heat 90s until foaming and nutty amber. 2) Pull off heat 10s; swirl in honey and soy sauce until glossy and bubbling. 3) Press bread face-down in the caramel on medium-low 45s till edges lace into a crisp burnt-sugar crust; flip and toast 60s till golden. 4) Plate crisp-side up and scatter red pepper flakes for sweet-salty crunch and warm heat.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
