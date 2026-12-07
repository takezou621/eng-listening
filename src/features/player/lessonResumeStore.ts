import { Paths, File } from 'expo-file-system';
import { useCallback, useSyncExternalStore } from 'react';

import { logEvent } from '../analytics/analyticsStore';
import {
  applyResumeClear,
  applyResumeSave,
  mergeLoadedResume,
  normalizeResumeIndex,
  openLessonWithResume as openLessonWithResumeCore,
  parseResume,
  type OpenLessonWithResumeParams as CoreOpenLessonWithResumeParams,
  type ResumeData,
} from './lessonResumeCore';

// ダイアログの形と導線パラメータの型は core の定義と同じものを公開する (利用側の import 元を変えない)。
// onEvent はこのストアが logEvent を注入するため、公開型からは除く (呼び出し側が渡しても無視される)
export type OpenLessonWithResumeParams = Omit<CoreOpenLessonWithResumeParams, 'onEvent'>;
export type { ResumeAlertButton } from './lessonResumeCore';

/**
 * レッスン再開位置の永続化ストア (Issue #97 前半)。
 * レッスンごとの「最後に再生していた文 (0 始点)」を端末内の JSON に保存する。
 * progressStore と同じ方式 (expo-file-system + インメモリキャッシュ + 直列化書き込みキュー +
 * リスナー) を踏襲するが、保存先は別ファイル。progress / playerPrefs のスキーマは触らない。
 * データは端末内のみで外部送信しない。
 * パース・マージ・保存・クリアのデータ変換とホーム導線の選択フローは純ロジックとして
 * lessonResumeCore.ts に置き、ここは永続化・キャッシュ・キュー・リスナー・フックだけを担う。
 */

const STORAGE_FILE = new File(Paths.document, 'lesson-resume-data.json');

let cachedData: ResumeData = {};
let loadPromise: Promise<void> | null = null;
let isLoaded = false;
let canPersist = false;
let saveQueue: Promise<void> = Promise.resolve();
const listeners = new Set<() => void>();
/** 読み込み完了前に行われた削除。読み込み後に反映する (古い位置の復元を防ぐ) */
const pendingClears = new Set<string>();

function notify() {
  for (const listener of listeners) listener();
}

function flushToDisk() {
  saveQueue = saveQueue.then(async () => {
    try {
      await STORAGE_FILE.write(JSON.stringify(cachedData));
    } catch (e) {
      console.error('Failed to save lesson resume data:', e);
    }
  });
}

/** 読み込みは 1 回だけ。失敗時は再試行可能にし、既存ファイルを保護する */
function loadAsync(): Promise<void> {
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    try {
      if (STORAGE_FILE.exists) {
        const parsed = parseResume(await STORAGE_FILE.text());
        // 読み込み前にメモリへ蓄積された分を優先してマージし、読み込み前の削除を反映する
        cachedData = mergeLoadedResume(parsed, cachedData, pendingClears);
      }
      canPersist = true;
    } catch (e) {
      console.error('Failed to load lesson resume data:', e);
      // 再試行可能にする: isLoaded は立てず、次回の ensureLoaded() で読み込みをやり直す
      // (canPersist は false のまま = 既存ファイルを保護する)
      loadPromise = null;
      return;
    }
    pendingClears.clear();
    isLoaded = true;
    flushToDisk();
  })();
  return loadPromise;
}

function ensureLoaded() {
  if (!isLoaded) void loadAsync();
}

function updateData(next: ResumeData) {
  cachedData = next;
  notify();
  if (canPersist) flushToDisk();
}

/** 再開位置 (0 始点の文インデックス)。保存されていない / 文 0 なら null */
export function getLessonResumePosition(lessonId: string): number | null {
  ensureLoaded();
  const v = cachedData[lessonId];
  return typeof v === 'number' && v >= 1 ? v : null;
}

/**
 * 最終再生文位置を保存する。文 0 (先頭) は「再開位置なし」なので保存しない
 * (クリア扱い。読み込み前なら読み込み後に反映する)
 */
export function saveLessonResumePosition(lessonId: string, sentenceIndex: number) {
  ensureLoaded();
  if (!lessonId) return;
  const idx = normalizeResumeIndex(sentenceIndex);
  if (idx === null) {
    clearLessonResumePosition(lessonId);
    return;
  }
  // この位置で再開するため、読み込み前に溜まった削除は取り消す
  pendingClears.delete(lessonId);
  // 同値 (changed: false) は再書き込みも通知もしない
  const { data, changed } = applyResumeSave(cachedData, lessonId, idx);
  if (changed) updateData(data);
}

export function clearLessonResumePosition(lessonId: string) {
  ensureLoaded();
  if (!canPersist) pendingClears.add(lessonId);
  const { data, changed } = applyResumeClear(cachedData, lessonId);
  if (changed) updateData(data);
}

function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLessonResumePosition(lessonId: string): number | null {
  const getSnapshot = useCallback(() => getLessonResumePosition(lessonId), [lessonId]);
  // getSnapshot は毎回新しい関数を作らない (useSyncExternalStore の要件)
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => null
  );
}

/** 全レッスンの再開位置一覧 (リスト項目ごとにフックを呼べない画面用) */
export function useLessonResumeData(): Readonly<Record<string, number>> {
  return useSyncExternalStore(subscribe, () => cachedData, () => ({}));
}

/** ホーム導線の共通ヘルパー。選択フロー本体は core の純関数で、ここでは計測 (logEvent) を注入する */
export function openLessonWithResume(params: OpenLessonWithResumeParams): void {
  openLessonWithResumeCore({ ...params, onEvent: logEvent });
}
