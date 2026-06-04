// Считает положение и наклон фоновой формулы в зависимости от того,
// насколько далеко прокручена страница. Возвращает готовые значения для CSS.
export function getFormulaMotion({ scrollY, viewportHeight, scrollHeight, viewportWidth }) {
  const scrollableHeight = Math.max(scrollHeight - viewportHeight, 1);
  const progress = Math.min(Math.max(scrollY / scrollableHeight, 0), 1);
  const isCompact = viewportWidth <= 640;

  const xStart = isCompact ? 16 : 58;
  const xEnd = isCompact ? -4 : -10;
  const yStart = isCompact ? 24 : 20;
  const yEnd = isCompact ? 86 : 84;

  return {
    progress,
    shiftPx: Math.min(scrollY * 0.12, 72),
    tiltDeg: progress * 6,
    rotateDeg: progress * 120,
    wavePx: Math.sin(scrollY * 0.005) * 26,
    xVw: xStart + (xEnd - xStart) * progress,
    yVh: yStart + (yEnd - yStart) * progress
  };
}
