import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathLayout } from '../src/ui/path-layout.ts';
import { planRound } from '../src/core/select.ts';
import type { Level } from '../src/core/types.ts';

const VIEWS: [number, number][] = [
  [1180, 700],
  [800, 1060],
  [390, 700],
  [844, 300],
  [1440, 780],
];

test('map layout keeps every node on screen and nodes never overlap, for 3 to 11 pictures', () => {
  for (const [W, H] of VIEWS)
    for (let n = 3; n <= 11; n++) {
      const { pts, size } = pathLayout(n, W, H);
      assert.equal(pts.length, n, `${n} points for ${W}x${H}`);
      for (const [x, y] of pts) assert.ok(x > 0 && x < 1 && y > 0 && y < 1, `inside for n=${n} ${W}x${H}`);
      for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
          const d = Math.hypot((pts[i][0] - pts[j][0]) * W, (pts[i][1] - pts[j][1]) * H);
          assert.ok(d >= size * 0.85, `nodes ${i} and ${j} too close (${Math.round(d)} < ${size}) for n=${n} ${W}x${H}`);
        }
    }
});

const big: Level = {
  id: 'zz-2',
  title: 'Big',
  findCount: 5,
  bigCount: 11,
  differences: Array.from({ length: 11 }, (_, i) => ({ id: `d${i}`, kind: 'add' as const, theme: 'colors' as const, label: `d${i}`, hit: { type: 'circle' as const, cx: 40 + i * 70, cy: 300, r: 30 } })),
  draw: () => '',
  sticker: { id: 's', name: 'S', draw: () => '' },
};

test('big-kid rounds can ask for up to 11 differences; little kids keep findCount', () => {
  assert.equal(planRound(big, 0, 1).diffs.length, 5);
  assert.equal(planRound(big, 0, 1, big.bigCount! - big.findCount).diffs.length, 11);
  assert.equal(planRound(big, 4, 9, big.bigCount! - big.findCount).diffs.length, 11);
});
