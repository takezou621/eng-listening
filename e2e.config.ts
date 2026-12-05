/**
 * e2e (e2e-inc/e2e) パイロット設定 (spike/e2e-pilot)。
 *
 * - 対象: iOS シミュレータ上のミミトレ (既存 ios ワークスペースからビルドした Release .app)
 * - エージェントステップのモデル: EVO のローカル Ollama (OpenAI 互換) のみ。
 *   従量課金 API は使わない (失敗時は止めて報告する)。
 * - テレメトリは opt-out (npx e2e telemetry disable / E2E_TELEMETRY_DISABLED=1)。
 */
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { mobile } from '@e2e-dev/mobile';
import { mobileTools } from '@e2e-dev/mobile/tools';
import type { E2EConfig } from 'e2e';

// EVO のローカル Ollama。ホストは環境変数で上書きできる (パイロット用の既定値)。
const OLLAMA_BASE_URL =
  process.env.E2E_OLLAMA_BASE_URL ?? 'http://192.168.2.164:11434/v1';
// 第 2 ラウンド: gpt-oss:120b は応答途絶したため glm-4.7-flash を使う。
// 推論トークンを消費するモデルなので max_tokens (maxOutputTokens) は設定しない。
const OLLAMA_MODEL = process.env.E2E_OLLAMA_MODEL ?? 'glm-4.7-flash';

/** 既存 ios ワークスペースから作ったシミュレータビルド (Release, JS バンドル同梱) */
const APP_PATH =
  process.env.E2E_APP_PATH ??
  '/tmp/el-e2e/dd/Build/Products/Release-iphonesimulator/app.app';

/** シミュレータ名 (既定はこの Mac の Xcode 環境にある端末)。環境変数で上書きできる */
const IOS_DEVICE = process.env.E2E_IOS_DEVICE ?? 'iPhone 17 Pro';

const ios = mobile({ platform: 'ios', device: IOS_DEVICE });

const ollama = createOpenAICompatible({
  name: 'ollama',
  baseURL: OLLAMA_BASE_URL,
  supportsStructuredOutputs: true,
});

/**
 * GA4 (Firebase Analytics) 収集を止める起動引数。
 * 第 1 ラウンドのプローブで有効性を確認済みのため、常に付与する。
 */
const ga4OffLaunchArguments = ['-FIRAnalyticsCollectionEnabled', 'NO'];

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
        launchArguments: ga4OffLaunchArguments,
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
      // 導線 1 区間 (2〜3 操作) で済むようステップを分割するため既定のままで足りる
      maxSteps: 12,
      maxModelCalls: 24,
    },
  },
} satisfies E2EConfig;
