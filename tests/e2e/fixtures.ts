/**
 * e2e テスト共通の fixture。
 *
 * - `installedApp` (worker scope, auto): 既存 ios ワークスペースからビルドした .app を
 *   デバイスごとに 1 回だけインストールする (エンジンは自動でインストールしない)。
 */
import { test as base } from '@e2e-dev/mobile';

// テスト側の fixture は追加しない (第 1 型引数の空オブジェクトは e2e の要求する形)
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export const test = base.extend<{}, { installedApp: void }>({
  installedApp: [
    async ({ device }, use) => {
      // 毎回入れ直す (データも消える)。端末に残った古いビルド・GA4 の残留キューを
      // 使わないようにするため。installApp() はエンジンが自動では呼ばない。
      await device.installApp(undefined, { reinstall: true });
      await use();
    },
    { scope: 'worker', auto: true },
  ],
});

export { expect } from 'e2e';
