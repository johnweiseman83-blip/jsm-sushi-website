import * as THREE from 'three';
import { createStage, addSoftLights } from './scene.js';
import { createNigiri } from './nigiri.js';
import { createChopsticks } from './chopsticks.js';
import { createAmbience } from './ambience.js';
import { HERO_CAMERA, HERO_ROOT_Y, HERO_BASE_TILT_X, heroScale } from './layout.js';

// A canvas made only when 3D starts, so phones and the 2D fallback never have one.
function makeCanvas(className) {
  const canvas = document.createElement('canvas');
  canvas.className = className;
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

// Hero: a slowly turning nigiri with chopsticks over the hero picture area.
// The picture stays in the page; it fades out (opacity) only after the first 3D frame is drawn,
// and comes back whenever the layer stops or fails.
function startHero(heroImage, onFail) {
  const canvas = makeCanvas('hero__canvas');
  heroImage.prepend(canvas); // first child, so the Japanese characters still sit on top

  const stage = createStage(canvas, { fov: HERO_CAMERA.fov, cameraZ: HERO_CAMERA.z, onFail });
  addSoftLights(stage.scene);

  // Root group: nigiri and chopsticks move together; the nigiri also turns on its own.
  const root = new THREE.Group();
  const nigiri = createNigiri();
  const chopsticks = createChopsticks();
  root.add(nigiri, chopsticks);
  root.position.set(0, HERO_ROOT_Y, 0);
  root.scale.setScalar(heroScale(stage.camera.aspect));
  stage.scene.add(root);
  stage.camera.lookAt(root.position);

  // The pointer only tilts the scene a little (no orbit or drag controls: visitors scroll the page).
  const pointer = { x: 0, y: 0 };
  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const BASE_TILT_X = HERO_BASE_TILT_X;
  stage.start(
    (delta) => {
      root.scale.setScalar(heroScale(stage.camera.aspect)); // follows the column shape on resize
      nigiri.rotation.y += delta * 0.35;
      // Ease toward the pointer so the motion stays soft.
      root.rotation.y += (pointer.x * 0.35 - root.rotation.y) * 0.05;
      root.rotation.x += (BASE_TILT_X + pointer.y * 0.2 - root.rotation.x) * 0.05;
    },
    () => heroImage.closest('.hero')?.classList.add('hero--3d'),
  );

  return () => {
    window.removeEventListener('pointermove', onPointerMove);
    heroImage.closest('.hero')?.classList.remove('hero--3d');
    stage.dispose();
    canvas.remove();
  };
}

// Ambience: one fixed transparent canvas behind the page with a few floating grains and leaves.
function startAmbience(onFail) {
  const canvas = makeCanvas('ambience');
  document.body.prepend(canvas);

  const stage = createStage(canvas, { fov: 50, cameraZ: 10, lowPower: true, onFail });
  addSoftLights(stage.scene, { ambient: 1.6, key: 1.6 });
  const ambience = createAmbience();
  stage.scene.add(ambience.group);
  stage.start(ambience.update);

  return () => {
    stage.dispose();
    canvas.remove();
  };
}

// Starts both layers. Returns a stop function that removes the canvases and frees the GPU memory.
// onFail(error) runs if either layer fails later (a frame throws, the WebGL context is lost);
// the caller then runs the full stop, which also brings the hero photo back.
export function start3D({ onFail } = {}) {
  const stops = [];
  const stop = () => stops.splice(0).forEach((fn) => fn());
  const failLater = (error) => (onFail ? onFail(error) : stop());

  try {
    const heroImage = document.querySelector('.hero__image');
    if (heroImage) stops.push(startHero(heroImage, failLater));
    stops.push(startAmbience(failLater));
  } catch (error) {
    stop(); // any failure leaves the flat 2D page exactly as it was
    throw error;
  }
  return stop;
}
