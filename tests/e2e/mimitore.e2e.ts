/**
 * ミミトレ (eng-listening) e2e パイロット: 3 フローのみ。
 *
 * 方針:
 * - 厳密に確認する箇所は通常のアサーション (expect) で書く。
 * - エージェントステップ (agent.act) は「導線の移動」など、対象が画面ごとに変わる
 *   曖昧な箇所に限定する (選択肢の文言・カードの並びは実行ごとに変わる)。
 * - エージェントのモデルは e2e.config.ts で指定したローカル Ollama のみ。
 */
import type { ActionEvent, App, Screen } from 'e2e';
import { expect, test } from './fixtures';

const ONBOARDING_TITLE = 'はじめての 60 秒診断';
const SKIP_BUTTON = 'スキップしてライブラリへ';
const TODAY_CARD = /^今日の1本/;
const PAYWALL_TITLE = 'プレミアムに切り替える';

/** 初回起動 (オンボーディング未完了) にして診断のイントロ画面を確認する */
async function resetToFirstLaunch(app: App, screen: Screen): Promise<void> {
  await app.clearState();
  await expect(screen.getByText(ONBOARDING_TITLE)).toBeVisible();
}

/** 初回起動 → 診断をスキップ → ホーム (ライブラリ) を表示する */
async function resetToHome(app: App, screen: Screen): Promise<void> {
  await resetToFirstLaunch(app, screen);
  await screen.getByRole('button', { name: SKIP_BUTTON }).tap();
  await expect(screen.getByRole('button', { name: TODAY_CARD })).toBeVisible();
}

test(
  '初回診断: 8 問回答して診断結果とスコア表示を確認する',
  { timeout: 600_000 },
  async ({ agent, app, screen }) => {
    await resetToFirstLaunch(app, screen);

    // イントロ: 標準 8 問が選択され、開始ボタンに問数が表示される
    await expect(
      screen.getByRole('button', { name: '標準 8 問 (約 60 秒)' })
    ).toBeSelected();
    // 開始ボタン。表示上は「診断をはじめる (8 問)」だが accessibilityLabel が
    // 「診断をはじめる」のため、問数は選択中モードと結果の「/ 8 問」で確認する
    await expect(
      screen.getByRole('button', { name: '診断をはじめる' })
    ).toBeVisible();

    // 導線 (8 問の繰り返し) はエージェントに任せる。
    // 選択肢の文言は問ごとに変わるため、期待値は固定しない。
    await agent.act(
      '診断を最後まで進める: ' +
        'ボタン「診断をはじめる」を押す。以降の各問で、選択肢のボタンをどれか 1 つ押し、' +
        '「次の問題へ」(最終問では「結果を見る」) が表示されたらそれを押す。' +
        'これを 8 問繰り返し、タイトル「診断結果」の画面が表示されたら完了。' +
        `「${SKIP_BUTTON}」は押さないこと。`
    );

    // 結果画面とスコア表示 (x / 8 問正解)
    await expect(screen.getByText('診断結果')).toBeVisible();
    await expect(screen.getByText(/^\d+ \/ 8 問正解$/)).toBeVisible();
  }
);

test('レッスン開始: ホームからレッスンを開き、再生してプレイヤー UI を確認する', async ({
  agent,
  app,
  screen,
}) => {
  await resetToHome(app, screen);

  // 導線 (ホーム → 今日のレッスン → 再生開始) はエージェントに任せる
  await agent.act(
    'ホーム画面の「今日の1本」で始まる名前のカードを押してレッスンを開き、' +
      'レッスン画面の下部にある再生ボタン「再生」を押して再生を始める。' +
      '再生ボタンが「一時停止」に変わったら完了。'
  );

  // 再生中: 再生ボタンが「一時停止」になり、再生位置が進む (3秒戻るが有効化)
  await expect(screen.getByRole('button', { name: '一時停止' })).toBeVisible();
  await expect(screen.getByRole('button', { name: '3秒戻る' })).toBeEnabled();

  // カラオケ風表示 (聞くモード): 単語単位で表示されるステージと凡例が並ぶ
  await expect(screen.getByLabel('聞くモード')).toBeSelected();
  await expect(screen.getByRole('button', { name: '音変化の凡例を開く' })).toBeVisible();
  await expect(
    screen.getByText(/カラオケ風表示|下線の語句をタップで音変化を解説/)
  ).toBeVisible();

  // 速度変更: 再生速度ボタン → シートで 0.85x → ボタン表記が変わる
  await expect(
    screen.getByRole('button', { name: '再生速度と区間リピート（現在: 1x）' })
  ).toBeVisible();
  await screen
    .getByRole('button', { name: /^再生速度と区間リピート（現在: / })
    .tap();
  await expect(screen.getByText('再生と練習の設定')).toBeVisible();
  await screen.getByRole('button', { name: '0.85x' }).tap();
  await screen.getByRole('button', { name: '閉じる', exact: true }).tap();
  await expect(
    screen.getByRole('button', { name: '再生速度と区間リピート（現在: 0.85x）' })
  ).toBeVisible();

  // 後片付け: 一時停止して停止状態に戻す
  await screen.getByRole('button', { name: '一時停止' }).tap();
  await expect(screen.getByRole('button', { name: '再生', exact: true })).toBeVisible();
});

test(
  'ペイウォール: 月額 ¥680 / 年額 ¥4,800・7 日間トライアルを確認して閉じる',
  { timeout: 600_000 },
  async ({ agent, app, screen }) => {
    await resetToHome(app, screen);

    // 導線 (ホーム → 設定タブ → プレミアムについて) のみエージェントに任せる。
    // 購入・復元・プラン選択は一切行わない。
    let paywallActions = 0;
    await agent.act(
      '画面下部のタブ「設定」を押し、設定画面の行「プレミアムについて」を押して' +
        'プレミアム (ペイウォール) 画面を開く。タイトル「プレミアムに切り替える」が' +
        '表示されたらすぐ完了する。ペイウォール上のボタン (購入・「で始める」・' +
        'プラン選択・「購入を復元」) は絶対に押さないこと。',
      {
        // 導線の範囲外を守る: ペイウォールに到達した後の操作はその場で停止させる
        onAction: async (event: ActionEvent) => {
          if (await screen.getByText(PAYWALL_TITLE).isVisible()) {
            paywallActions += 1;
            if (paywallActions > 1) {
              throw new Error(
                `ペイウォール到達後に操作が行われた: #${event.index} ${event.summary}`
              );
            }
          }
        },
      }
    );
    // 到達を確定させ、直前の agent.act を検証済みにする
    await screen.getByText(PAYWALL_TITLE).waitFor();

    // 表示確認 (音声なし・購入なし・タップなし)
    await expect(screen.getByText('プレミアムに切り替える')).toBeVisible();
    await expect(screen.getByText('料金プラン')).toBeVisible();
    await expect(screen.getByText(/^月額 ¥680/)).toBeVisible();
    await expect(screen.getByText(/^年額 ¥4,800/)).toBeVisible();
    await expect(screen.getByText(/7 ?日間/)).toBeVisible();

    // 閉じる: ヘッダーの戻る → 設定画面に戻り、ペイウォールの要素が消える
    await screen.getByRole('button', { name: '戻る' }).tap();
    await expect(screen.getByRole('button', { name: /^プレミアムについて/ })).toBeVisible();
    await expect(screen.getByText('プレミアムに切り替える')).toBeHidden();
  }
);
