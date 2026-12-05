/// <reference types="node" />
/**
 * e2e (e2e-inc/e2e) パイロット設定 (spike/e2e-pilot)。
 *
 * - 対象: iOS シミュレータ上のミミトレ (既存 ios ワークスペースからビルドした Release .app)
 * - エージェントステップのモデル: EVO のローカル Ollama (OpenAI 互換) のみ。
 *   従量課金 API は使わない (失敗時は止めて報告する)。
 * - テレメトリは opt-out (npx e2e telemetry disable / E2E_TELEMETRY_DISABLED=1)。
 */
import { execFileSync } from 'child_process';
import { join } from 'path';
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

/**
 * 既存 ios ワークスペースから作ったシミュレータビルド (Release, JS バンドル同梱) を
 * GA4 収集無効化したもの。scripts/e2e/make-ga4off-app.sh で作る。
 * 起動引数では無効化できないため (下のガード参照)、Info.plist を書き換えた .app を使う。
 */
const APP_PATH = process.env.E2E_APP_PATH ?? '/tmp/el-e2e/app-ga4off.app';

/**
 * GA4 (Firebase Analytics) が本番プロパティに送信しないことを、ビルドの Info.plist で
 * 保証するガード。起動引数 -FIRAnalyticsCollectionEnabled NO は効かない
 * (Firebase 13.1.1 でログは "Analytics collection enabled" のまま)。
 * 無効化されていない .app を指定したら設定エラーで止める。
 */
function assertGa4Disabled(appPath: string): void {
  let infoPlist: Record<string, unknown>;
  try {
    const json = execFileSync(
      '/usr/bin/plutil',
      ['-convert', 'json', '-o', '-', join(appPath, 'Info.plist')],
      { encoding: 'utf8' }
    );
    infoPlist = JSON.parse(json) as Record<string, unknown>;
  } catch {
    throw new Error(
      `e2e: .app の Info.plist を読めません: ${appPath} (scripts/e2e/make-ga4off-app.sh で作成してください)`
    );
  }
  const disabled =
    infoPlist.FIREBASE_ANALYTICS_COLLECTION_ENABLED === false ||
    infoPlist.FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED === true;
  if (!disabled) {
    throw new Error(
      `e2e: GA4 収集が無効化されていない .app です: ${appPath}。` +
        'テストイベントが本番 GA4 に送られるため、scripts/e2e/make-ga4off-app.sh で無効化した .app を E2E_APP_PATH に指定してください。'
    );
  }
}
assertGa4Disabled(APP_PATH);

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
        bundleId: 'com.takezou.englistening',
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
