/**
 * e2e テスト共通の fixture。
 *
 * - `installedApp` (worker scope, auto): 既存 ios ワークスペースからビルドした .app を
 *   デバイスごとに 1 回だけインストールする (エンジンは自動でインストールしない)。
 */
import { test as base } from '@e2e-dev/mobile';

export const test = base.extend<Record<never, never>, { installedApp: void }>({
  installedApp: [
    async ({ device }, use) => {
      await device.installApp();
      await use();
    },
    { scope: 'worker', auto: true },
  ],
});

export { expect } from 'e2e';
