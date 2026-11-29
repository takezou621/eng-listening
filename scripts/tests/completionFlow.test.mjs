// 実行: node --test scripts/tests/completionFlow.test.mjs
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isModelFlowActive } from '../../src/features/player/completionFlow.ts';

const idle = { comparingSource: null, recordingSentence: null, pendingRecord: null, compareSeqActive: false };

test('何も進行していなければフローは収まっている (完了表示を出せる)', () => {
  assert.equal(isModelFlowActive(idle), false);
});

test('最終文のお手本区間再生中は完了表示を遅らせる', () => {
  assert.equal(isModelFlowActive({ ...idle, comparingSource: 'model' }), true);
});

test('録音開始待ち (録音予約) ・録音中は遅らせる', () => {
  assert.equal(isModelFlowActive({ ...idle, pendingRecord: 7 }), true);
  assert.equal(isModelFlowActive({ ...idle, recordingSentence: 7 }), true);
});

test('連続聞き比べの途中 (お手本終了 → 録音再生までの待ちを含む) は遅らせる', () => {
  assert.equal(isModelFlowActive({ ...idle, compareSeqActive: true }), true);
});

test('ユーザーが中断して予約・比較・シーケンスが解除されたら収まったとみなす (#132)', () => {
  assert.equal(
    isModelFlowActive({ comparingSource: null, recordingSentence: null, pendingRecord: null, compareSeqActive: false }),
    false
  );
});

test('連続聞き比べの録音再生中 (source=user) もフローの途中 (自分の録音が流れている間は出さない)', () => {
  assert.equal(isModelFlowActive({ ...idle, comparingSource: 'user' }), true);
});
