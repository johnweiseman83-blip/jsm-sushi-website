import * as THREE from 'three';

// One Three.js "stage" per canvas, built the course way: scene, camera, renderer, then a
// requestAnimationFrame loop that renders every frame. On top of the course basics it
// caps the pixel ratio, follows the canvas size, pauses when nobody can see it and cleans up.
// onFail(error) is called once if a frame throws or the browser takes the WebGL context away,
// so the caller can run its full stop and bring the 2D picture back.
export function createStage(canvas, { fov = 35, cameraZ = 6, alpha = true, lowPower = false, onFail = null } = {}) {
  const scene = new THREE.Scene();

  // PerspectiveCamera(fov, aspect, near, far), moved back on z so it is not inside the objects.
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  camera.position.set(0, 0, cameraZ);
  camera.lookAt(0, 0, 0);
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha,
    antialias: true,
    powerPreference: lowPower ? 'low-power' : 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0); // transparent: the page shows through

  // Keep the drawing buffer and the camera aspect in step with the canvas size,
  // or the scene stretches (course 02-04).
  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  // Loop control: run only while the tab is visible and the canvas is on screen.
  let onFrame = null;
  let frameId = 0;
  let onScreen = true;
  let firstFrameDone = false;
  let onFirstFrame = null;
  let failed = false;
  let disposed = false;
  const clock = new THREE.Clock();

  function fail(error) {
    if (failed || disposed) return;
    failed = true;
    pause();
    onFail?.(error);
  }

  function tick() {
    frameId = requestAnimationFrame(tick);
    try {
      const delta = Math.min(clock.getDelta(), 0.1);
      onFrame?.(delta, clock.elapsedTime);
      renderer.render(scene, camera);
    } catch (error) {
      fail(error);
      return;
    }
    // Only now is a real 3D frame on screen, so only now may the caller hide the 2D picture.
    if (!firstFrameDone) {
      firstFrameDone = true;
      onFirstFrame?.();
    }
  }

  // The GPU can drop the context (driver reset, too many tabs). Treat it as a failure: full stop.
  const onContextLost = () => fail(new Error('WebGL context lost'));
  canvas.addEventListener('webglcontextlost', onContextLost);

  function shouldRun() {
    return onScreen && !document.hidden;
  }

  function play() {
    if (frameId || failed || disposed || !shouldRun()) return;
    clock.getDelta(); // do not jump after a pause
    frameId = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frameId);
    frameId = 0;
  }

  const onVisibility = () => (shouldRun() ? play() : pause());
  document.addEventListener('visibilitychange', onVisibility);

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    onVisibility();
  });
  intersectionObserver.observe(canvas);

  return {
    scene,
    camera,
    renderer,
    start(frameCallback, firstFrameCallback) {
      onFrame = frameCallback;
      onFirstFrame = firstFrameCallback;
      play();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      pause();
      canvas.removeEventListener('webglcontextlost', onContextLost); // forceContextLoss below fires it
      document.removeEventListener('visibilitychange', onVisibility);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material?.dispose());
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

// Soft light for every stage: AmbientLight fills, DirectionalLight gives the shape (course 06-02, 06-03).
// No shadows: the course treats them as a cost for later.
export function addSoftLights(scene, { ambient = 1.4, key = 2.2 } = {}) {
  const fill = new THREE.AmbientLight(0xffffff, ambient);
  const sun = new THREE.DirectionalLight(0xffffff, key);
  sun.position.set(2, 3, 4);
  sun.target.position.set(0, 0, 0);
  scene.add(fill, sun, sun.target);
  return { fill, sun };
}
