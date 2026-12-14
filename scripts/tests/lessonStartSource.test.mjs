// 実行: node --test scripts/tests/lessonStartSource.test.mjs
// v1.34 (metrics-map D-8): レッスンを開く **全** 遷移が `from` (lesson_started の source) を渡し、
// その値が `LESSON_START_SOURCES` (analyticsStore.ts) に全て含まれることを固定する。
// リテラルを typo すると parseLessonStartSource が null を返し、source が無言で落ちるため。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../../src/', import.meta.url).pathname;

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory()
      ? sourceFiles(p)
      : p.endsWith('.tsx') || p.endsWith('.ts')
        ? [p]
        : [];
  });
}

/** 許容値の定義を analyticsStore.ts から読む (expo に依存するため import しない) */
function loadAllowedSources() {
  const src = readFileSync(join(root, 'features/analytics/analyticsStore.ts'), 'utf8');
  const block = src.match(/export const LESSON_START_SOURCES = \[([\s\S]*?)\] as const;/);
  assert.ok(block, 'LESSON_START_SOURCES の定義が見つかること');
  return new Set([...block[1].matchAll(/'([a-z_]+)'/g)].map((m) => m[1]));
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

/** レッスンへの遷移を抽出する。戻り値: { file, line, from: string | null }[] (from が null = 渡していない) */
function findLessonTransitions() {
  const found = [];
  // 値の文字クラスは広く取る (typo したハイフン・大文字・数字も「未定義値」として検出するため)
  const value = `([^&\\s'\`"\\]}]+)`;
  for (const file of sourceFiles(root)) {
    const rel = file.replace(root, 'src/');
    // 再開導線ヘルパーは渡された source をパスに繋ぐだけのビルダー (挙動は lessonResumeCore.test.mjs で固定)
    if (rel.endsWith('features/player/lessonResumeCore.ts')) continue;
    const text = readFileSync(file, 'utf8');
    // (a) 文字列 / テンプレートの `/lesson?...` (router.push / router.replace の URL)
    for (const m of text.matchAll(new RegExp(`/lesson\\?[^\\n'\`]*`, 'g'))) {
      const from = m[0].match(new RegExp(`(?:[?&])from=${value}`));
      found.push({ file: rel, line: lineOf(text, m.index), from: from ? from[1] : null });
    }
    // (b) オブジェクト記法 `pathname: '/lesson'` — 直後の params ブロックから from を探す
    for (const m of text.matchAll(/pathname:\s*'\/lesson'/g)) {
      const block = text.slice(m.index, m.index + 400);
      const from = block.match(/from:\s*'([^']+)'/);
      found.push({ file: rel, line: lineOf(text, m.index), from: from ? from[1] : null });
    }
    // (c) ホームの openLesson(id, source) (lessonResumeStore.openLessonWithResume 経由)
    for (const m of text.matchAll(/openLesson\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)) {
      const args = m[1];
      const from = args.match(/,\s*'([^']+)'\s*$/);
      found.push({ file: rel, line: lineOf(text, m.index), from: from ? from[1] : null });
    }
  }
  return found;
}

test('レッスンへの遷移はすべて from を渡し、値は LESSON_START_SOURCES に含まれる', () => {
  const allowed = loadAllowedSources();
  assert.deepEqual([...allowed].sort(), [
    'curriculum',
    'diagnosis_result',
    'library',
    'next_lesson',
    'recommendation',
    'todays_lesson',
    'weak_phrase',
  ]);
  const transitions = findLessonTransitions();
  // 遷移元: ホーム 3 / 苦手フレーズ 4 / 進捗 3 / 診断結果 1 / 完了画面の次レッスン 1
  assert.equal(transitions.length, 12, JSON.stringify(transitions, null, 1));
  const used = new Set();
  for (const t of transitions) {
    assert.ok(t.from !== null, `${t.file}:${t.line} のレッスン遷移が from を渡していない`);
    assert.ok(allowed.has(t.from), `${t.file}:${t.line} の from="${t.from}" は LESSON_START_SOURCES に無い`);
    used.add(t.from);
  }
  // 定義した 7 入口が少なくとも 1 箇所ずつ使われていること (入口の抜け漏れ検出)
  assert.deepEqual([...allowed].filter((v) => !used.has(v)), []);
});
