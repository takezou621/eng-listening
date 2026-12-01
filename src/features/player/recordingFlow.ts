// シャドーイング録音の開始・停止と、録音が実際にできたかの判定 (issue #142)。
// expo-audio (iOS) は prepareToRecordAsync() を呼ぶ前に record() しても例外を出さず、何も録音しない。
// 停止すると getStatus().durationMillis は 0 に戻り、uri は録音していなくても常にファイル URL を
// 返す。そのため録音できていない「録音」が登録されていた。
// この判定をここだけに閉じ、レッスン画面 (src/app/lesson.tsx) と連続復習 (PhrasePlaylistSheet) で
// 同じ手順を使う。
// Node のテスト (scripts/tests/recordingFlow.test.mjs) から直接 import するため、
// React Native / expo のモジュールは import しない。

/** テスト用モックと差し替えられる最小の recorder インターフェース (expo-audio の AudioRecorder と構造的互換) */
export type RecorderLike = {
  uri: string | null;
  prepareToRecordAsync(): Promise<unknown>;
  record(): unknown;
  stop(): Promise<unknown>;
  getStatus(): { isRecording: boolean; durationMillis: number; fileSize: number } | undefined | null;
};

export type StartRecordingResult =
  | { ok: true }
  | {
      ok: false;
      reason: 'not_recording' | 'error';
      message: string;
      /** reason:'error' のときだけ、捕捉した例外 (呼び出し側の診断用。ユーザーには出さない) */
      error?: unknown;
    };

export type StopRecordingResult =
  | { ok: true; uri: string; durationSec: number }
  | {
      ok: false;
      uri: string | null;
      reason: 'no_duration' | 'no_file' | 'no_uri' | 'error';
      message: string;
      /** reason:'error' のときだけ、捕捉した例外 (呼び出し側の診断用。ユーザーには出さない) */
      error?: unknown;
    };

// ユーザー向けの文言 (docs/ui-design-rules.md P5: 内部 ID・モデル名等を含めない)。
// マイク権限の案内はここでは扱わない (権限は呼び出し側が requestRecordingPermissionsAsync で判定する)
export const RECORDING_START_FAILED_MESSAGE = '録音を開始できませんでした。もう一度お試しください';
const STOP_FAILED_MESSAGE = '録音を停止できませんでした。もう一度お試しください';
const NO_AUDIO_MESSAGE = '録音された音声がありません。マイクに向かってもう一度お話しください';
const NO_FILE_MESSAGE = '録音ファイルを取得できませんでした';

type StartRecordingFailure = Extract<StartRecordingResult, { ok: false }>;

/** 例外なく uri だけ読む。released 済みなどで読めなければ null */
function readUri(recorder: RecorderLike): string | null {
  try {
    return recorder.uri ?? null;
  } catch {
    return null;
  }
}

/** 0 より大きい有限の数だけを通す。undefined / null / NaN / 0 以下は 0 */
function positiveOrZero(value: number | undefined | null): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * prepareToRecordAsync → record → getStatus().isRecording === true を確認する。
 * false / 例外なら ok:false (例外は握りつぶして reason:'error'。捕捉した例外は error に添える)。
 * 未 prepare のままの record() は例外を出さず no-op になるため、ここで必ず prepare する。
 * 失敗したときは、実際には録音が始まっている可能性に備えて recorder を止めてから返す。
 */
export async function startRecorderRecording(recorder: RecorderLike): Promise<StartRecordingResult> {
  let failure: StartRecordingFailure | null = null;
  try {
    await recorder.prepareToRecordAsync();
    await recorder.record();
    if (recorder.getStatus()?.isRecording !== true) {
      failure = { ok: false, reason: 'not_recording', message: RECORDING_START_FAILED_MESSAGE };
    }
  } catch (error) {
    failure = { ok: false, reason: 'error', error, message: RECORDING_START_FAILED_MESSAGE };
  }
  if (failure === null) return { ok: true };
  // 録音できていないはずだが、実際には始まっている可能性に備えて止める (録音中でなければ no-op)
  try {
    await recorder.stop();
  } catch {
    // 止められなくても「開始できなかった」として返す
  }
  return failure;
}

/**
 * 停止前に getStatus().durationMillis を取得 → await stop() → 停止後に getStatus().fileSize を取得。
 * durationMillis > 0 かつ fileSize > 0 (停止後の fileSize 読み取りに失敗したときは確認しない) かつ
 * uri があるときだけ ok:true。
 * stop() の例外は reason:'error' (捕捉した例外は error に添える)。停止後は durationMillis が 0 に
 * 戻るため、必ず停止前に取る。ok:false でも recorder は停止する。
 * uri は呼び出し側の後始末用に返す (録音していなくても null でないことがある)。
 */
export async function stopRecorderRecording(recorder: RecorderLike): Promise<StopRecordingResult> {
  const uri = readUri(recorder);
  // 停止前の録音時間。読めなくても (released 済み等) 停止は続ける
  let durationMillis = 0;
  try {
    durationMillis = positiveOrZero(recorder.getStatus()?.durationMillis);
  } catch {
    // 0 のまま進む (no_duration として扱う)
  }
  try {
    await recorder.stop();
    // 停止後の fileSize 読み取りに失敗しても error にしない (durationMillis > 0 なら実録音済み。
    // 誤って error / no_file 扱いにすると呼び出し側が uri を削除して録音が失われる)
    let fileSize = 0;
    let fileSizeUnreadable = false;
    try {
      fileSize = positiveOrZero(recorder.getStatus()?.fileSize);
    } catch {
      fileSizeUnreadable = true;
    }
    if (durationMillis === 0) {
      return { ok: false, uri, reason: 'no_duration', message: NO_AUDIO_MESSAGE };
    }
    if (!fileSizeUnreadable && fileSize === 0) {
      return { ok: false, uri, reason: 'no_file', message: NO_AUDIO_MESSAGE };
    }
    if (!uri) {
      return { ok: false, uri, reason: 'no_uri', message: NO_FILE_MESSAGE };
    }
    return { ok: true, uri, durationSec: durationMillis / 1000 };
  } catch (error) {
    return { ok: false, uri, reason: 'error', error, message: STOP_FAILED_MESSAGE };
  }
}

/** 経過秒 (UI 表示用)。getStatus() が取れない / durationMillis 非正なら 0 */
export function getRecordingElapsedSec(recorder: RecorderLike): number {
  try {
    return positiveOrZero(recorder.getStatus()?.durationMillis) / 1000;
  } catch {
    return 0;
  }
}

/** ユーザー向けエラー文言 (日本語)。理由ごとに 1 文。マイク権限の話はここでは扱わない */
export function recordingErrorMessage(result: { ok: false; message: string }): string {
  return result.message;
}
