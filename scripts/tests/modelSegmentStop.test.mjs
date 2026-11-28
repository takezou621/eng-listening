// 実行: node --test scripts/tests/modelSegmentStop.test.mjs
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldStopModelSegment } from '../../src/features/player/modelSegmentStop.ts';

const base = { endSec: 4.5, currentTime: 0, duration: 120, started: true, didJustFinish: false };

test('文末を 100ms の更新間隔で跨いでも停止する (取りこぼし無し)', () => {
  // 文末 4.5 秒に対し、最後のサンプルが 4.46 → 次が 4.56。
  // 更新間隔 100ms を跨ぐため、±20ms のような狭い許容窓では取りこぼす → 超過検出で必ず止まる
  assert.equal(shouldStopModelSegment({ ...base, currentTime: 4.46 }), false);
  assert.equal(shouldStopModelSegment({ ...base, currentTime: 4.56 }), true);
});

test('文末より大きく超過していても停止する', () => {
  assert.equal(shouldStopModelSegment({ ...base, currentTime: 9.2 }), true);
});

test('文末の手前では停止しない', () => {
  assert.equal(shouldStopModelSegment({ ...base, currentTime: 4.3 }), false);
});

test('再生開始前 (シーク完了前) は古い再生位置でも停止しない', () => {
  assert.equal(
    shouldStopModelSegment({ ...base, currentTime: 30, started: false }),
    false
  );
  assert.equal(
    shouldStopModelSegment({ ...base, currentTime: 30, started: false, didJustFinish: true }),
    false
  );
});

test('音声終端に到達したら停止する (最終文など)', () => {
  assert.equal(shouldStopModelSegment({ ...base, didJustFinish: true }), true);
});

test('音声終端が文末より手前の場合は終端の手前 50ms をしきい値にする', () => {
  const duration = 4.52;
  assert.equal(shouldStopModelSegment({ ...base, duration, currentTime: 4.46 }), false);
  assert.equal(shouldStopModelSegment({ ...base, duration, currentTime: 4.47 }), true);
});

test('duration 不明 (0) の場合は文末をそのまま使う', () => {
  assert.equal(shouldStopModelSegment({ ...base, duration: 0, currentTime: 4.5 }), true);
});
