import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Brown-Butter Miso & Smoked Bacon Fried Rice
Rice: 2c (300g) cold day-old jasmine. Protein: 120g diced smoked bacon. Egg: 2 beaten.
Veg: 3/4c corn, 1/2c diced snap peas. Aromatics: 3 minced garlic cloves, 1 tbsp grated ginger, 3 scallions (split whites/greens).
Sauce: 1 tbsp white miso, 1 tbsp soy sauce, 1 tsp rice vinegar, 1/2 tsp sesame oil, 1 tbsp butter.
Steps: 1) Render bacon on medium 4 min till crisp; remove, keep 1.5 tbsp fat. 2) High heat: blister corn & peas 90s; stir garlic, ginger, whites 30s. 3) Push aside; soft-scramble eggs 45s. 4) Add rice; press flat 60s untouched to sear, toss 2 min. 5) Melt butter 20s till nutty; pour miso-soy glaze down hot pan rim to caramelize; fold bacon & greens 30s.
Variations: 1) Swap bacon for 150g shrimp + 1/2c squeezed kimchi. 2) Swap for seared shiitakes, 150g crisp tofu + 1 tsp chili crisp.
Tips: 1) Air-dry cold rice on a tray 30 min. 2) Sear flat 60s on ripping heat for wok-hei smoke. 3) Glaze pan rim so steam flashes off, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
