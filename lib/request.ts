/**
 * Shared geometry for the "one request" hero.
 * The HTML labels and the WebGL scene both derive their positions from here,
 * so the plate labels always line up with the rendered layers.
 */

export const PLATE_Y = [1.9, 0, -1.9] as const;

export const CAMERA_Z = 9;
export const CAMERA_FOV = 40;

/** The request starts above the API plate and ends below PostgreSQL. */
export const REQUEST_TOP = 3.2;
export const REQUEST_BOTTOM = -3.2;

/** Fraction of the scroll where the request has reached the bottom. */
const TURN = 0.62;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Vertical position of the request for a scroll progress in [0, 1]. */
export function requestY(progress: number): number {
  const p = clamp01(progress);
  if (p <= TURN) {
    const k = smooth(clamp01(p / TURN));
    return REQUEST_TOP + (REQUEST_BOTTOM - REQUEST_TOP) * k;
  }
  const k = smooth(clamp01((p - TURN) / (1 - TURN)));
  return REQUEST_BOTTOM + (REQUEST_TOP - REQUEST_BOTTOM) * k;
}

/** Which layer the request is passing: 0 API, 1 service, 2 PostgreSQL, -1 between. */
export function activeLayer(progress: number): number {
  const y = requestY(progress);
  let best = -1;
  let bestDistance = 0.62;
  PLATE_Y.forEach((plateY, index) => {
    const distance = Math.abs(plateY - y);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  });
  return best;
}

/** Screen-space top offset (%) for a world-space y value. */
export function plateTopPercent(y: number): number {
  const half = Math.tan(((CAMERA_FOV * Math.PI) / 180) / 2) * CAMERA_Z;
  return (1 - (y + half) / (2 * half)) * 100;
}

export const clamp = clamp01;
