// お手本区間再生 (playModel) の文末停止判定。
// 再生位置は STATUS_UPDATE_INTERVAL_MILLIS (100ms) 間隔でしか更新されないため、
// 文末ぴったりで判定するのではなく「文末に到達した / 超過した」ことを検出する。

export type ModelSegmentStopInput = {
  /** 対象文の終了位置 (秒) */
  endSec: number;
  /** 現在の再生位置 (秒) */
  currentTime: number;
  /** 音声の全体時間 (秒)。不明な場合は 0 */
  duration: number;
  /** お手本区間のシークが完了し再生が始まったかどうか */
  started: boolean;
  /** プレイヤーが音声終端まで到達したかどうか */
  didJustFinish: boolean;
};

/** 文末の停止位置 (秒)。音声終端が文末より手前の場合は終端の 50ms 手前 */
export function segmentEndThreshold(endSec: number, duration: number): number {
  return duration > 0 ? Math.min(endSec, duration - 0.05) : endSec;
}

/**
 * お手本区間再生を停止すべきかどうか。
 * - 再生開始前 (シーク完了前) の古い再生位置では停止しない
 * - 再生開始後は、文末に到達・超過した時点で必ず true を返す (窓なし)
 */
export function shouldStopModelSegment(input: ModelSegmentStopInput): boolean {
  if (!input.started) return false;
  if (input.didJustFinish) return true;
  return input.currentTime >= segmentEndThreshold(input.endSec, input.duration);
}

/** 最終文の文末から音声終端までの許容する無音の長さ (秒)。全レッスンの音声は文末の後に約 0.5 秒の無音を含む */
export const LAST_SENTENCE_TAIL_MAX_SEC = 1.0;
/** 音声終端の「間近」とみなす距離 (秒)。再生位置の更新間隔 (100ms) 以下 */
export const AUDIO_TAIL_MARGIN_SEC = 0.1;

/**
 * お手本区間再生を文末で止めず、音声終端 (didJustFinish) まで待つべきか。
 * - 最終文: 文末は音声終端と一致していない (末尾に無音の余白がある) ため、文末で止めると
 *   didJustFinish が発火せずレッスン完了が記録されない。余白が許容内なら終端まで再生させる
 * - 音声終端間近: 終端の手前で止めると didJustFinish が発火しないため、終端まで再生させる
 * (didJustFinish 自体は止める。pause は完了済み再生への no-op で、録音予約などだけを行う)
 */
export function shouldWaitForAudioEnd(input: {
  isLastSentence: boolean;
  didJustFinish: boolean;
  duration: number;
  sentenceEndSec: number;
  currentTime: number;
}): boolean {
  if (input.didJustFinish || input.duration <= 0) return false;
  const tail = input.duration - input.sentenceEndSec;
  if (input.isLastSentence && tail > 0 && tail <= LAST_SENTENCE_TAIL_MAX_SEC) return true;
  return (
    input.sentenceEndSec >= input.duration - AUDIO_TAIL_MARGIN_SEC &&
    input.duration - input.currentTime <= AUDIO_TAIL_MARGIN_SEC
  );
}
