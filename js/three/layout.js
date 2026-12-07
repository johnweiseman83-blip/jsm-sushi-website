// Hero 3D framing, shared by the scene and the tests.
export const HERO_CAMERA = { fov: 35, z: 6 };
export const HERO_ROOT_Y = -0.6;
export const HERO_BASE_TILT_X = 0.35;

// Narrow columns (about 0.55 wide per 1 tall at 1024 px) need a smaller nigiri to keep it in frame.
export function heroScale(aspect) {
  return Math.min(0.9, Math.max(0.55, aspect * 1.2));
}
