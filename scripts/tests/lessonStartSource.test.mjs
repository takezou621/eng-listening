// 実行: node --test scripts/tests/lessonStartSource.test.mjs
// v1.34 (metrics-map D-8): 各画面がレッスンルートに渡す `from=` のリテラルが、
// `LESSON_START_SOURCES` (lesson_started の source の許容値) に全て含まれることを固定する。
// リテラルを typo すると parseLessonStartSource が null を返し、source が無言で落ちるため。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../../src/', import.meta.url).pathname;

function tsFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? tsFiles(p) : p.endsWith('.tsx') || p.endsWith('.ts') ? [p] : [];
  });
}

async function loadSources() {
  // analyticsStore は expo に依存するため import せず、定義リテラルだけをソースから読む
  const src = readFileSync(join(root, 'features/analytics/analyticsStore.ts'), 'utf8');
  const block = src.match(/export const LESSON_START_SOURCES = \[([\s\S]*?)\] as const;/);
  assert.ok(block, 'LESSON_START_SOURCES の定義が見つかること');
  return new Set([...block[1].matchAll(/'([a-z_]+)'/g)].map((m) => m[1]));
}

test('レッスンへの遷移が渡す from のリテラルはすべて LESSON_START_SOURCES に含まれる', async () => {
  const allowed = await loadSources();
  assert.ok(allowed.size >= 7);
  const used = new Map(); // 値 → 発火箇所
  for (const file of tsFiles(root)) {
    const text = readFileSync(file, 'utf8');
    // 対象はレッスンへの遷移行だけ (ペイウォールの `/paywall?from=` などは無視)
    const lines = text.split('\n').filter((l) => l.includes('lesson') || l.includes('Lesson'));
    for (const m of lines.join('\n').matchAll(/from="([a-z_]+)"|from[=:]\s*'([a-z_]+)'|from=([a-z_]+)[&`"']|openLesson\([^,\n]+, '([a-z_]+)'\)/g)) {
      // (a) params の from: 'x' / "x"、(b) URL テンプレートの from=x& / from=x`、(c) openLesson(id, 'x')
      const value = m[1] ?? m[2] ?? m[3] ?? m[4];
      if (!used.has(value)) used.set(value, []);
      used.get(value).push(file.replace(root, 'src/'));
    }
  }
  // v1.34 で入口として定義した 7 値が少なくとも 1 箇所ずつ使われていること (入口の抜け漏れ検出)
  for (const value of allowed) assert.ok(used.has(value), `source "${value}" を渡す遷移が存在すること`);
  // 逆に、定義に無い値を渡していないこと (typo で source が無言で落ちるのを防ぐ)
  for (const [value, files] of used) {
    assert.ok(allowed.has(value), `未定義の from="${value}" (${files.join(', ')})`);
  }
});
