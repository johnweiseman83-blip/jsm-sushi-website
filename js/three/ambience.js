import * as THREE from 'three';
import { PALETTE, MATERIALS } from './palette.js';

const GRAIN_COUNT = 14;
const LEAF_COUNT = 6;

// A leaf from our own vertices (course 04-07): four points, two triangles, drawn on both sides.
function createLeafGeometry() {
  const geometry = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    0, 0.32, 0, // tip
    -0.12, 0, 0.03, // left
    0, -0.32, 0, // stem end
    0.12, 0, 0.03, // right
  ]);
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.computeVertexNormals();
  return geometry;
}

// Spread pieces through the view and give each its own slow drift.
function scatter(mesh, index, count) {
  mesh.position.set(
    (index / count - 0.5) * 14 + (Math.random() - 0.5) * 2,
    (Math.random() - 0.5) * 9,
    -Math.random() * 3,
  );
  mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
  mesh.userData.speed = 0.15 + Math.random() * 0.2;
  mesh.userData.spin = (Math.random() - 0.5) * 0.6;
  mesh.userData.phase = Math.random() * Math.PI * 2;
}

// A few rice grains and leaves floating slowly behind the page content.
export function createAmbience() {
  const group = new THREE.Group();

  const grainGeometry = new THREE.CapsuleGeometry(0.06, 0.14, 2, 6);
  const grainMaterial = new THREE.MeshStandardMaterial({ color: '#ffffff', ...MATERIALS.rice });
  for (let i = 0; i < GRAIN_COUNT; i += 1) {
    const grain = new THREE.Mesh(grainGeometry, grainMaterial);
    scatter(grain, i, GRAIN_COUNT);
    group.add(grain);
  }

  const leafGeometry = createLeafGeometry();
  const leafMaterial = new THREE.MeshStandardMaterial({
    color: PALETTE.leaf,
    side: THREE.DoubleSide,
    ...MATERIALS.leaf,
  });
  for (let i = 0; i < LEAF_COUNT; i += 1) {
    const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
    scatter(leaf, i, LEAF_COUNT);
    group.add(leaf);
  }

  // Each frame: rise slowly, sway, turn; wrap to the bottom after leaving the top.
  function update(delta, elapsed) {
    group.children.forEach((piece) => {
      const { speed, spin, phase } = piece.userData;
      piece.position.y += speed * delta;
      piece.position.x += Math.sin(elapsed * 0.4 + phase) * 0.002;
      piece.rotation.x += spin * delta;
      piece.rotation.y += spin * 0.7 * delta;
      if (piece.position.y > 5) piece.position.y = -5;
    });
  }

  return { group, update };
}
