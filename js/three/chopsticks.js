import * as THREE from 'three';
import { PALETTE, MATERIALS } from './palette.js';

// One chopstick: a long thin wooden cylinder with a dark top end, both in a Group.
// The tip is at the group's origin, so placing the group places the tip.
function createChopstick(woodMaterial, tipMaterial) {
  const stick = new THREE.Group();

  // CylinderGeometry(radiusTop, radiusBottom, height, radialSegments): a low segment count is enough this thin.
  const wood = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 2.2, 10), woodMaterial);
  wood.position.y = 1.1;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 1.0, 10), tipMaterial);
  top.position.y = 2.7;

  stick.add(wood, top);
  return stick;
}

// A pair of chopsticks coming down from the upper left, tips resting on the fish.
export function createChopsticks() {
  const woodMaterial = new THREE.MeshStandardMaterial({ color: PALETTE.chopstickWood, ...MATERIALS.wood });
  const tipMaterial = new THREE.MeshStandardMaterial({ color: PALETTE.chopstickTip, ...MATERIALS.wood });

  const pair = new THREE.Group();
  const front = createChopstick(woodMaterial, tipMaterial);
  const back = createChopstick(woodMaterial, tipMaterial);

  // Order matters (course 03-01): place each tip first, then lean the stick.
  front.position.set(0.05, 0.5, 0.18);
  front.rotation.set(0, 0, Math.PI / 4.2);
  back.position.set(-0.05, 0.52, -0.18);
  back.rotation.set(0, 0, Math.PI / 3.6);

  pair.add(front, back);
  return pair;
}
