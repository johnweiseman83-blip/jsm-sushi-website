// Every photo the page uses: which raw Commons file it comes from, the crop (fractions of the source,
// chosen by eye from the previews) and the output size in pixels. Sizes are about 2x the display size.
const full = { left: 0, top: 0, width: 1, height: 1 };

export const OUTPUTS = [
  // Hero: about 1200 px, 6:5, the three nigiri and chopsticks.
  { name: 'hero-nigiri', source: 'hero', crop: { left: 0.1, top: 0, width: 0.8, height: 1 }, width: 1200, height: 1000 },

  // About us: 4:3, tight on the food (#2 cropped close to the salmon fan).
  { name: 'about-salmon-sashimi', source: 'sashimi', crop: { left: 0.25, top: 0.22, width: 0.5, height: 0.5 }, width: 560, height: 420 },
  { name: 'about-ebi-nigiri', source: 'ebi', crop: { left: 0.13, top: 0.12, width: 0.78, height: 0.78 }, width: 560, height: 420 },

  // Popular cards: 4:3.
  { name: 'card-tamago-nigiri', source: 'tamago', crop: { left: 0.05, top: 0, width: 0.889, height: 1 }, width: 352, height: 264 },
  { name: 'card-salmon-nigiri', source: 'salmon', crop: { left: 0.05, top: 0, width: 0.889, height: 1 }, width: 512, height: 384 },
  { name: 'card-tonkotsu-ramen', source: 'ramen', crop: { left: 0.1, top: 0.12, width: 0.85, height: 0.85 }, width: 352, height: 264 },

  // Category chips: 128 px square.
  { name: 'chip-sushi', source: 'salmon', crop: { left: 0.25, top: 0.15, width: 0.5, height: 0.75 }, width: 128, height: 128 },
  { name: 'chip-ramen', source: 'ramen', crop: { left: 0.23, top: 0.15, width: 0.6, height: 0.8 }, width: 128, height: 128 },
  { name: 'chip-udon', source: 'udon', crop: { left: 0.05, top: 0.04, width: 0.6875, height: 0.913 }, width: 128, height: 128 },
  { name: 'chip-dango', source: 'dango', crop: { left: 0.1, top: 0.08, width: 0.75, height: 0.875 }, width: 128, height: 128 },

  // Trending: square. #8 stops above the plate text at the bottom and right of the left edge text.
  { name: 'trending-tekkamaki', source: 'tekkamaki', crop: { left: 0.09, top: 0.06, width: 0.833, height: 0.8 }, width: 640, height: 640 },
  { name: 'trending-sencha', source: 'sencha', crop: { left: 0.13, top: 0.03, width: 0.7375, height: 0.92 }, width: 640, height: 640 },

  // Gallery: about 900 px on the long side, mixed shapes for the masonry grid.
  { name: 'gallery-sushi-board', source: 'g-board', crop: full, width: 900, height: 600 },
  { name: 'gallery-dragon-roll', source: 'g-dragon', crop: { left: 0.1, top: 0.1, width: 0.9, height: 0.9 }, width: 900, height: 600 },
  { name: 'gallery-avocado-roll', source: 'g-golden', crop: full, width: 900, height: 675 },
  { name: 'gallery-sashimi-platter', source: 'g-sashimi', crop: { left: 0.22, top: 0, width: 0.5625, height: 1 }, width: 675, height: 900 },
  { name: 'gallery-shoyu-ramen', source: 'g-shoyu', crop: { left: 0.16, top: 0.05, width: 0.675, height: 0.9 }, width: 900, height: 900 },
  { name: 'gallery-udon', source: 'udon', crop: { left: 0.05, top: 0, width: 0.565, height: 1 }, width: 675, height: 900 },
  { name: 'gallery-mitarashi-dango', source: 'g-dango', crop: full, width: 900, height: 600 },
  { name: 'gallery-matcha', source: 'g-matcha', crop: { left: 0.27, top: 0, width: 0.5625, height: 1 }, width: 675, height: 900 },
  { name: 'gallery-sake-set', source: 'g-sake', crop: full, width: 900, height: 675 },
  // G10 stops above the paper slip with printed text at the bottom.
  { name: 'gallery-tempura', source: 'g-tempura', crop: { left: 0.2, top: 0.08, width: 0.678, height: 0.68 }, width: 900, height: 600 },
  { name: 'gallery-gyoza', source: 'g-gyoza', crop: { left: 0.1, top: 0, width: 0.75, height: 1 }, width: 900, height: 900 },
  { name: 'gallery-edamame', source: 'g-edamame', crop: full, width: 900, height: 900 },
];
