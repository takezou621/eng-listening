import { Paths, File } from 'expo-file-system';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Linking } from 'react-native';

import { logEvent } from '../analytics/analyticsStore';
import { recordError } from '../analytics/crash';
import {
  DEFAULT_REMINDER_TIME,
  normalizeTime,
  parseReminderSettings,
  runReminderChange,
  runReminderEnable,
  type ReminderEnableOutcome,
  type ReminderChangeOutcome,
  type ReminderEvent,
  type ReminderEventName,
  type ReminderGateway,
  type ReminderPermissionStatus,
  type ReminderSettings,
  type ReminderSource,
  type ReminderTime,
} from './reminderCore';

/**
 * 学習リマインダー (Issue #92) の永続化ストアと通知 API の接続。
 *
 * - 設定は端末内の JSON (`reminder-data.json`) に保存する。外部送信はしない。
 * - 通知は端末内ローカル通知のみ (expo-notifications)。リモートプッシュの
 *   トークン取得は行わない。
 * - フローの判断はすべて reminderCore.ts (純ロジック) に委譲し、ここは
 *   永続化・gateway の実装・計測の注入だけを担う。
 */

const STORAGE_FILE = new File(Paths.document, 'reminder-data.json');

const DISABLED: ReminderSettings = { enabled: false, ...DEFAULT_REMINDER_TIME };

let cached: ReminderSettings = { ...DISABLED };
/** 現在 OS に予約されている時刻 (予約が無ければ null) */
let scheduledTime: ReminderTime | null = null;
let loadPromise: Promise<void> | null = null;
let isLoaded = false;
let canPersist = false;
let saveQueue: Promise<void> = Promise.resolve();
const listeners = new Set<() => void>();

type NotificationsModule = typeof import('expo-notifications');

let cachedModule: NotificationsModule | null | undefined;

/** ネイティブ未リンク環境でも読み込み自体で落とさないよう遅延 require する (ga4.ts と同じ方式) */
function loadNotifications(): NotificationsModule | null {
  if (cachedModule !== undefined) return cachedModule;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    cachedModule = require('expo-notifications') as NotificationsModule;
  } catch (e) {
    recordError(e, 'reminder_module_unavailable');
    cachedModule = null;
  }
  return cachedModule;
}

function notify() {
  for (const listener of listeners) listener();
}

function flushToDisk() {
  saveQueue = saveQueue.then(async () => {
    if (!canPersist) return;
    try {
      await STORAGE_FILE.write(JSON.stringify(cached));
    } catch (e) {
      recordError(e, 'reminder_flush_failed');
    }
  });
}

function setCached(next: ReminderSettings) {
  cached = { ...next };
  notify();
  flushToDisk();
}

/** expo-notifications を ReminderGateway の形に合わせる (ネイティブモジュールが無くても落とさない) */
export const reminderGateway: ReminderGateway = {
  async getPermissionStatusAsync() {
    const Notifications = loadNotifications();
    if (!Notifications) throw new Error('expo-notifications unavailable');
    const status = await Notifications.getPermissionsAsync();
    if (status.granted) return 'granted';
    return status.status === 'undetermined' ? 'undetermined' : 'denied';
  },
  async requestPermissionAsync() {
    const Notifications = loadNotifications();
    if (!Notifications) throw new Error('expo-notifications unavailable');
    const status = await Notifications.requestPermissionsAsync();
    return status.granted ? 'granted' : 'denied';
  },
  async cancelAllScheduledNotificationsAsync() {
    const Notifications = loadNotifications();
    if (!Notifications) throw new Error('expo-notifications unavailable');
    await Notifications.cancelAllScheduledNotificationsAsync();
    scheduledTime = null;
  },
  async scheduleDailyNotificationAsync(identifier: string, time: ReminderTime) {
    const Notifications = loadNotifications();
    if (!Notifications) throw new Error('expo-notifications unavailable');
    const id = await Notifications.scheduleNotificationAsync({
      identifier,
      content: {
        title: '今日の英語リスニング、はじめましょう',
        body: '数分で終わる「今日の1本」を用意しています。開いて聞き取りをすすめましょう。',
        sound: true,
      },
      // DAILY は iOS / Android 両方で使える毎日繰り返し (iOS では UNCalendarNotificationTrigger(repeats) に変換される)
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: time.hour,
        minute: time.minute,
      },
    });
    scheduledTime = { ...time };
    return id;
  },
};

function emit(name: ReminderEventName, params: Record<string, string | number | boolean>) {
  logEvent(name, params);
}

/** 読み込みは 1 回だけ。失敗時は再試行可能にし、既存ファイルを保護する */
function loadAsync(): Promise<void> {
  if (loadPromise) return loadPromise;
  const pending: Promise<void> = (async () => {
    try {
      if (STORAGE_FILE.exists) {
        cached = parseReminderSettings(JSON.parse(await STORAGE_FILE.text())) ?? { ...DISABLED };
      }
      canPersist = true;
    } catch (e) {
      recordError(e, 'reminder_load_failed');
      // 設定内容が不明なまま予約は触らない (一時的な I/O エラーで有効な予約を消さない)
      return;
    }
    isLoaded = true;
    notify();
    flushToDisk();
    // 起動時に OS 側の予約を保存済み設定と一致させる (予約の消失・残留を補う)。
    // 読み込み完了までに終え、以後の操作と交錯させない
    await enqueue(syncScheduleAsync);
  })();
  loadPromise = pending;
  if (!isLoaded) {
    // 読み込みに失敗したときは再試行可能にする (失敗済みの Promise を残さない)
    void pending.finally(() => {
      if (loadPromise === pending && !isLoaded) loadPromise = null;
    });
  }
  return pending;
}

/** 通知への操作を直列化する (時刻チップの連打・トグルとの並行で予約が食い違わないように) */
let opQueue: Promise<unknown> = Promise.resolve();
function enqueue<T>(op: () => Promise<T>): Promise<T> {
  const run = opQueue.then(op, op);
  opQueue = run.catch(() => {});
  return run;
}

/** 保存済み設定どおりに OS の予約を作り直す (OFF なら全取消。未許可なら予約しない) */
async function syncScheduleAsync(): Promise<void> {
  try {
    const saved: ReminderSettings | null = cached.enabled ? cached : null;
    if (!saved) {
      await reminderGateway.cancelAllScheduledNotificationsAsync();
      return;
    }
    if ((await reminderGateway.getPermissionStatusAsync()) !== 'granted') {
      // OS 側で通知が拒否されている場合は予約を作らない (予約が残っていれば消す)
      await reminderGateway.cancelAllScheduledNotificationsAsync();
      return;
    }
    const outcome = await applyChange(saved, 'settings', () => {});
    if (!outcome.ok) recordError(new Error('reminder sync failed'), 'reminder_sync_failed');
  } catch (e) {
    recordError(e, 'reminder_sync_failed');
  }
}

async function applyChange(
  next: ReminderSettings | null,
  source: ReminderSource,
  emit: (event: ReminderEvent) => void
): Promise<ReminderChangeOutcome> {
  const outcome = await runReminderChange({
    gateway: reminderGateway,
    current: { ...cached },
    scheduledTime,
    next,
    source,
    emit,
  });
  if (outcome.ok) {
    setCached(outcome.settings ?? { ...DISABLED, hour: cached.hour, minute: cached.minute });
  }
  return outcome;
}

export async function loadReminderSettingsAsync(): Promise<void> {
  await loadAsync();
}

export function useReminderSettings(): ReminderSettings {
  const [settings, setSettings] = useState(cached);
  useEffect(() => {
    if (!isLoaded) void loadAsync();
    const listener = () => setSettings(cached);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return settings;
}

/** 画面表示用に現在の許可状態を返す (失敗時は 'undetermined' 扱いで落とさない) */
export async function getReminderPermissionStatusAsync(): Promise<ReminderPermissionStatus> {
  try {
    return await reminderGateway.getPermissionStatusAsync();
  } catch (e) {
    recordError(e, 'reminder_status_failed');
    return 'undetermined';
  }
}

export async function enableReminderAsync(deps: {
  time: ReminderTime;
  source: ReminderSource;
}): Promise<ReminderEnableOutcome> {
  await loadAsync();
  return enqueue(async () => {
    const outcome = await runReminderEnable({
      gateway: reminderGateway,
      primerAccepted: true,
      current: { ...cached },
      scheduledTime,
      time: deps.time,
      source: deps.source,
      emit: (event) => emit(event.name, event.params),
      onError: (e) => recordError(e, 'reminder_status_failed'),
    });
    if (outcome.step === 'scheduled') setCached(outcome.settings);
    else if (outcome.step === 'error')
      recordError(new Error('reminder enable failed'), 'reminder_enable_failed');
    return outcome;
  });
}

/** 時刻変更 (ON のまま) と OFF を反映する。失敗したら false を返し設定は前のまま */
export async function updateReminderAsync(deps: {
  next: ReminderSettings | null;
  source: ReminderSource;
}): Promise<boolean> {
  await loadAsync();
  const outcome = await enqueue(async () => {
    // 予約を伴う変更は、OS 側で許可が剥奪されていないかを先に確認する
    if (deps.next?.enabled && (await getReminderPermissionStatusAsync()) !== 'granted') {
      return false;
    }
    return (await applyChange(deps.next, deps.source, (event) => emit(event.name, event.params))).ok;
  });
  if (!outcome) recordError(new Error('reminder update failed'), 'reminder_update_failed');
  return outcome;
}

/** 許可拒否時に OS の設定アプリへ誘導する (開けなくても落とさない) */
export async function openReminderOsSettingsAsync(source: ReminderSource): Promise<void> {
  logEvent('reminder_os_settings_tapped', { source });
  try {
    await Linking.openSettings();
  } catch (e) {
    recordError(e, 'reminder_open_settings_failed');
  }
}

/**
 * フック: 画面表示用の許可状態と読み直し関数。
 * OS の設定から戻ったとき (active) に自動で読み直す。許可ダイアログの結果をすぐ画面へ
 * 反映したいときは返り値の refresh を呼ぶ。
 */
export function useReminderPermissionStatus(): {
  status: ReminderPermissionStatus;
  refresh: () => void;
} {
  const [status, setStatus] = useState<ReminderPermissionStatus>('undetermined');
  const refreshRef = useRef<() => void>(() => {});
  useEffect(() => {
    let alive = true;
    refreshRef.current = () => {
      void getReminderPermissionStatusAsync().then((s) => {
        if (alive) setStatus(s);
        // 設定アプリで許可を戻してきた場合は、ON の設定に予約を追従させる
        if (s === 'granted' && cached.enabled) void enqueue(syncScheduleAsync);
      });
    };
    refreshRef.current();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshRef.current();
    });
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  const refresh = useCallback(() => refreshRef.current(), []);
  return { status, refresh };
}

/** フック: 画面から使いやすい形にまとめたもの */
export function useReminderActions() {
  const enable = useCallback(
    (time: ReminderTime, source: ReminderSource) =>
      enableReminderAsync({ time: normalizeTime(time.hour, time.minute), source }),
    []
  );
  const update = useCallback(
    (next: ReminderSettings | null, source: ReminderSource) => updateReminderAsync({ next, source }),
    []
  );
  const openOsSettings = useCallback(
    (source: ReminderSource) => openReminderOsSettingsAsync(source),
    []
  );
  return { enable, update, openOsSettings };
}
