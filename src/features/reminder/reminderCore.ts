/**
 * 学習リマインダー (Issue #92) の純ロジック。
 *
 * - 端末内ローカル通知のみ。毎日 1 本を指定時刻に予約し、外部サーバーへの送信や
 *   プッシュトークンの収集は行わない。
 * - 設定の保存・通知の予約・許可ダイアログなどの副作用は一切ここに置かず、
 *   `ReminderGateway` (呼び出し側が注入) と `emit` (計測) を通して行う。
 *   これにより node --test で許可フローと予約・取消の追随を固定できる
 *   (`scripts/tests/reminderCore.test.mjs`)。
 * - expo / React に依存しない (Node の型ストリッピングで直接 import できる形)。
 * - 計測イベントの定義は docs/metrics.md (`reminder_*`) が正。
 */

export type ReminderSource = 'onboarding' | 'settings';

export type ReminderPermissionStatus = 'granted' | 'denied' | 'undetermined';

export interface ReminderTime {
  /** 0–23 */
  hour: number;
  /** 0–59 */
  minute: number;
}

export interface ReminderSettings extends ReminderTime {
  enabled: boolean;
}

export type ReminderEventName =
  | 'reminder_primer_accepted'
  | 'reminder_permission_result'
  | 'reminder_enabled'
  | 'reminder_time_changed'
  | 'reminder_disabled';

export interface ReminderEvent {
  name: ReminderEventName;
  params: Record<string, string | number | boolean>;
}

/** 予約した通知につける識別子 (種類は 1 つだけなので固定) */
export const REMINDER_IDENTIFIER = 'daily-lesson-reminder';

/** 既定の時刻 (ユーザーが選ぶ前の初期値) */
export const DEFAULT_REMINDER_TIME: ReminderTime = { hour: 20, minute: 0 };

/** 時刻ピッカーで選べる分 (15 分刻み) */
export const REMINDER_MINUTE_OPTIONS = [0, 15, 30, 45] as const;
/** 時刻ピッカーで選べる時 (朝 6 時 → 翌 5 時の順。既定の 20 時が初期表示に入る) */
export const REMINDER_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => (i + 6) % 24);

/** 時刻を 2 桁表記に正規化する (不正値は 0 に丸める) */
export function normalizeTime(hour: unknown, minute: unknown): ReminderTime {
  const h = typeof hour === 'number' && Number.isFinite(hour) ? Math.floor(hour) : 0;
  const m = typeof minute === 'number' && Number.isFinite(minute) ? Math.floor(minute) : 0;
  return { hour: Math.min(Math.max(h, 0), 23), minute: Math.min(Math.max(m, 0), 59) };
}

/** 保存済み JSON から設定を復元する。形が不正なら null (呼び出し側は既定値を使う) */
export function parseReminderSettings(raw: unknown): ReminderSettings | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const r = raw as Partial<Record<keyof ReminderSettings, unknown>>;
  if (typeof r.enabled !== 'boolean') return null;
  if (typeof r.hour !== 'number' || typeof r.minute !== 'number') return null;
  const time = normalizeTime(r.hour, r.minute);
  return { enabled: r.enabled, ...time };
}

export function timeEquals(a: ReminderTime | null | undefined, b: ReminderTime | null | undefined) {
  if (!a || !b) return false;
  return a.hour === b.hour && a.minute === b.minute;
}

/** "20:00" 形式 (画面表示と計測には使わない。計測は hour / minute を分けて送る) */
export function formatReminderTime(time: ReminderTime): string {
  const t = normalizeTime(time.hour, time.minute);
  return `${String(t.hour).padStart(2, '0')}:${String(t.minute).padStart(2, '0')}`;
}

export function isReminderEnabled(settings: ReminderSettings | null | undefined): boolean {
  return settings?.enabled === true;
}

// ---------------------------------------------------------------------------
// 許可フロー
// ---------------------------------------------------------------------------

export type ReminderPermissionStep =
  /** ソフトプライマー (説明) をまだ表示していない。ここで OS ダイアログは出さない */
  | 'show_primer'
  /** プライマー済み・未許可 → OS の許可ダイアログを出してよい */
  | 'request_permission'
  /** 既に許可済み → ダイアログなしで予約してよい */
  | 'schedule_direct'
  /** 許可を拒否されている → OS の設定アプリへの誘導を示す (クラッシュさせない) */
  | 'guide_to_os_settings';

/**
 * 次に進んでよい手順を決める。
 * プライマーを経ていない (`primerAccepted = false`) 場合は、許可状態にかかわらず
 * 必ず 'show_primer' になる (= OS ダイアログが直接出る経路が無い)。
 */
export function nextPermissionStep(
  primerAccepted: boolean,
  status: ReminderPermissionStatus
): ReminderPermissionStep {
  if (!primerAccepted) return 'show_primer';
  if (status === 'undetermined') return 'request_permission';
  if (status === 'granted') return 'schedule_direct';
  return 'guide_to_os_settings';
}

// ---------------------------------------------------------------------------
// 予約・取消の追随
// ---------------------------------------------------------------------------

export type ReminderOp =
  | { type: 'cancel_all' }
  | { type: 'schedule'; identifier: string; time: ReminderTime };

/**
 * 設定の前後から、予約に対して行うべき操作を決める。
 * - ON → OFF: 全取消
 * - 時刻変更 (ON のまま): 旧予約を消してから新時刻で予約し直す (旧予約を残さない)
 * - OFF → ON: 予約
 * - 同じ時刻のまま: 何もしない (予約済みと分かっている場合のみ)
 */
export function resolveScheduleOps(
  prev: ReminderSettings | null,
  scheduledTime: ReminderTime | null,
  next: ReminderSettings | null
): ReminderOp[] {
  if (isReminderEnabled(next)) {
    if (isReminderEnabled(prev) && scheduledTime && timeEquals(scheduledTime, next)) return [];
    return [
      { type: 'cancel_all' },
      { type: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: next!.hour, minute: next!.minute } },
    ];
  }
  if (isReminderEnabled(prev)) return [{ type: 'cancel_all' }];
  return [];
}

/** 設定の前後から発火する計測イベントを決める (予約が成功したあとに emit する) */
export function resolveChangeEvents(
  prev: ReminderSettings | null,
  next: ReminderSettings | null,
  source: ReminderSource
): ReminderEvent[] {
  const prevOn = isReminderEnabled(prev);
  const nextOn = isReminderEnabled(next);
  if (!nextOn) {
    return prevOn ? [{ name: 'reminder_disabled', params: { source } }] : [];
  }
  if (!prevOn || !timeEquals(prev, next)) {
    return [
      {
        name: prevOn ? 'reminder_time_changed' : 'reminder_enabled',
        params: { hour: next!.hour, minute: next!.minute, source },
      },
    ];
  }
  return [];
}

// ---------------------------------------------------------------------------
// 依存の注入口と実行フロー
// ---------------------------------------------------------------------------

/** 通知 API の抽象。本実装は reminderStore.ts が expo-notifications で組み立てる */
export interface ReminderGateway {
  getPermissionStatusAsync(): Promise<ReminderPermissionStatus>;
  requestPermissionAsync(): Promise<ReminderPermissionStatus>;
  cancelAllScheduledNotificationsAsync(): Promise<void>;
  /** 予約して通知識別子を返す */
  scheduleDailyNotificationAsync(identifier: string, time: ReminderTime): Promise<string>;
}

export type ReminderEventSink = (event: ReminderEvent) => void;

async function applyOps(gateway: ReminderGateway, ops: ReminderOp[]): Promise<void> {
  for (const op of ops) {
    if (op.type === 'cancel_all') {
      await gateway.cancelAllScheduledNotificationsAsync();
    } else {
      await gateway.scheduleDailyNotificationAsync(op.identifier, op.time);
    }
  }
}

export interface ReminderEnableDeps {
  gateway: ReminderGateway;
  /** プライマー (「設定した時刻にお知らせします」) を表示し、ユーザーが了としたか */
  primerAccepted: boolean;
  current: ReminderSettings | null;
  scheduledTime: ReminderTime | null;
  time: ReminderTime;
  source: ReminderSource;
  emit: ReminderEventSink;
  /** 許可状態の取得に失敗したとき (ダイアログは未許可として続行する)。記録は呼び出し側が担う */
  onError?: (error: unknown) => void;
}

export type ReminderEnableOutcome =
  | { step: 'show_primer'; settings: ReminderSettings | null }
  | { step: 'guide_to_os_settings'; settings: ReminderSettings | null }
  | { step: 'error'; settings: ReminderSettings | null }
  | { step: 'scheduled'; settings: ReminderSettings; status: ReminderPermissionStatus };

/**
 * リマインダーを ON にする一連の流れ。
 * 1. プライマーを経ていなければ何もせず 'show_primer' を返す (OS ダイアログは出さない)
 * 2. 未許可なら OS の許可ダイアログ → 結果を計測。拒否なら設定を変えず 'guide_to_os_settings'
 * 3. 許可済みなら予約 → 設定を確定 → `reminder_enabled` / `reminder_time_changed` を計測
 * どの失敗も例外を投げない (クラッシュさせない)。
 */
export async function runReminderEnable(deps: ReminderEnableDeps): Promise<ReminderEnableOutcome> {
  const { gateway, current } = deps;
  const next: ReminderSettings = { enabled: true, ...normalizeTime(deps.time.hour, deps.time.minute) };

  // 1. プライマーを経ていなければ、ここで終わる (許可状態すら聞かない)
  if (!deps.primerAccepted) {
    return { step: 'show_primer', settings: current };
  }
  deps.emit({ name: 'reminder_primer_accepted', params: { source: deps.source } });

  // 2. 現在の許可状態を確認し、未許可のときだけ OS のダイアログを出す
  let status: ReminderPermissionStatus;
  try {
    status = await gateway.getPermissionStatusAsync();
  } catch (e) {
    deps.onError?.(e);
    status = 'undetermined';
  }
  const step = nextPermissionStep(true, status);
  if (step === 'request_permission') {
    try {
      status = await gateway.requestPermissionAsync();
    } catch {
      return { step: 'error', settings: current };
    }
    deps.emit({
      name: 'reminder_permission_result',
      params: { result: status === 'granted' ? 'granted' : 'denied' },
    });
  }

  if (status !== 'granted') {
    return { step: 'guide_to_os_settings', settings: current };
  }

  const ops = resolveScheduleOps(current, deps.scheduledTime, next);
  try {
    await applyOps(gateway, ops);
  } catch {
    return { step: 'error', settings: current };
  }
  for (const event of resolveChangeEvents(current, next, deps.source)) deps.emit(event);
  return { step: 'scheduled', settings: next, status };
}

export interface ReminderChangeDeps {
  gateway: ReminderGateway;
  current: ReminderSettings;
  scheduledTime: ReminderTime | null;
  /** 変更後の設定。null / enabled:false は OFF (= 全取消) */
  next: ReminderSettings | null;
  source: ReminderSource;
  emit: ReminderEventSink;
}

export type ReminderChangeOutcome =
  | { ok: true; settings: ReminderSettings | null; ops: ReminderOp[] }
  | { ok: false; settings: ReminderSettings; ops: [] };

/**
 * ON のままの時刻変更と OFF を通知の予約へ反映する (許可ダイアログは出さない)。
 * 予約に失敗したら設定を変えず ok:false を返す。
 */
export async function runReminderChange(deps: ReminderChangeDeps): Promise<ReminderChangeOutcome> {
  const next = isReminderEnabled(deps.next) ? deps.next! : null;
  const ops = resolveScheduleOps(deps.current, deps.scheduledTime, next);
  try {
    await applyOps(deps.gateway, ops);
  } catch {
    // 取消しのあとの再予約に失敗したら、旧時刻の予約を復元して「ON なのに通知が無い」状態を避ける
    if (next && deps.scheduledTime && timeEquals(deps.current, deps.scheduledTime)) {
      try {
        await applyOps(deps.gateway, [
          { type: 'schedule', identifier: REMINDER_IDENTIFIER, time: deps.scheduledTime },
        ]);
      } catch {
        // 復元も失敗した場合は設定を前のまま保つ (次回起動時の再同期で予約を作り直す)
      }
    }
    return { ok: false, settings: deps.current, ops: [] };
  }
  for (const event of resolveChangeEvents(deps.current, next, deps.source)) deps.emit(event);
  return { ok: true, settings: next, ops };
}
