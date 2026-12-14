// 実行: node --test scripts/tests/lessonResumeCore.test.mjs
// レッスン中断位置の永続化と続きから再開 (Issue #97 前半) の純ロジックを固定する (issue #169)。
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  MAX_RESUME_ENTRIES,
  applyResumeClear,
  applyResumeSave,
  buildResumeAlert,
  mergeLoadedResume,
  openLessonWithResume,
  parseResume,
  resolveLessonPath,
  resumePositionOnLeave,
  resolveResumeAction,
} from '../../src/features/player/lessonResumeCore.ts';

/** openLessonWithResume を記録するスタブで実行する。pushed / alerts / events は呼ばれた順 */
function runOpen(resumeAt) {
  const pushed = [];
  const alerts = [];
  const events = [];
  const trace = [];
  openLessonWithResume({
    lessonId: 'L',
    resumeAt,
    push: (path) => {
      trace.push('push');
      pushed.push(path);
    },
    alert: (title, message, buttons, options) => {
      trace.push('alert');
      alerts.push({ title, message, buttons, options });
    },
    onEvent: (name, params) => {
      trace.push(`event:${name}`);
      events.push({ name, params });
    },
  });
  return { pushed, alerts, events, trace };
}

const offered = (sentenceIndex) => ({
  name: 'lesson_resume_offered',
  params: { lessonId: 'L', sentenceIndex },
});
const chosen = (sentenceIndex, choice) => ({
  name: 'lesson_resume_chosen',
  params: { lessonId: 'L', sentenceIndex, choice },
});

// --- ホーム導線 (openLessonWithResume) ---

test('保存した文位置から再開: ダイアログを 1 回出し、「文 N から再開」で 1 始点の sentence を付けて遷移する', () => {
  const saved = applyResumeSave({}, 'L', 5);
  assert.deepEqual(saved.data, { L: 5 });

  const { pushed, alerts, events, trace } = runOpen(saved.data.L);
  assert.equal(alerts.length, 1);
  assert.ok(alerts[0].message.includes('文 6'));
  // 選択するまでは遷移しない
  assert.deepEqual(pushed, []);
  assert.deepEqual(events, [offered(6)]);

  const resumeButton = alerts[0].buttons.find((b) => b.text === '文 6 から再開');
  assert.ok(resumeButton);
  resumeButton.onPress();
  assert.deepEqual(pushed, ['/lesson?lesson=L&sentence=6']);
  // offered → chosen(resume) の順で届く
  assert.deepEqual(events, [offered(6), chosen(6, 'resume')]);
  // 計測 → ダイアログ表示、選択の計測 → 遷移、の前後関係 (片方だけが送られない順序入れ替えを検出する)
  assert.deepEqual(trace, ['event:lesson_resume_offered', 'alert', 'event:lesson_resume_chosen', 'push']);
});

test('ダイアログの文言・ボタンの順序と style は固定 (キャンセル → 先頭から → 文 N から再開)', () => {
  const { alerts } = runOpen(4);
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].title, '前回の続きから');
  assert.equal(alerts[0].message, 'このレッスンは文 5 まで進んでいます。どこからはじめますか？');
  assert.deepEqual(alerts[0].options, { cancelable: true });
  assert.deepEqual(
    alerts[0].buttons.map(({ text, style, onPress }) => ({
      text,
      style,
      hasOnPress: typeof onPress === 'function',
    })),
    [
      { text: 'キャンセル', style: 'cancel', hasOnPress: false },
      { text: '先頭から', style: undefined, hasOnPress: true },
      { text: '文 5 から再開', style: 'default', hasOnPress: true },
    ]
  );
});

test('「先頭から」: sentence を付けずに遷移し、chosen(restart) を記録する', () => {
  const { pushed, alerts, events } = runOpen(5);
  alerts[0].buttons.find((b) => b.text === '先頭から').onPress();
  assert.deepEqual(pushed, ['/lesson?lesson=L']);
  assert.deepEqual(events, [offered(6), chosen(6, 'restart')]);
});

test('キャンセル: 遷移せず chosen も記録しない (キャンセルボタンに onPress は無い)', () => {
  const { pushed, alerts, events } = runOpen(5);
  const cancel = alerts[0].buttons.find((b) => b.text === 'キャンセル');
  assert.equal(cancel.onPress, undefined);
  assert.deepEqual(pushed, []);
  assert.deepEqual(events, [offered(6)]);
});

test('onEvent を注入しなくても遷移は同じ (計測はストアが注入する)', () => {
  const pushed = [];
  openLessonWithResume({
    lessonId: 'L',
    resumeAt: 5,
    push: (path) => pushed.push(path),
    alert: (_title, _message, buttons) => buttons.find((b) => b.text === '先頭から').onPress(),
  });
  assert.deepEqual(pushed, ['/lesson?lesson=L']);
});

test('完了時クリア: 保存 → クリアで登録が消え、次はダイアログなしで直接開く (計測も無し)', () => {
  const saved = applyResumeSave({}, 'L', 5);
  assert.equal(resolveResumeAction('finish', false, 5), 'clear');
  const cleared = applyResumeClear(saved.data, 'L');
  assert.equal(cleared.changed, true);
  assert.deepEqual(cleared.data, {});

  const { pushed, alerts, events } = runOpen(cleared.data.L ?? null);
  assert.deepEqual(pushed, ['/lesson?lesson=L']);
  assert.equal(alerts.length, 0);
  assert.deepEqual(events, []);
});

test('完了後の再再生・文進行では再開位置に触らない (クリア済みのまま、保存も復活もしない)', () => {
  assert.equal(resolveResumeAction('sentence-change', true, 7), 'none');
  assert.equal(resolveResumeAction('leave', true, 7), 'none');
  // 完了済みでも音声終端に再到達したら (didJustFinish) 消す方に倒す
  assert.equal(resolveResumeAction('finish', true, 7), 'clear');
});

test('未完了時の文進行・離脱: 文 1 以上なら保存、文 0 / 不正値ならクリア', () => {
  for (const trigger of ['sentence-change', 'leave']) {
    assert.equal(resolveResumeAction(trigger, false, 1), 'save', trigger);
    assert.equal(resolveResumeAction(trigger, false, 12), 'save', trigger);
    assert.equal(resolveResumeAction(trigger, false), 'clear', trigger); // 既定 pos = 0
    for (const pos of [0, -1, NaN, Infinity]) {
      assert.equal(resolveResumeAction(trigger, false, pos), 'clear', `${trigger} ${String(pos)}`);
    }
  }
});

test('lesson.tsx は 3 契機とも resolveResumeAction の結果で保存 / クリアしている (完了時クリアの呼び出しを外すと落ちる)', () => {
  const src = readFileSync(new URL('../../src/app/lesson.tsx', import.meta.url), 'utf8');
  const finishBlock = src.slice(src.indexOf('if (status.didJustFinish) {'), src.indexOf('if (!lessonCompletedFiredRef.current)'));
  assert.match(finishBlock, /resolveResumeAction\('finish', [^)]*\) === 'clear'\) \{\s*clearLessonResumePosition\(lesson\.id\);/);
  // 文進行・離脱も、結果に応じて保存 / クリアを分岐している
  for (const trigger of ['sentence-change', 'leave']) {
    const call = src.indexOf(`resolveResumeAction('${trigger}'`);
    const block = src.slice(call, src.indexOf('};', call));
    assert.ok(call > 0, trigger);
    assert.match(block, /if \(action === 'save'\) \{\s*saveLessonResumePosition\(lesson\.id, [^)]*\);\s*\} else if \(action === 'clear'\) \{\s*clearLessonResumePosition\(lesson\.id\);/, trigger);
  }
  // 従来どおり、完了判定より前に保存・クリアを直接呼ぶ残骸は無い
  assert.doesNotMatch(src, /saveLessonResumePosition\(lesson\.id, resumePos\)/);
});

test('最小の再開位置 (文 2 = resumeAt 1) でもダイアログを出す (境界: 0 だけが「再開位置なし」)', () => {
  const at1 = runOpen(1);
  assert.equal(at1.alerts.length, 1);
  assert.ok(at1.alerts[0].message.includes('文 2'));
  at1.alerts[0].buttons.find((b) => b.text === '文 2 から再開').onPress();
  assert.deepEqual(at1.pushed, ['/lesson?lesson=L&sentence=2']);
  const at0 = runOpen(0);
  assert.equal(at0.alerts.length, 0);
  assert.deepEqual(at0.pushed, ['/lesson?lesson=L']);
});

test('保存データ無し (null / 0 / 負値): ダイアログなしで従来どおり直接遷移する', () => {
  for (const resumeAt of [null, 0, -3]) {
    const { pushed, alerts, events } = runOpen(resumeAt);
    assert.deepEqual(
      { pushed, alertCount: alerts.length, events },
      { pushed: ['/lesson?lesson=L'], alertCount: 0, events: [] },
      `resumeAt=${String(resumeAt)}`
    );
  }
});

test('resolveLessonPath: resume だけが 1 始点の sentence を付ける (restart / 直接遷移は先頭)', () => {
  assert.equal(resolveLessonPath('L', 'resume', 6), '/lesson?lesson=L&sentence=6');
  assert.equal(resolveLessonPath('L', 'restart', 6), '/lesson?lesson=L');
  assert.equal(resolveLessonPath('L', null, 0), '/lesson?lesson=L');
});

test('buildResumeAlert: 文番号は resumeAt + 1 で、ボタン押下は (choice, 文番号) を通知する', () => {
  const calls = [];
  const { sentenceNumber, buttons } = buildResumeAlert(4, (choice, n) => calls.push([choice, n]));
  assert.equal(sentenceNumber, 5);
  buttons.find((b) => b.text === '先頭から').onPress();
  buttons.find((b) => b.text === '文 5 から再開').onPress();
  assert.deepEqual(calls, [
    ['restart', 5],
    ['resume', 5],
  ]);
});

// --- 保存・クリア (データ変換) ---

test('保存: 文 0 / 負 / 非有限値はクリア扱いで、未登録なら何もしない', () => {
  const data = { L: 5, other: 1 };
  for (const idx of [0, 0.9, -1, NaN, Infinity]) {
    const r = applyResumeSave(data, 'L', idx);
    assert.deepEqual(
      { changed: r.changed, data: r.data },
      { changed: true, data: { other: 1 } },
      `idx=${String(idx)}`
    );
  }
  const untouched = { other: 1 };
  const none = applyResumeSave(untouched, 'L', 0);
  assert.deepEqual({ changed: none.changed, sameRef: none.data === untouched }, { changed: false, sameRef: true });
});

test('保存: 空 lessonId は何もしない (クリアもしない)', () => {
  const data = { L: 5 };
  for (const idx of [3, 0]) {
    const r = applyResumeSave(data, '', idx);
    assert.deepEqual({ changed: r.changed, sameRef: r.data === data }, { changed: false, sameRef: true });
  }
});

test('保存: 既存の位置を上書きし、元の data は書き換えない', () => {
  const data = { L: 5, other: 1 };
  const r = applyResumeSave(data, 'L', 9);
  assert.deepEqual(r, { data: { other: 1, L: 9 }, changed: true });
  assert.deepEqual(data, { L: 5, other: 1 });
});

test('保存: 小数は切り捨てて保存する (5.7 → 5)', () => {
  assert.deepEqual(applyResumeSave({}, 'L', 5.7), { data: { L: 5 }, changed: true });
});

test('同値の再保存はデータ参照が変わらない (changed: false = 通知・再書き込みが起きない)', () => {
  const first = applyResumeSave({}, 'L', 5);
  assert.equal(first.changed, true);
  const again = applyResumeSave(first.data, 'L', 5);
  assert.equal(again.changed, false);
  assert.equal(again.data, first.data);
  // 5.9 は 5 に切り捨てられるので同値
  const floored = applyResumeSave(first.data, 'L', 5.9);
  assert.equal(floored.changed, false);
  assert.equal(floored.data, first.data);
});

test('クリア: 指定したレッスンだけが消え、他は残る', () => {
  const data = { L: 5, other: 1 };
  const r = applyResumeClear(data, 'L');
  assert.deepEqual(r, { data: { other: 1 }, changed: true });
  assert.deepEqual(data, { L: 5, other: 1 });
});

test('未登録のレッスンのクリアはデータ参照が変わらない', () => {
  const data = { L: 5 };
  const r = applyResumeClear(data, 'other');
  assert.equal(r.changed, false);
  assert.equal(r.data, data);
});

test('上限: 51 件保存すると最古が落ちて 50 件になる', () => {
  assert.equal(MAX_RESUME_ENTRIES, 50);
  let data = {};
  for (let i = 1; i <= 51; i++) data = applyResumeSave(data, `lesson-${i}`, i).data;
  assert.equal(Object.keys(data).length, 50);
  assert.equal('lesson-1' in data, false);
  assert.deepEqual(Object.keys(data).slice(0, 2), ['lesson-2', 'lesson-3']);
  assert.equal(data['lesson-51'], 51);
});

test('上限: 保存し直したレッスンは最新扱いになり、切り捨てられない', () => {
  let data = {};
  for (let i = 1; i <= 50; i++) data = applyResumeSave(data, `lesson-${i}`, 1).data;
  // 最古の lesson-1 を更新してから 51 件目を保存すると、落ちるのは次に古い lesson-2
  data = applyResumeSave(data, 'lesson-1', 7).data;
  data = applyResumeSave(data, 'lesson-51', 1).data;
  assert.equal(Object.keys(data).length, 50);
  assert.equal(data['lesson-1'], 7);
  assert.equal('lesson-2' in data, false);
  assert.equal(data['lesson-51'], 1);
});

// --- 読み込み (parseResume / mergeLoadedResume) ---

test('parseResume: 不正 JSON は空扱い', () => {
  assert.deepEqual(parseResume('{not json'), {});
  assert.deepEqual(parseResume(''), {});
});

test('parseResume: オブジェクト以外 (配列・null・数値・文字列) は空扱い', () => {
  assert.deepEqual(parseResume('[]'), {});
  assert.deepEqual(parseResume('[1,2]'), {});
  assert.deepEqual(parseResume('null'), {});
  assert.deepEqual(parseResume('42'), {});
  assert.deepEqual(parseResume('"x"'), {});
});

test('parseResume: 文 0 / 負 / 非有限 / 数値以外 / 空キーを除外し、小数は切り捨てる', () => {
  // 1e999 は JSON.parse で Infinity になる (非有限値の除外を確認)
  assert.deepEqual(
    parseResume('{"": 3, "zero": 0, "frac": 0.9, "neg": -2, "str": "5", "inf": 1e999, "nil": null, "ok": 2.9, "one": 1}'),
    { ok: 2, one: 1 }
  );
});

test('parseResume: NaN は JSON として不正なため全体を空扱いにする', () => {
  assert.deepEqual(parseResume('{"a": NaN, "b": 2}'), {});
});

test('mergeLoadedResume: 読み込み前のメモリ (保存) をファイルの値より優先する', () => {
  assert.deepEqual(mergeLoadedResume({ a: 1, b: 2 }, { b: 7, c: 3 }, []), { a: 1, b: 7, c: 3 });
});

test('mergeLoadedResume: 読み込み前の削除 (pendingClears) がメモリにもファイルにも反映される', () => {
  assert.deepEqual(mergeLoadedResume({ stale: 4, keep: 1 }, { fresh: 2 }, new Set(['stale', 'fresh'])), {
    keep: 1,
  });
});

// --- レッスン離脱時の分岐 ---

test('resumePositionOnLeave: 離脱時の文位置が 1 以上なら保存する位置を返し、それ以外は null (クリア)', () => {
  assert.equal(resumePositionOnLeave(0), null);
  assert.equal(resumePositionOnLeave(1), 1);
  assert.equal(resumePositionOnLeave(5.7), 5); // 既存の Math.floor 挙動
  assert.equal(resumePositionOnLeave(-2), null);
  assert.equal(resumePositionOnLeave(NaN), null);
  assert.equal(resumePositionOnLeave(Infinity), null);
});

// v1.34 (metrics-map D-8): レッスンルートの from = lesson_started の source を再開導線でも持ち回す
test('resolveLessonPath: source を渡すと再開・先頭のどちらにも from が付く (省略時は従来どおり)', () => {
  assert.equal(resolveLessonPath('L', 'resume', 6, 'todays_lesson'), '/lesson?lesson=L&from=todays_lesson&sentence=6');
  assert.equal(resolveLessonPath('L', 'restart', 6, 'library'), '/lesson?lesson=L&from=library');
  assert.equal(resolveLessonPath('L', null, 0, 'curriculum'), '/lesson?lesson=L&from=curriculum');
  assert.equal(resolveLessonPath('L', 'resume', 6), '/lesson?lesson=L&sentence=6');
});

test('openLessonWithResume: source は直接遷移・「先頭から」・「文 N から再開」のすべてに引き継がれる', () => {
  const cases = [
    { resumeAt: null, pick: null, expected: '/lesson?lesson=L&from=weak_phrase' },
    { resumeAt: 3, pick: (b) => b.text === '先頭から', expected: '/lesson?lesson=L&from=weak_phrase' },
    { resumeAt: 3, pick: (b) => b.style === 'default', expected: '/lesson?lesson=L&from=weak_phrase&sentence=4' },
  ];
  for (const { resumeAt, pick, expected } of cases) {
    const pushed = [];
    openLessonWithResume({
      lessonId: 'L',
      source: 'weak_phrase',
      resumeAt,
      push: (path) => pushed.push(path),
      alert: (_t, _m, buttons) => buttons.find(pick)?.onPress?.(),
    });
    assert.deepEqual(pushed, [expected]);
  }
});
