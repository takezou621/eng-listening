// 実行: node --test scripts/tests/reminderCore.test.mjs
// 学習リマインダー通知 (Issue #92) の純ロジックを固定する。
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  DEFAULT_REMINDER_TIME,
  REMINDER_IDENTIFIER,
  formatReminderTime,
  isReminderEnabled,
  nextPermissionStep,
  normalizeTime,
  parseReminderSettings,
  resolveChangeEvents,
  resolveScheduleOps,
  runReminderChange,
  runReminderEnable,
  timeEquals,
} from '../../src/features/reminder/reminderCore.ts';

/** 通知 API の記録スタブ。calls には呼ばれた順に {op, args} が入る */
function makeGateway({ status = 'undetermined', requestResult = 'granted', fail = null } = {}) {
  const calls = [];
  const settings = { status, requestResult, fail };
  return {
    calls,
    settings,
    async getPermissionStatusAsync() {
      calls.push({ op: 'getStatus' });
      if (settings.fail === 'getStatus') throw new Error('boom');
      return settings.status;
    },
    async requestPermissionAsync() {
      calls.push({ op: 'request' });
      if (settings.fail === 'request') throw new Error('boom');
      return settings.requestResult;
    },
    async cancelAllScheduledNotificationsAsync() {
      calls.push({ op: 'cancelAll' });
      if (settings.fail === 'cancelAll') throw new Error('boom');
    },
    async scheduleDailyNotificationAsync(identifier, time) {
      calls.push({ op: 'schedule', identifier, time: { ...time } });
      if (settings.fail === 'schedule') throw new Error('boom');
      return identifier;
    },
  };
}

const ops = (calls) => calls.filter((c) => c.op === 'cancelAll' || c.op === 'schedule');
const names = (events) => events.map((e) => e.name);

// --- 時刻・設定の正規化 -----------------------------------------------------

test('normalizeTime: 端数を切り捨て、範囲外は 0–23 / 0–59 に丸める', () => {
  assert.deepEqual(normalizeTime(20, 30), { hour: 20, minute: 30 });
  assert.deepEqual(normalizeTime(20.9, 59.9), { hour: 20, minute: 59 });
  assert.deepEqual(normalizeTime(24, 60), { hour: 23, minute: 59 });
  assert.deepEqual(normalizeTime(-1, -5), { hour: 0, minute: 0 });
  assert.deepEqual(normalizeTime('9', NaN), { hour: 0, minute: 0 });
  assert.deepEqual(DEFAULT_REMINDER_TIME, { hour: 20, minute: 0 });
});

test('formatReminderTime / timeEquals', () => {
  assert.equal(formatReminderTime({ hour: 7, minute: 5 }), '07:05');
  assert.equal(formatReminderTime({ hour: 23, minute: 45 }), '23:45');
  assert.equal(timeEquals({ hour: 7, minute: 5 }, { hour: 7, minute: 5 }), true);
  assert.equal(timeEquals({ hour: 7, minute: 5 }, { hour: 7, minute: 15 }), false);
  assert.equal(timeEquals(null, { hour: 7, minute: 5 }), false);
});

test('parseReminderSettings: 正常な保存値だけを受け付け、不正値は null', () => {
  assert.deepEqual(parseReminderSettings({ enabled: true, hour: 20, minute: 0 }), {
    enabled: true,
    hour: 20,
    minute: 0,
  });
  assert.equal(parseReminderSettings({ enabled: 'yes', hour: 20, minute: 0 }), null);
  assert.equal(parseReminderSettings({ enabled: true, hour: '20', minute: 0 }), null);
  assert.equal(parseReminderSettings({ enabled: true }), null);
  assert.equal(parseReminderSettings(null), null);
  assert.equal(parseReminderSettings([true, 20, 0]), null);
  assert.equal(parseReminderSettings('x'), null);
  // 値の範囲は正規化して救う
  assert.deepEqual(parseReminderSettings({ enabled: false, hour: 99, minute: -1 }), {
    enabled: false,
    hour: 23,
    minute: 0,
  });
  assert.equal(isReminderEnabled(null), false);
  assert.equal(isReminderEnabled({ enabled: false, hour: 1, minute: 2 }), false);
});

// --- 許可フロー (ソフトプライマー) ------------------------------------------

test('nextPermissionStep: プライマーを経ていなければ許可状態にかかわらず show_primer', () => {
  for (const status of ['undetermined', 'granted', 'denied']) {
    assert.equal(nextPermissionStep(false, status), 'show_primer');
  }
});

test('nextPermissionStep: プライマー後は許可状態で分岐する', () => {
  assert.equal(nextPermissionStep(true, 'undetermined'), 'request_permission');
  assert.equal(nextPermissionStep(true, 'granted'), 'schedule_direct');
  assert.equal(nextPermissionStep(true, 'denied'), 'guide_to_os_settings');
});

test('runReminderEnable: プライマー未了では通知 API を一切呼ばず設定も変えない', async () => {
  const gateway = makeGateway();
  const events = [];
  const current = { enabled: false, hour: 20, minute: 0 };
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: false,
    current,
    scheduledTime: null,
    time: { hour: 8, minute: 30 },
    source: 'onboarding',
    emit: (e) => events.push(e),
  });
  assert.equal(outcome.step, 'show_primer');
  assert.equal(outcome.settings, current);
  assert.deepEqual(gateway.calls, []);
  assert.deepEqual(events, []);
});

test('runReminderEnable: 未許可 → プライマー了 → OS ダイアログ → 許可 → 予約 の順', async () => {
  const gateway = makeGateway({ status: 'undetermined', requestResult: 'granted' });
  const events = [];
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: true,
    current: null,
    scheduledTime: null,
    time: { hour: 8, minute: 30 },
    source: 'onboarding',
    emit: (e) => events.push(e),
  });
  assert.equal(outcome.step, 'scheduled');
  assert.deepEqual(outcome.settings, { enabled: true, hour: 8, minute: 30 });
  assert.deepEqual(gateway.calls, [
    { op: 'getStatus' },
    { op: 'request' },
    { op: 'cancelAll' },
    { op: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 8, minute: 30 } },
  ]);
  assert.deepEqual(events, [
    { name: 'reminder_primer_accepted', params: { source: 'onboarding' } },
    { name: 'reminder_permission_result', params: { result: 'granted' } },
    { name: 'reminder_enabled', params: { hour: 8, minute: 30, source: 'onboarding' } },
  ]);
});

test('runReminderEnable: 既に許可済みなら OS ダイアログを出さず予約だけする', async () => {
  const gateway = makeGateway({ status: 'granted' });
  const events = [];
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: true,
    current: null,
    scheduledTime: null,
    time: { hour: 21, minute: 0 },
    source: 'settings',
    emit: (e) => events.push(e),
  });
  assert.equal(outcome.step, 'scheduled');
  assert.equal(outcome.status, 'granted');
  assert.deepEqual(
    gateway.calls.map((c) => c.op),
    ['getStatus', 'cancelAll', 'schedule']
  );
  // ダイアログが出なかったので permission_result は発火しない (primer_accepted は発火する)
  assert.deepEqual(names(events), ['reminder_primer_accepted', 'reminder_enabled']);
  assert.deepEqual(events[1].params, { hour: 21, minute: 0, source: 'settings' });
  assert.deepEqual(events[0].params, { hour: 21, minute: 0, source: 'settings' });
});

test('runReminderEnable: 拒否されたら予約せず設定を変えず OS 設定への誘導を返す', async () => {
  const gateway = makeGateway({ status: 'undetermined', requestResult: 'denied' });
  const events = [];
  const current = { enabled: false, hour: 20, minute: 0 };
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: true,
    current,
    scheduledTime: null,
    time: { hour: 8, minute: 30 },
    source: 'settings',
    emit: (e) => events.push(e),
  });
  assert.equal(outcome.step, 'guide_to_os_settings');
  assert.equal(outcome.settings, current);
  assert.equal(ops(gateway.calls).length, 0);
  assert.deepEqual(events, [
    { name: 'reminder_primer_accepted', params: { source: 'settings' } },
    { name: 'reminder_permission_result', params: { result: 'denied' } },
  ]);
});

test('runReminderEnable: 既に拒否済みならダイアログも出さず誘導だけ', async () => {
  const gateway = makeGateway({ status: 'denied' });
  const events = [];
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: true,
    current: null,
    scheduledTime: null,
    time: { hour: 8, minute: 30 },
    source: 'settings',
    emit: (e) => events.push(e),
  });
  assert.equal(outcome.step, 'guide_to_os_settings');
  assert.deepEqual(
    gateway.calls.map((c) => c.op),
    ['getStatus']
  );
  assert.deepEqual(events, [{ name: 'reminder_primer_accepted', params: { source: 'settings' } }]);
});

test('runReminderEnable: API が例外を出しても投げず error を返す (クラッシュしない)', async () => {
  for (const fail of ['request', 'cancelAll', 'schedule']) {
    const gateway = makeGateway({ fail });
    const current = { enabled: false, hour: 20, minute: 0 };
    const outcome = await runReminderEnable({
      gateway,
      primerAccepted: true,
      current,
      scheduledTime: null,
      time: { hour: 8, minute: 30 },
      source: 'settings',
      emit: () => {},
    });
    assert.equal(outcome.step, 'error', `fail=${fail}`);
    assert.equal(outcome.settings, current, `fail=${fail}`);
  }
});

test('runReminderEnable: 許可状態の取得が失敗したら未許可として扱いダイアログへ進み、失敗は onError へ渡す', async () => {
  const gateway = makeGateway({ fail: 'getStatus', requestResult: 'granted' });
  const errors = [];
  const outcome = await runReminderEnable({
    gateway,
    primerAccepted: true,
    current: null,
    scheduledTime: null,
    time: { hour: 8, minute: 30 },
    source: 'settings',
    emit: () => {},
    onError: (e) => errors.push(e),
  });
  assert.equal(errors.length, 1);
  assert.equal(outcome.step, 'scheduled');
  assert.deepEqual(
    gateway.calls.map((c) => c.op),
    ['getStatus', 'request', 'cancelAll', 'schedule']
  );
});

// --- 予約・取消の追随 -------------------------------------------------------

test('resolveScheduleOps: OFF → ON は予約、ON → OFF は全取消', () => {
  const on = { enabled: true, hour: 20, minute: 0 };
  const off = { enabled: false, hour: 20, minute: 0 };
  assert.deepEqual(resolveScheduleOps(off, null, on), [
    { type: 'cancel_all' },
    { type: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 20, minute: 0 } },
  ]);
  assert.deepEqual(resolveScheduleOps(null, null, on)[1].type, 'schedule');
  assert.deepEqual(resolveScheduleOps(on, { hour: 20, minute: 0 }, off), [{ type: 'cancel_all' }]);
  assert.deepEqual(resolveScheduleOps(on, { hour: 20, minute: 0 }, null), [{ type: 'cancel_all' }]);
  assert.deepEqual(resolveScheduleOps(off, null, null), []);
});

test('resolveScheduleOps: 時刻変更は旧予約の取消 → 新時刻の予約 (旧予約を残さない)', () => {
  const prev = { enabled: true, hour: 20, minute: 0 };
  const next = { enabled: true, hour: 7, minute: 15 };
  const ops = resolveScheduleOps(prev, { hour: 20, minute: 0 }, next);
  assert.deepEqual(ops, [
    { type: 'cancel_all' },
    { type: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 7, minute: 15 } },
  ]);
  // 同じ時刻のまま (予約済み) なら何もしない
  assert.deepEqual(resolveScheduleOps(prev, { hour: 20, minute: 0 }, { ...prev }), []);
  // 同じ時刻でも予約が無いなら予約する
  assert.equal(resolveScheduleOps(prev, null, { ...prev })[1].type, 'schedule');
});

test('resolveChangeEvents: 有効化 / 時刻変更 / 無効化で対応するイベントを出す', () => {
  const off = { enabled: false, hour: 20, minute: 0 };
  const on20 = { enabled: true, hour: 20, minute: 0 };
  const on7 = { enabled: true, hour: 7, minute: 15 };
  assert.deepEqual(resolveChangeEvents(null, on20, 'onboarding'), [
    { name: 'reminder_enabled', params: { hour: 20, minute: 0, source: 'onboarding' } },
  ]);
  assert.deepEqual(resolveChangeEvents(off, on20, 'settings'), [
    { name: 'reminder_enabled', params: { hour: 20, minute: 0, source: 'settings' } },
  ]);
  assert.deepEqual(resolveChangeEvents(on20, on7, 'settings'), [
    { name: 'reminder_time_changed', params: { hour: 7, minute: 15, source: 'settings' } },
  ]);
  assert.deepEqual(resolveChangeEvents(on20, null, 'settings'), [
    { name: 'reminder_disabled', params: { source: 'settings' } },
  ]);
  assert.deepEqual(resolveChangeEvents(on20, off, 'onboarding'), [
    { name: 'reminder_disabled', params: { source: 'onboarding' } },
  ]);
  assert.deepEqual(resolveChangeEvents(on20, { ...on20 }, 'settings'), []);
  assert.deepEqual(resolveChangeEvents(off, null, 'settings'), []);
});

test('runReminderChange: OFF → 全取消し reminder_disabled。ON のまま時刻変更 → 取消して再予約', async () => {
  const gateway = makeGateway();
  const events = [];
  const off = await runReminderChange({
    gateway,
    current: { enabled: true, hour: 20, minute: 0 },
    scheduledTime: { hour: 20, minute: 0 },
    next: null,
    source: 'settings',
    emit: (e) => events.push(e),
  });
  assert.equal(off.ok, true);
  assert.equal(off.settings, null);
  assert.deepEqual(
    gateway.calls.map((c) => c.op),
    ['cancelAll']
  );
  assert.deepEqual(names(events), ['reminder_disabled']);

  const gateway2 = makeGateway();
  const events2 = [];
  const changed = await runReminderChange({
    gateway: gateway2,
    current: { enabled: true, hour: 20, minute: 0 },
    scheduledTime: { hour: 20, minute: 0 },
    next: { enabled: true, hour: 6, minute: 45 },
    source: 'settings',
    emit: (e) => events2.push(e),
  });
  assert.equal(changed.ok, true);
  assert.deepEqual(changed.settings, { enabled: true, hour: 6, minute: 45 });
  assert.deepEqual(gateway2.calls, [
    { op: 'cancelAll' },
    { op: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 6, minute: 45 } },
  ]);
  assert.deepEqual(names(events2), ['reminder_time_changed']);
});

test('runReminderChange: 予約・取消が失敗したら設定を前のまま保ち ok:false (投げない)', async () => {
  for (const fail of ['cancelAll', 'schedule']) {
    const gateway = makeGateway({ fail });
    const events = [];
    const outcome = await runReminderChange({
      gateway,
      current: { enabled: false, hour: 20, minute: 0 },
      scheduledTime: null,
      next: { enabled: true, hour: 20, minute: 0 },
      source: 'settings',
      emit: (e) => events.push(e),
    });
    assert.equal(outcome.ok, false, `fail=${fail}`);
    assert.deepEqual(outcome.settings, { enabled: false, hour: 20, minute: 0 });
    assert.deepEqual(outcome.ops, []);
    assert.deepEqual(events, []);
  }
});

test('runReminderChange: 時刻変更の再予約に失敗したら旧時刻の予約を復元して ok:false', async () => {
  const gateway = makeGateway();
  let attempts = 0;
  gateway.scheduleDailyNotificationAsync = async (id, time) => {
    attempts += 1;
    gateway.calls.push({ op: 'schedule', identifier: id, time: { ...time } });
    if (attempts === 1) throw new Error('boom');
    return id;
  };
  const outcome = await runReminderChange({
    gateway,
    current: { enabled: true, hour: 20, minute: 0 },
    scheduledTime: { hour: 20, minute: 0 },
    next: { enabled: true, hour: 7, minute: 0 },
    source: 'settings',
    emit: () => {},
  });
  assert.equal(outcome.ok, false);
  assert.deepEqual(outcome.settings, { enabled: true, hour: 20, minute: 0 });
  assert.equal(JSON.stringify(ops(gateway.calls)), JSON.stringify([
    { op: 'cancelAll' },
    { op: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 7, minute: 0 } },
    { op: 'schedule', identifier: REMINDER_IDENTIFIER, time: { hour: 20, minute: 0 } },
  ]));
});

test('runReminderChange: 予約済みでない失敗では復元の予約を試みない', async () => {
  const gateway = makeGateway({ fail: 'schedule' });
  const outcome = await runReminderChange({
    gateway,
    current: { enabled: false, hour: 20, minute: 0 },
    scheduledTime: null,
    next: { enabled: true, hour: 20, minute: 0 },
    source: 'settings',
    emit: () => {},
  });
  assert.equal(outcome.ok, false);
  assert.deepEqual(
    gateway.calls.filter((c) => c.op === 'schedule').length,
    1
  );
});

// --- 画面配線のソース検査 -----------------------------------------------------

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('配線: プライマーを経ずに許可ダイアログが出る経路が無い (requestPermissionAsync の呼び出し元は runReminderEnable のみ)', () => {
  const store = read('src/features/reminder/reminderStore.ts');
  const core = read('src/features/reminder/reminderCore.ts');
  const sources = [
    'src/app/onboarding.tsx',
    'src/components/ReminderSheet.tsx',
    'src/features/reminder/components/ReminderControls.tsx',
    'src/features/reminder/reminderStore.ts',
  ];
  for (const path of sources) {
    assert.equal(
      /requestPermissions?Async\s*\(/.test(read(path)),
      path.endsWith('reminderStore.ts'),
      `${path} から許可ダイアログを直接呼ばない`
    );
  }
  // gateway の requestPermissionAsync を呼ぶのは core の runReminderEnable 内だけ
  assert.equal((core.match(/gateway\.requestPermissionAsync\(\)/g) ?? []).length, 1);
  assert.match(core, /if \(!deps\.primerAccepted\) \{\s*return \{ step: 'show_primer'/);
  // store はプライマー済みとしてだけ core を呼ぶ (プライマーの表示は ReminderPrimer)
  assert.match(store, /primerAccepted: true/);
});

test('配線: 設定タブとオンボーディング最終ステップにリマインダー UI があり、拒否時の OS 設定への誘導がある', () => {
  const settings = read('src/app/(tabs)/settings.tsx');
  assert.match(settings, /毎日の学習リマインダー/);
  assert.match(settings, /<ReminderSheet /);
  const onboarding = read('src/app/onboarding.tsx');
  assert.match(onboarding, /type Phase = [^\n]*'reminder'/);
  // レッスンへ直接進む導線はオンボーディングを完了 (finish) してから遷移する
  assert.match(onboarding, /if \(lessonToOpen\) \{\s*\/\/[^\n]*\n\s*finish\(\);\n\s*router\.push\(/);
  assert.doesNotMatch(onboarding, /onFinish\(primaryLessonId\);\n\s*router\.push/);
  // レイアウトの初回マウントで予約の再同期を読み込む
  assert.match(read('src/app/_layout.tsx'), /void loadReminderSettingsAsync\(\)/);
  // OS の設定から戻ったときに許可状態を読み直す
  assert.match(read('src/features/reminder/reminderStore.ts'), /AppState\.addEventListener\('change'/);
  assert.match(onboarding, /<ReminderStep onDone=\{finish\} \/>/);
  // 再診断と deep link 検証は従来どおり直接完了
  assert.match(onboarding, /const goToReminderStep = !isRediagnosis && stepParam === undefined/);
  assert.match(onboarding, /if \(goToReminderStep\) \{\s*setPhase\('reminder'\);/);
  const controls = read('src/features/reminder/components/ReminderControls.tsx');
  assert.match(controls, /ReminderDeniedGuide/);
  assert.match(controls, /設定アプリを開く/);
  const store = read('src/features/reminder/reminderStore.ts');
  // 通知は端末内ローカルのみ (リモートプッシュのトークンは取得しない)
  assert.match(store, /SchedulableTriggerInputTypes\.DAILY/);
  assert.doesNotMatch(store, /SchedulableTriggerInputTypes\.CALENDAR/);
  assert.doesNotMatch(store, /getDevicePushTokenAsync|getExpoPushTokenAsync|registerForPushNotifications/);
  assert.match(store, /Linking\.openSettings\(\)/);
});
