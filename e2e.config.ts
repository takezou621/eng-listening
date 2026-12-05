/**
 * e2e (e2e-inc/e2e) パイロット設定 (spike/e2e-pilot)。
 *
 * - 対象: iOS シミュレータ上のミミトレ (既存 ios ワークスペースからビルドした Release .app)
 * - エージェントステップのモデル: EVO のローカル Ollama (OpenAI 互換) のみ。
 *   従量課金 API は使わない (失敗時は止めて報告する)。
 * - テレメトリは opt-out (npx e2e telemetry disable / E2E_TELEMETRY_DISABLED=1)。
 */
import { spawnSync } from 'child_process';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { mobile } from '@e2e-dev/mobile';
import { mobileTools } from '@e2e-dev/mobile/tools';
import type { E2EConfig } from 'e2e';

// EVO のローカル Ollama。ホストは環境変数で上書きできる (パイロット用の既定値)。
const OLLAMA_BASE_URL =
  process.env.E2E_OLLAMA_BASE_URL ?? 'http://192.168.2.164:11434/v1';
// 第 2 ラウンド: 指定モデル gpt-oss:120b は応答が遅すぎて (1 呼び出し約 4〜5 分)
// agent ステップが完走しないため、同じローカル Ollama の glm-4.7-flash を使う
// (ユーザー承認済み。有料 API には切り替えない)。
// 推論トークンを消費するモデルなので max_tokens (maxOutputTokens) は設定しない。
const OLLAMA_MODEL = process.env.E2E_OLLAMA_MODEL ?? 'glm-4.7-flash';

/** アプリのバンドル ID (src/config/appConfig.json と同じ値) */
const BUNDLE_ID = 'com.takezou.englistening';

/**
 * 既存 ios ワークスペースから作ったシミュレータビルド (Release, JS バンドル同梱) を
 * GA4 収集無効化したもの。scripts/e2e/make-ga4off-app.sh で作る。
 * 起動引数では無効化できないため (下のガード参照)、Info.plist を書き換えた .app を使う。
 * プロジェクトルート (このファイルの位置) 基準の絶対パスに正規化する。
 */
const APP_PATH = resolve(
  import.meta.dirname,
  process.env.E2E_APP_PATH || '/tmp/el-e2e/app-ga4off.app'
);

/**
 * Info.plist の 1 キーを文字列として読む (raw)。JSON 変換は Data 型を含む
 * Info.plist で失敗するため使わない。真偽値は "true" / "false" の文字列で返る。
 * キーが無ければ undefined、型が違えばエラー。
 */
function readOptionalPlistKey(
  appPath: string,
  key: string,
  expectType: 'bool' | 'string'
): string | undefined {
  const result = spawnSync(
    '/usr/bin/plutil',
    ['-extract', key, 'raw', '-expect', expectType, '-o', '-', join(appPath, 'Info.plist')],
    { encoding: 'utf8' }
  );
  if (result.status === 0) {
    return result.stdout.trim();
  }
  // 起動に失敗した場合 (非 macOS で plutil が無い等) は stderr が無いので先に判定する
  if (result.error) {
    throw new Error(result.error.message);
  }
  const stderr = (result.stderr ?? '').trim();
  if (/Could not extract value/.test(stderr)) {
    return undefined; // キー不在
  }
  const how =
    result.status !== null
      ? `終了コード ${result.status}`
      : result.signal
        ? `シグナル ${result.signal}`
        : '不明な理由';
  throw new Error(stderr || `plutil が${how}で失敗しました`);
}

/**
 * GA4 (Firebase Analytics) が本番プロパティに送信しないことを、ビルドの Info.plist で
 * 保証するガード (fail-closed。.app が無ければ e2e report / cache 等も設定エラーで止まる)。
 * - 起動引数 -FIRAnalyticsCollectionEnabled NO は効かない (Firebase 13.1.1 で
 *   ログは "Analytics collection enabled" のまま)。
 * - 対象 .app の CFBundleIdentifier が target の bundleId と一致することも確認する
 *   (別アプリの .app を渡して、端末に残った GA4 有効ビルドが起動するのを防ぐ)。
 */
function assertGa4Disabled(appPath: string): void {
  if (!existsSync(join(appPath, 'Info.plist'))) {
    throw new Error(
      `e2e: .app が見つかりません: ${appPath} (scripts/e2e/make-ga4off-app.sh で作成してください)`
    );
  }
  const bundleId = readOptionalPlistKey(appPath, 'CFBundleIdentifier', 'string');
  if (bundleId !== BUNDLE_ID) {
    throw new Error(
      `e2e: .app の CFBundleIdentifier が ${BUNDLE_ID} ではありません: ${appPath} (${bundleId ?? '不明'})`
    );
  }
  const disabled =
    readOptionalPlistKey(appPath, 'FIREBASE_ANALYTICS_COLLECTION_ENABLED', 'bool') === 'false' ||
    readOptionalPlistKey(appPath, 'FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED', 'bool') === 'true';
  if (!disabled) {
    throw new Error(
      `e2e: GA4 収集が無効化されていない .app です: ${appPath}。` +
        'テストイベントが本番 GA4 に送られるため、scripts/e2e/make-ga4off-app.sh で無効化した .app を E2E_APP_PATH に指定してください。'
    );
  }
}

try {
  assertGa4Disabled(APP_PATH);
} catch (error) {
  // macOS 以外 (plutil が無い) なども、原因が分かるメッセージに整えて伝える
  throw new Error(
    `e2e.config: GA4 無効化ガードに失敗しました (macOS と E2E_APP_PATH の .app が必要です): ${error instanceof Error ? error.message : String(error)}`
  );
}

/** シミュレータ名 (既定はこの Mac の Xcode 環境にある端末)。環境変数で上書きできる */
const IOS_DEVICE = process.env.E2E_IOS_DEVICE ?? 'iPhone 17 Pro';

const ios = mobile({ platform: 'ios', device: IOS_DEVICE });

const ollama = createOpenAICompatible({
  name: 'ollama',
  baseURL: OLLAMA_BASE_URL,
  supportsStructuredOutputs: true,
});

export default {
  tests: ['tests/**/*.e2e.ts'],
  targets: [
    {
      name: 'ios',
      engine: ios,
      app: {
        bundleId: BUNDLE_ID,
        appPath: APP_PATH,
        linkBase: 'englistening://',
      },
    },
  ],
  workers: 1,
  retries: 0,
  // 1 テストの上限 180 秒。エージェントステップはテスト側で 90 秒に絞り、
  // タイムアウトしたらスクリプトにフォールバックする (停滞防止)。
  timeout: 180_000,
  // ロケータ不一致は 30 秒待たず早めに失敗させる
  actionTimeout: 10_000,
  assertionTimeout: 15_000,
  agents: {
    default: {
      model: ollama.chatModel(OLLAMA_MODEL),
      tools: mobileTools(ios),
      // 導線 1 区間 (2〜3 操作) で足りる上限。テスト側からはさらに絞って指定する
      maxSteps: 12,
      maxModelCalls: 24,
    },
  },
} satisfies E2EConfig;
