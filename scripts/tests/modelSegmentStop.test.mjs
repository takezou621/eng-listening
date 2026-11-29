// 実行: node --test scripts/tests/modelSegmentStop.test.mjs
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldStopModelSegment,
  shouldWaitForAudioEnd as waitForAudioEnd,
} from '../../src/features/player/modelSegmentStop.ts';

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

// --- 最終文: 文末の後に無音の余白がある音声は終端まで待つ (#132) ---
test('最終文は文末で止めず音声終端まで待つ (末尾 0.5 秒の無音)', () => {
  assert.equal(
    waitForAudioEnd({ isLastSentence: true, didJustFinish: false, duration: 30.01, sentenceEndSec: 29.557, currentTime: 29.6 }),
    true
  );
});

test('最終文でも音声終端に届いた (didJustFinish) ら待たない', () => {
  assert.equal(
    waitForAudioEnd({ isLastSentence: true, didJustFinish: true, duration: 30.01, sentenceEndSec: 29.557, currentTime: 29.6 }),
    false
  );
});

test('最終文以外は待たない (文末で止める)', () => {
  assert.equal(
    waitForAudioEnd({ isLastSentence: false, didJustFinish: false, duration: 30.01, sentenceEndSec: 20.0, currentTime: 20.5 }),
    false
  );
});

test('余白が許容を超える場合・duration 不明の場合は待たない', () => {
  assert.equal(
    waitForAudioEnd({ isLastSentence: true, didJustFinish: false, duration: 32.0, sentenceEndSec: 29.5, currentTime: 30.1 }),
    false
  );
  assert.equal(
    waitForAudioEnd({ isLastSentence: true, didJustFinish: false, duration: 0, sentenceEndSec: 29.5, currentTime: 30.1 }),
    false
  );
});

test('最終文以外でも音声終端間近 (終端 100ms 以内) は終端まで待つ (v1.9 からある挙動を維持)', () => {
  const waitInput = { isLastSentence: false, didJustFinish: false, duration: 120.0, sentenceEndSec: 119.96 };
  assert.equal(waitForAudioEnd({ ...waitInput, currentTime: 119.95 }), true);
  assert.equal(waitForAudioEnd({ ...waitInput, currentTime: 119.80 }), false);
  assert.equal(waitForAudioEnd({ ...waitInput, currentTime: 119.95, sentenceEndSec: 100.0 }), false);
});
