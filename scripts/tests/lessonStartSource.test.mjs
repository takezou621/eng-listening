// 実行: node --test scripts/tests/lessonStartSource.test.mjs
// v1.34 (metrics-map D-8): レッスンを開く **全** 遷移が `from` (lesson_started の source) を渡し、
// その値が `LESSON_START_SOURCES` (analyticsStore.ts) に全て含まれることを固定する。
// リテラルを typo すると parseLessonStartSource が null を返し、source が無言で落ちるため。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// チェックアウト先に空白・日本語を含んでも良いように pathname (パーセントエンコード付き) を使わない
const root = fileURLToPath(new URL('../../src/', import.meta.url));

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
    // (b) オブジェクト記法 `pathname: '/lesson'` — `params: { ... }` をブレース深さで切り出して from を探す (別オブジェクトの from を拾わない)
    for (const m of text.matchAll(/pathname:\s*['"]\/lesson['"]/g)) {
      const rest = text.slice(m.index, m.index + 800);
      const paramsIdx = rest.indexOf('params');
      const start = paramsIdx >= 0 ? rest.indexOf('{', paramsIdx) : -1;
      let depth = 0;
      let end = -1;
      for (let i = start; i >= 0 && i < rest.length; i++) {
        if (rest[i] === '{') depth++;
        else if (rest[i] === '}' && --depth === 0) {
          end = i;
          break;
        }
      }
      const block = end > 0 ? rest.slice(start, end) : '';
      const from = block.match(/from:\s*['"]([^'"]+)['"]/);
      found.push({ file: rel, line: lineOf(text, m.index), from: from ? from[1] : null });
    }
    // (c) ホームのローカルラッパー openLesson(id, source) と、openLessonWithResume({ ... }) の直接呼び出し
    //     (openLessonWithResume は source が省略可能なため、型チェックでは抜けを検出できない)
    for (const m of text.matchAll(/(?:openLesson|openLessonWithResume)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)) {
      const args = m[1].trim();
      let from = null;
      if (args.startsWith('{')) {
        // オブジェクト引数: `source: 'x'` のリテラルか、ラッパー本体の `source,` ショートハンド (呼び出し側で検証済みの値をそのまま渡す)
        const lit = args.match(/[{,\s]source:\s*['"]([^'"]+)['"]/);
        const shorthand = /[{,\s]source\s*,\s*[\w}]/.test(args) || /[{,\s]source\s*,\s*$/.test(args);
        if (shorthand) continue; // ラッパー本体は呼び出し側のリテラルをそのまま渡すだけ (値の検証は呼び出し側で)
        from = lit ? lit[1] : null;
      } else if (!/^[A-Za-z_]+\s*:\s*[A-Za-z]/.test(args)) {
        // 位置引数: ラッパーの定義 `(lessonId: string, source: LessonStartSource) =>` と関数宣言は呼び出しではない
        const lit = args.match(/,\s*['"]([^'"]+)['"]\s*$/);
        from = lit ? lit[1] : null;
      } else {
        continue;
      }
      found.push({ file: rel, line: lineOf(text, m.index), from });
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
