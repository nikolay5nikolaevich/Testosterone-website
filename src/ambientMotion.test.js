import { describe, expect, it } from 'vitest';

import { getFormulaMotion } from './ambientMotion';

describe('getFormulaMotion', () => {
  it('moves the formula smoothly left and down on desktop', () => {
    const start = getFormulaMotion({
      scrollY: 0,
      viewportHeight: 1000,
      scrollHeight: 3000,
      viewportWidth: 1440
    });
    const mid = getFormulaMotion({
      scrollY: 1000,
      viewportHeight: 1000,
      scrollHeight: 3000,
      viewportWidth: 1440
    });
    const end = getFormulaMotion({
      scrollY: 2000,
      viewportHeight: 1000,
      scrollHeight: 3000,
      viewportWidth: 1440
    });

    expect(start.xVw).toBeGreaterThan(mid.xVw);
    expect(mid.xVw).toBeGreaterThan(end.xVw);
    expect(start.yVh).toBeLessThan(mid.yVh);
    expect(mid.yVh).toBeLessThan(end.yVh);
  });
});
