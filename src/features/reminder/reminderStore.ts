import { Paths, File } from 'expo-file-system';
import { useCallback, useEffect, useState } from 'react';
import { Linking } from 'react-native';
import * as Notifications from 'expo-notifications';

import { logEvent } from '../analytics/analyticsStore';
import { recordError } from '../analytics/crash';
import {
  DEFAULT_REMINDER_TIME,
  normalizeTime,
  parseReminderSettings,
  runReminderChange,
  runReminderEnable,
  type ReminderEnableOutcome,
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
    const status = await Notifications.getPermissionsAsync();
    if (status.granted) return 'granted';
    return status.status === 'undetermined' ? 'undetermined' : 'denied';
  },
  async requestPermissionAsync() {
    const status = await Notifications.requestPermissionsAsync();
    return status.granted ? 'granted' : 'denied';
  },
  async cancelAllScheduledNotificationsAsync() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    scheduledTime = null;
  },
  async scheduleDailyNotificationAsync(identifier: string, time: ReminderTime) {
    const id = await Notifications.scheduleNotificationAsync({
      identifier,
      content: {
        title: '今日の英語リスニング、はじめましょう',
        body: '数分で終わる「今日の1本」を用意しています。開いて聞き取りをすすめましょう。',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        hour: time.hour,
        minute: time.minute,
        repeats: true,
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
  loadPromise = (async () => {
    try {
      if (STORAGE_FILE.exists) {
        cached = parseReminderSettings(JSON.parse(await STORAGE_FILE.text())) ?? { ...DISABLED };
      }
      canPersist = true;
    } catch (e) {
      recordError(e, 'reminder_load_failed');
      loadPromise = null;
      return;
    }
    isLoaded = true;
    notify();
    flushToDisk();
    // 起動時に OS 側の予約を保存済み設定と一致させる (再インストール直後や予約の消失を補う)
    void syncScheduleAsync();
  })();
  return loadPromise;
}

/** 保存済み設定どおりに OS の予約を作り直す (OFF なら全取消) */
async function syncScheduleAsync(): Promise<void> {
  const saved: ReminderSettings | null = cached.enabled ? cached : null;
  const outcome = await runReminderChange({
    gateway: reminderGateway,
    current: cached,
    scheduledTime: null,
    next: saved,
    source: 'settings',
    emit: () => {}, // 起動時の再同期は計測に含めない
  });
  if (!outcome.ok) recordError(new Error('reminder sync failed'), 'reminder_sync_failed');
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
  const outcome = await runReminderEnable({
    gateway: reminderGateway,
    primerAccepted: true,
    current: { ...cached },
    scheduledTime,
    time: deps.time,
    source: deps.source,
    emit: (event) => emit(event.name, event.params),
  });
  if (outcome.step === 'scheduled') setCached(outcome.settings);
  else if (outcome.step === 'error') recordError(new Error('reminder enable failed'), 'reminder_enable_failed');
  return outcome;
}

/** 時刻変更 (ON のまま) と OFF を反映する。失敗したら false を返し設定は前のまま */
export async function updateReminderAsync(deps: {
  next: ReminderSettings | null;
  source: ReminderSource;
}): Promise<boolean> {
  await loadAsync();
  const outcome = await runReminderChange({
    gateway: reminderGateway,
    current: cached,
    scheduledTime,
    next: deps.next,
    source: deps.source,
    emit: (event) => emit(event.name, event.params),
  });
  if (!outcome.ok) {
    recordError(new Error('reminder update failed'), 'reminder_update_failed');
    return false;
  }
  setCached(outcome.settings ?? { ...DISABLED, hour: cached.hour, minute: cached.minute });
  return true;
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
