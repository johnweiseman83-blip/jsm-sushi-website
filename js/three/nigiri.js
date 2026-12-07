import * as THREE from 'three';
import { PALETTE, MATERIALS } from './palette.js';

// How far the fish drapes down at its ends (x) and its sides (z).
const DRAPE_X = 0.3;
const DRAPE_Z = 0.12;
const HALF_LENGTH = 1.0;
const HALF_DEPTH = 0.52;

// Bend a flat box into a draped slice by moving its vertices (the BufferGeometry
// position attribute, course 04-07), then let Three.js work out the new normals.
function drape(geometry, offsetX = 0) {
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const x = (position.getX(i) + offsetX) / HALF_LENGTH;
    const z = position.getZ(i) / HALF_DEPTH;
    position.setY(i, position.getY(i) - DRAPE_X * x * x - DRAPE_Z * z * z);
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

// A nigiri: rice block plus fish slice in one Group, so turning the group keeps the parts together (course 03-01).
export function createNigiri() {
  const nigiri = new THREE.Group();

  // Rice: a capsule laid on its side and squashed a little (course 03-04 scale).
  const rice = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.42, 1.0, 4, 12),
    new THREE.MeshStandardMaterial({ color: PALETTE.rice, ...MATERIALS.rice }),
  );
  rice.rotation.z = Math.PI / 2;
  rice.scale.set(0.8, 1, 1.1);
  nigiri.add(rice);

  // Fish: a thin box with enough segments to bend, draped over the rice.
  const fishMaterial = new THREE.MeshStandardMaterial({ color: PALETTE.fish, ...MATERIALS.fish });
  const fish = new THREE.Mesh(
    drape(new THREE.BoxGeometry(HALF_LENGTH * 2, 0.1, HALF_DEPTH * 2, 16, 1, 6)),
    fishMaterial,
  );
  fish.position.y = 0.38;
  nigiri.add(fish);

  // Pale fat lines across the fish, bent the same way so they sit on its surface.
  const stripeMaterial = new THREE.MeshStandardMaterial({ color: PALETTE.fishStripe, ...MATERIALS.fish });
  [-0.6, -0.2, 0.2, 0.6].forEach((x) => {
    const stripe = new THREE.Mesh(drape(new THREE.BoxGeometry(0.05, 0.02, 0.9, 1, 1, 6), x), stripeMaterial);
    stripe.position.set(x, 0.44, 0);
    nigiri.add(stripe);
  });

  return nigiri;
}
