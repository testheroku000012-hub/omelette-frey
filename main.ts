import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `ONE PAN, ONE PERFECT OMELETTE

YOU NEED: 3 large eggs, 1 tbsp salted butter, 30g grated sharp cheddar, 2 tbsp milk, 1/4 tsp salt, pinch black pepper, 1 tbsp chopped chives.

1. Whisk eggs, milk, salt and pepper 30 sec, till pale & frothy.
2. Melt butter in a 20cm nonstick pan over medium-low heat, 1 min, until foamy, not brown.
3. Pour in eggs; stir slowly with a spatula 20 sec, then leave to set 30 sec.
4. When edges are set but the centre is still glossy, scatter cheddar and chives over one half.
5. Fold in half, cook 30 sec more, slide onto a warm plate; serve at once.

VARIATIONS
- Mushroom & herb: saute 50g sliced mushrooms in the butter 2 min first; add thyme.
- Smoky Spanish: whisk 30g diced chorizo and a pinch of smoked paprika into the eggs.

TIPS
1. Medium-low heat only: high heat browns and toughens the eggs.
2. Take it off the heat while the centre is still slightly wet; carryover heat finishes it.
3. Room-temp eggs whisk fluffier; cold ones cook unevenly.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log("chars:", [...recipe].length);
