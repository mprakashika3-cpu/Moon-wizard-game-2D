/**
 * Clamp a numeric value between min and max.
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linearly interpolate between start and end by t in [0, 1].
 */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * Return a random floating-point number in [min, max).
 */
export function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Compute Euclidean distance between two 2D points.
 */
export function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

/**
 * Check circle-to-circle overlap.
 */
export function circleCollision(a, b) {
  return distance(a.x, a.y, b.x, b.y) < a.radius + b.radius;
}

/**
 * Resize the canvas to match its CSS display size and device pixel ratio.
 */
export function resizeCanvas(canvas, ctx) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}
