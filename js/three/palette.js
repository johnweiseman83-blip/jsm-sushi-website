// 3D colors and material values. They come from docs/design.md (the 3D section); keep both in step.
export const PALETTE = {
  rice: '#fff0de', // Cream, the page background color
  fish: '#ff7a66', // Tuna coral, the tone of the course's sushi artwork (reads on the red hero column)
  fishStripe: '#ffd2c8', // Pale fat lines on the fish
  chopstickWood: '#b5703c', // Wood, from the course chopsticks artwork
  chopstickTip: '#121212', // Secondary (near black)
  leaf: '#5b7f3a', // Leaf green, from the course leaf artwork
};

// MeshStandardMaterial settings (course 07-03): roughness 0 is a mirror, 1 is chalk; metalness 0 is not metal.
export const MATERIALS = {
  rice: { roughness: 0.95, metalness: 0 },
  fish: { roughness: 0.38, metalness: 0.05 },
  wood: { roughness: 0.6, metalness: 0 },
  leaf: { roughness: 0.8, metalness: 0 },
};
