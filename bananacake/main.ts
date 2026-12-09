import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Five-Pound Classic Banana Cake
Ingredients: 1 lb (454g) each all-purpose flour, softened unsalted butter, granulated sugar, room-temp eggs (~9 large), mashed black-spotted bananas; plus 2 tsp baking powder, 1 tsp baking soda, 1 tsp salt.
Steps: 1) Heat oven to 325F (165C); grease & line two 9x5" loaf pans. 2) Cream butter & sugar 4 min until pale and fluffy. 3) Beat eggs in 2 at a time, then fold bananas. 4) Whisk dry ingredients; fold just until flour vanishes. 5) Bake 65-75 min until deeply golden, fragrant, and a skewer shows moist crumbs; cool 20 min for a tender, velvety crumb.
Variations: 1) Fold 1c toasted pecans + brush warm loaves with 2 tbsp dark-rum glaze. 2) Swirl 2 tbsp espresso powder + 1c dark chocolate chunks in.
Tips: 1) Moist crumb: pull at moist crumbs on skewer, never dry. 2) Even rise: room-temp eggs stop curdling so air traps evenly. 3) Bold banana: use black-speckled fruit whose starch turned to sweet aroma.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
