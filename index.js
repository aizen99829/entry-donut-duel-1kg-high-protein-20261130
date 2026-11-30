#!/usr/bin/env node
// Donut Duel: The 1 kg High-Protein Recipe
// A complete, beginner-friendly donut recipe for exactly 1 kg of
// high-protein (bread) flour. Dependency-free: Node standard library only.
// Usage: node index.js   -> prints the full recipe to stdout, exits 0.
// Any server behaviour lives behind an explicit flag and is never default.
"use strict";

const RECIPE = {
  title: "Donut Duel: The 1 kg High-Protein Recipe",
  yield: "About 24 medium donuts (about 65 g dough each), plus 24 donut holes",
  totalTime: "About 3 hours (including 2 proofing rests); active work about 45 minutes",
};

// Exact ingredients, weighed in grams / millilitres. No cups, no guessing:
// a kitchen scale is the single most important tool for this recipe.
const INGREDIENTS = [
  { item: "High-protein (bread) flour", amount: "1000 g", note: "about 13-14% protein; this is the base of the recipe" },
  { item: "Instant dry yeast", amount: "11 g", note: "one standard 11 g sachet; or 30 g fresh yeast" },
  { item: "Granulated sugar", amount: "120 g", note: "for the dough; extra sugar for coating is listed under toppings" },
  { item: "Large eggs", amount: "2 (about 100 g)", note: "room temperature, lightly beaten" },
  { item: "Whole milk", amount: "450 ml", note: "lukewarm, 35-38 C; warm, never hot" },
  { item: "Unsalted butter", amount: "80 g", note: "softened at room temperature, cut into small cubes" },
  { item: "Fine salt", amount: "12 g", note: "about 2 teaspoons; never mix directly onto the yeast" },
  { item: "Vanilla extract", amount: "2 teaspoons (10 ml)", note: "optional, but lifts the flavour a lot" },
  { item: "Neutral oil, for frying", amount: "about 1.5 litres", note: "sunflower or canola; enough for 5 cm depth in the pot" },
];

// Method: kneading, proofing and frying, with times and temperatures.
const STEPS = [
  {
    title: "Step 1 — Activate the yeast (5 minutes)",
    body: [
      "Warm the milk to 35-38 C (lukewarm on the inside of your wrist; hotter than 43 C kills the yeast).",
      "Stir in 1 tablespoon of the sugar and all 11 g of instant dry yeast.",
      "Rest 5 minutes. It should smell yeasty and show small bubbles. If nothing happens, the yeast is dead — start again with a fresh sachet.",
    ],
  },
  {
    title: "Step 2 — Mix the dough (5 minutes)",
    body: [
      "In a large bowl, combine the 1000 g flour, the remaining sugar and the 12 g salt. Keep the salt on the opposite side of the bowl from where the yeast will go.",
      "Make a well in the centre. Pour in the yeast-milk mixture, the 2 beaten eggs and the vanilla.",
      "Stir with a wooden spoon until no dry flour remains and a shaggy dough forms.",
    ],
  },
  {
    title: "Step 3 — Knead (10-12 minutes)",
    body: [
      "Turn the dough onto a clean, lightly floured surface. Knead by pushing, folding and turning for 10-12 minutes.",
      "After 8 minutes, work in the 80 g softened butter, a few cubes at a time. The dough will look messy and slippery at first — keep kneading; it comes together.",
      "Stop when the dough is smooth, elastic and slightly tacky. Windowpane test: stretch a small piece thin — it should form a translucent sheet without tearing.",
    ],
  },
  {
    title: "Step 4 — First proof (60-90 minutes)",
    body: [
      "Shape the dough into a ball and place it seam-side down in a lightly oiled bowl. Cover with cling film or a damp cloth.",
      "Proof in a warm, draught-free spot at 26-28 C for 60-90 minutes, until doubled in size. Poke test: press a floured finger 1 cm in — the dent should spring back slowly, not instantly.",
    ],
  },

  {
    title: "Step 5 — Shape (10 minutes)",
    body: [
      "Gently press the dough down to knock out the large air bubbles. Do not punch it hard.",
      "Roll out on a lightly floured surface to 1.5 cm thick.",
      "Cut with a 8-9 cm round cutter and a 2.5-3 cm hole cutter (a piping tip works). Re-roll the scraps once only. Save the holes — they fry into donut holes.",
      "Place the rings on baking-paper squares, well spaced. You should get about 24 rings.",
    ],
  },
  {
    title: "Step 6 — Second proof (30-45 minutes)",
    body: [
      "Cover the shaped donuts loosely with cling film and proof at 26-28 C for 30-45 minutes, until puffy and about 1.5x their size.",
      "They should feel light and airy, like a soft pillow. If they wobble when you shake the tray, they are ready.",
    ],
  },
  {
    title: "Step 7 — Fry (about 2 minutes per batch)",
    body: [
      "Heat the oil in a deep, heavy pot to 170-175 C. Use a thermometer — this temperature is the whole secret (see tips).",
      "Slide 3-4 donuts in at a time, paper and all, then peel the paper off with tongs. Do not crowd the pot.",
      "Fry 60-90 seconds per side, until deep golden brown. Turn once, gently.",
      "Lift out with a slotted spoon onto a wire rack over paper towels. Drain 1 minute before glazing.",
      "Let the oil return to 170-175 C between batches. The donut holes take about 60 seconds total.",
    ],
  },
];

// Two topping / glaze variations — pick one, or split the batch in half.
const TOPPINGS = [
  {
    title: "Variation A — Classic Vanilla Sugar Glaze (glossy, sets in 10 minutes)",
    ingredients: [
      "200 g icing (powdered) sugar, sifted",
      "3-4 tablespoons (45-60 ml) whole milk",
      "1 teaspoon vanilla extract",
      "A pinch of salt",
    ],
    method: [
      "Whisk the icing sugar, 3 tablespoons of milk, vanilla and salt until smooth and pourable; add the last tablespoon of milk only if it is too thick.",
      "Dip the top of each warm (not hot) donut into the glaze, let the excess drip off for 5 seconds, then set on the rack.",
      "The glaze sets in about 10 minutes. Add sprinkles immediately after dipping if you like.",
    ],
  },
  {
    title: "Variation B — Chocolate Glaze with Cinnamon Sugar (rich, with a crunchy coat)",
    ingredients: [
      "150 g dark chocolate (about 60% cocoa), chopped",
      "60 ml double (heavy) cream",
      "15 g unsalted butter",
      "For the cinnamon sugar: 100 g granulated sugar + 2 teaspoons ground cinnamon",
    ],
    method: [
      "Heat the cream until just steaming, pour over the chocolate and butter, rest 2 minutes, then stir until glossy.",
      "Dip the top of each warm donut into the chocolate glaze and set on the rack for 15 minutes.",
      "For the donut holes: while still warm, toss them in the cinnamon sugar. Crunchy outside, pillowy inside.",
    ],
  },
];

// Three anti-fail tips — the mistakes that ruin most first batches.
const TIPS = [
  "Tip 1 — Guard the oil temperature. Below 160 C the donuts soak up oil and turn greasy; above 185 C they brown outside and stay raw inside. A 170-175 C thermometer reading, and 3-4 donuts per batch so the temperature does not crash, fixes both problems at once.",
  "Tip 2 — Never over-proof the second rise. If the shaped rings collapse when you lift them, or wrinkle like a deflated balloon, they proofed too long and will fry flat and greasy. Puffy and light after 30-45 minutes is ready; an extra 20 minutes is not 'more fluffy', it is ruined.",
  "Tip 3 — Weigh everything, and keep salt away from raw yeast. Flour scooped from a bag can vary by 20% per cup, which is why this recipe is in grams. And salt poured straight onto yeast kills it before it starts — always mix salt into the flour first, on the far side of the bowl.",
];

// Rendering: one deterministic plain-text print, identical on every run.
function main() {
  const out = [];
  out.push(RECIPE.title);
  out.push("=".repeat(RECIPE.title.length));
  out.push("");
  out.push("Yield: " + RECIPE.yield);
  out.push("Total time: " + RECIPE.totalTime);
  out.push("");
  out.push("INGREDIENTS (for exactly 1 kg high-protein flour)");
  out.push("--------------------------------------------------");
  for (const ing of INGREDIENTS) {
    out.push("- " + ing.item + ": " + ing.amount + " — " + ing.note);
  }
  out.push("");
  out.push("METHOD");
  out.push("------");
  for (const step of STEPS) {
    out.push("");
    out.push(step.title);
    for (const line of step.body) out.push("  " + line);
  }
  out.push("");
  out.push("TOPPINGS — TWO VARIATIONS");
  out.push("-------------------------");
  for (const top of TOPPINGS) {
    out.push("");
    out.push(top.title);
    out.push("  You need:");
    for (const ing of top.ingredients) out.push("  - " + ing);
    for (const line of top.method) out.push("  " + line);
  }
  out.push("");
  out.push("THREE ANTI-FAIL TIPS");
  out.push("--------------------");
  for (const tip of TIPS) out.push("- " + tip);
  out.push("");
  out.push("Serving & storage: best eaten within 4 hours, still slightly warm. Keep in an airtight box up to 2 days; refresh 10 seconds in the microwave. Do not refrigerate — it dries the crumb.");
  out.push("");
  process.stdout.write(out.join("\n") + "\n");
}

// Server mode is opt-in only, behind an explicit flag, and never the default.
if (process.argv.includes("--serve")) {
  const http = require("node:http");
  const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    res.end("See the recipe by running: node index.js\n");
  });
  const port = Number(process.env.PORT || 3000);
  server.listen(port, () => console.log("Listening on http://localhost:" + port));
} else {
  main();
  process.exit(0);
}
