// Shared scroll and mouse tracking, so every parallax effect runs in one frame.

export const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const scrollBehavior = calm ? "auto" : "smooth";
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Mouse position from -0.5 to 0.5, measured from the middle of the window.
export const mouse = { x: 0, y: 0 };

const painters = new Set();
let frame = 0;

export function requestPaint() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    painters.forEach((paint) => paint());
  });
}

// Runs `paint` now and after every scroll, resize or mouse move.
export function onPaint(paint) {
  painters.add(paint);
  paint();
  return () => painters.delete(paint);
}

window.addEventListener("scroll", requestPaint, { passive: true });
window.addEventListener("resize", requestPaint);
window.addEventListener("pointermove", (e) => {
  if (calm || e.pointerType === "touch") return;
  mouse.x = e.clientX / window.innerWidth - 0.5;
  mouse.y = e.clientY / window.innerHeight - 0.5;
  requestPaint();
});
