const fs = require('fs');
const path = require('path');

// The joke: the "seriously upgraded" part is just admitting yesterday's rice was always the star.
const TEXT = "SERIOUSLY UPGRADED FRIED RICE (serves 2). You need: 300 g day-old cooked rice (cold, grains separated), 2 eggs, 150 g chicken or shrimp, 3 cloves garlic minced, 1 small onion, 100 g frozen peas, 2 tbsp soy sauce, 1 tbsp oyster sauce, 1 tsp sesame oil, 0.5 tsp white pepper, 2 spring onions, 2 tbsp neutral oil. Steps: 1) Scramble eggs in 1 tbsp hot oil, set aside. 2) Sear protein 3 min, set aside. 3) Fry garlic + onion 1 min, add rice, spread flat, leave 1 min to crisp, then toss. 4) Add soy + oyster sauce around the pan edge (not on rice) so it sizzles, toss 2 min. 5) Return egg + protein, add peas, pepper, sesame oil, spring onion. Serve hot. Variations: A) Kimchi version: add 80 g chopped kimchi + 1 tsp gochujang. B) Pineapple version: add 80 g pineapple + 1 tsp curry powder. Tips: 1) Cold day-old rice is non-negotiable - fresh rice turns to porridge. 2) High heat, small batches: crowding steams instead of fries. 3) Sauce on the hot pan edge gives wok flavour without soggy grains.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), TEXT + '\n');
