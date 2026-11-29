// レッスン完了 (音声終端) 直後の完了表示 (クイズ / サマリ) を、最終文の
// お手本 → 録音 / 連続聞き比べフローが収まるまで遅らせるかの判定 (issue #132)。
// 純粋関数にして lesson.tsx の 2 箇所 (完了判定・遅延解除) で同じ条件を使う。

export type ModelFlowState = {
  // comparing?.source ('model' = お手本区間再生中, 'user' = 録音再生中, null = なし)。
  // 連続聞き比べは「お手本 → 録音再生」で 1 つのフローのため、録音再生中も途中として扱う
  comparingSource: 'model' | 'user' | null;
  // 録音中の文 (null = 録音していない)
  recordingSentence: number | null;
  // お手本の後に録音する予約 (null = 予約なし)
  pendingRecord: number | null;
  // 連続聞き比べのシーケンスが進行中か (compareSeqRef)
  compareSeqActive: boolean;
};

// お手本区間再生とその続き (録音予約・自動録音・連続聞き比べ) が途中であるか。
// 途中の間は完了表示を出さず、収まった時点で 1 回だけ出す。
export const isModelFlowActive = (s: ModelFlowState): boolean =>
  s.comparingSource !== null ||
  s.recordingSentence !== null ||
  s.pendingRecord !== null ||
  s.compareSeqActive;
