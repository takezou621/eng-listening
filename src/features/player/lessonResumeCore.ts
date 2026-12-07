// レッスン再開位置 (Issue #97 前半) の純ロジック。永続化・キャッシュ・キュー・リスナーは
// lessonResumeStore.ts が担い、ここにはデータ変換 (パース・マージ・保存・クリア) と
// ホーム導線の再開選択フローだけを置く (issue #169)。
// Node のテスト (scripts/tests/lessonResumeCore.test.mjs) から直接 import するため、
// expo / react / '@/' エイリアスに依存する実行時 import は置かない (import type のみ可)。

/** 登録するレッスンの上限 (古いものから切り捨てる) */
export const MAX_RESUME_ENTRIES = 50;

/** レッスン ID → 再開位置 (0 始点の文インデックス)。文 0 (先頭) は「再開位置なし」なので登録しない */
export type ResumeData = Record<string, number>;

/** データ変換の結果。changed が false なら data は受け取ったオブジェクトと同じ参照 (保存も通知も不要) */
export type ResumeMutation = { data: ResumeData; changed: boolean };

/**
 * 再開位置として保存できる形 (1 以上の有限整数) に正規化する。
 * 小数は切り捨て、文 0 / 負 / 非有限値は null (= 再開位置なし)
 */
export function normalizeResumeIndex(sentenceIndex: number): number | null {
  const idx = Math.floor(sentenceIndex);
  return Number.isFinite(idx) && idx >= 1 ? idx : null;
}

/** 寛容なパース: 不正 JSON / 不正型は空扱い。文 0 は「再開位置なし」と同義なので捨てる */
export function parseResume(json: string): ResumeData {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return {};
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
  const out: ResumeData = {};
  for (const [lessonId, value] of Object.entries(parsed as Record<string, unknown>)) {
    if (lessonId.length === 0) continue;
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 1) continue;
    out[lessonId] = Math.floor(value);
  }
  return out;
}

/**
 * 保存ファイルの読み込み結果と、読み込み完了前にメモリへ蓄積された分をマージする (メモリを優先)。
 * 読み込み完了前に行われた削除 (pendingClears) を反映する (古い位置の復元を防ぐ)
 */
export function mergeLoadedResume(
  parsed: ResumeData,
  memory: ResumeData,
  pendingClears: Iterable<string>
): ResumeData {
  const merged: ResumeData = { ...parsed, ...memory };
  for (const id of pendingClears) delete merged[id];
  return merged;
}

/** 再開位置を消す。登録されていなければ何もしない (data は同じ参照のまま) */
export function applyResumeClear(data: ResumeData, lessonId: string): ResumeMutation {
  if (!(lessonId in data)) return { data, changed: false };
  const next = { ...data };
  delete next[lessonId];
  return { data: next, changed: true };
}

/**
 * 最終再生文位置を保存する。文 0 (先頭) は「再開位置なし」なので保存しない
 * (文 0 / 負 / 非有限値はクリア扱い、空 lessonId は何もしない)。
 * 同値は再書き込みしない。上限を超えたら最古の登録 (挿入順の先頭) を切り捨てる
 */
export function applyResumeSave(
  data: ResumeData,
  lessonId: string,
  sentenceIndex: number
): ResumeMutation {
  if (!lessonId) return { data, changed: false };
  const idx = normalizeResumeIndex(sentenceIndex);
  if (idx === null) return applyResumeClear(data, lessonId);
  if (data[lessonId] === idx) return { data, changed: false }; // 同値は再書き込みしない
  // 一度取り除いて末尾に付け直す = いま保存したレッスンが最新になる
  const rest = { ...data };
  delete rest[lessonId];
  const entries = Object.entries(rest);
  return {
    data: Object.fromEntries(
      [...entries.slice(-(MAX_RESUME_ENTRIES - 1)), [lessonId, idx] as const]
    ),
    changed: true,
  };
}

/**
 * レッスンを未完了のまま離れた時の分岐。最終再生文位置が保存対象なら切り捨てた文位置を返し、
 * それ以外 (文 0 / 負 / 非有限値) は null (= 再開位置を消す)
 */
export function resumePositionOnLeave(pos: number): number | null {
  return normalizeResumeIndex(pos);
}

/** レッスン画面が再開位置へ行う操作 */
export type ResumeAction = 'save' | 'clear' | 'none';

/** 再開位置を更新する契機 */
export type ResumeTrigger =
  | 'sentence-change' // 再生位置が文を進めた (再生中)
  | 'leave' // 未完了のままレッスン画面を離れた
  | 'finish'; // 音声が最後まで再生された (レッスン完了)
const RESUME_TRIGGERS: readonly ResumeTrigger[] = ['sentence-change', 'leave', 'finish'];

/**
 * 契約機ごとの再開位置の扱い (lesson.tsx はこの結果に従って保存 / クリアする)。
 * - finish: 完了したレッスンに再開位置は不要なので必ず消す (ホームで再開ダイアログを出さない)
 * - sentence-change / leave: 未完了なら最終再生文位置を保存する。文 0 (先頭) は「再開位置なし」
 *   なので消す。完了済み (クイズの「もう一度聞く」等での再再生) は触らない
 */
export function resolveResumeAction(
  trigger: ResumeTrigger,
  completed: boolean,
  pos: number = 0
): ResumeAction {
  if (trigger === 'finish') return 'clear';
  if (completed) return 'none';
  return resumePositionOnLeave(pos) === null ? 'clear' : 'save';
}

/** 有効な契機かどうか (lesson.tsx の 3 呼び出し箇所が網羅されているかの確認に使う) */
export function isResumeTrigger(value: unknown): value is ResumeTrigger {
  return (RESUME_TRIGGERS as readonly unknown[]).includes(value);
}

/** ホームからレッスンを開くときの再開選択ダイアログのボタン (Alert 互換の形) */
export interface ResumeAlertButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
}

/** 再開選択ダイアログでの選択 (resume = 続きから, restart = 先頭から) */
export type ResumeChoice = 'resume' | 'restart';

export type ResumeEventName = 'lesson_resume_offered' | 'lesson_resume_chosen';

export interface OpenLessonWithResumeParams {
  lessonId: string;
  /** 再開位置 (0 始点の文インデックス)。null なら従来どおり直接開く */
  resumeAt: number | null;
  /** 遷移 (例: router.push) */
  push: (path: string) => void;
  /** OS 標準ダイアログ (例: Alert.alert)。内部で直接呼ばず注入して純関数に保つ */
  alert: (
    title: string,
    message?: string,
    buttons?: ResumeAlertButton[],
    options?: { cancelable?: boolean }
  ) => void;
  /** 計測イベントの通知 (lessonResumeStore が logEvent を注入する。ここでは計測モジュールに依存しない) */
  onEvent?: (name: ResumeEventName, params: Record<string, string | number | boolean>) => void;
}

/**
 * 再開選択ダイアログの内容。`?sentence=` は 1 始点で解釈されるため、
 * 表示する文番号とパラメータは resumeAt + 1
 */
export function buildResumeAlert(
  resumeAt: number,
  choose: (choice: ResumeChoice, sentenceNumber: number) => void
): { sentenceNumber: number; buttons: ResumeAlertButton[] } {
  const sentenceNumber = resumeAt + 1;
  return {
    sentenceNumber,
    buttons: [
      { text: 'キャンセル', style: 'cancel' },
      { text: '先頭から', onPress: () => choose('restart', sentenceNumber) },
      // iOS では style 'default' が太字 (プライマリ相当) で表示される
      { text: `文 ${sentenceNumber} から再開`, style: 'default', onPress: () => choose('resume', sentenceNumber) },
    ],
  };
}

/**
 * レッスン画面のパス。resume だけが 1 始点の文番号を `?sentence=` に付け、
 * それ以外 (null = 再開位置なしでの直接遷移, restart) は先頭から (sentence なし)
 */
export function resolveLessonPath(
  lessonId: string,
  choiceOrNone: ResumeChoice | null,
  sentenceNumber: number
): string {
  const startPath = `/lesson?lesson=${lessonId}`;
  return choiceOrNone === 'resume' ? `${startPath}&sentence=${sentenceNumber}` : startPath;
}

/**
 * ホーム導線の共通ヘルパー (純関数)。再開位置がなければそのまま開き、
 * あれば「文 N から再開 / 先頭から / キャンセル」を選ばせてから遷移する。
 */
export function openLessonWithResume({
  lessonId,
  resumeAt,
  push,
  alert,
  onEvent,
}: OpenLessonWithResumeParams): void {
  if (resumeAt === null || resumeAt < 1) {
    // sentenceNumber は resume のときだけ使う
    push(resolveLessonPath(lessonId, null, 0));
    return;
  }
  const choose = (choice: ResumeChoice, sentenceNumber: number) => {
    onEvent?.('lesson_resume_chosen', { lessonId, sentenceIndex: sentenceNumber, choice });
    push(resolveLessonPath(lessonId, choice, sentenceNumber));
  };
  const { sentenceNumber, buttons } = buildResumeAlert(resumeAt, choose);
  onEvent?.('lesson_resume_offered', { lessonId, sentenceIndex: sentenceNumber });
  alert(
    '前回の続きから',
    `このレッスンは文 ${sentenceNumber} まで進んでいます。どこからはじめますか？`,
    buttons,
    { cancelable: true }
  );
}
