/**
 * ミミトレ (eng-listening) e2e パイロット 第 2 ラウンド: 3 フローのみ。
 *
 * 方針 (第 2 ラウンド):
 * - 3 フローとも原則ロケータ (screen.getByRole / getByText) で書く。
 * - エージェントステップ (agent.act) はスイート全体で最大 2 箇所。今回は
 *   「レッスンを開いて再生開始」の 1 箇所のみ。1 回タイムアウトしたら同じ導線を
 *   スクリプトで実行して先へ進む (止まらない)。
 * - agent.assert は使わない。確認はすべて expect で行う。
 * - エージェントのモデルは e2e.config.ts のローカル Ollama (glm-4.7-flash) のみ。
 * - GA4 は Info.plist を書き換えた .app で無効化 (scripts/e2e/make-ga4off-app.sh。
 *   e2e.config.ts がビルドを検査して保証する。起動引数では無効化できない)。
 */
import { isAgentError, type Agent, type App, type Screen } from 'e2e';
import { expect, test } from './fixtures';

const ONBOARDING_TITLE = 'はじめての 60 秒診断';
const SKIP_BUTTON = 'スキップしてライブラリへ';
const START_BUTTON = '診断をはじめる';
const TODAY_CARD = /^今日の1本/;
const PAYWALL_TITLE = 'プレミアムに切り替える';
const SETTINGS_TAB = /^設定, tab/;
const PREMIUM_ROW = /^プレミアムについて/;
const DIAGNOSTIC_QUESTIONS = 8;
/** 設問画面で選択肢以外のボタン (選択肢の文言は問ごとに変わるため、除外で特定する) */
const NON_CHOICE_BUTTON =
  /^(音声を再生する|音声を再生中|もう一度再生する|スキップしてライブラリへ|次の問題へ|結果を見る)$/;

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

/** ログ用にエラーの本文だけを取り出す */
function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * エージェントステップを 1 回だけ試し、失敗 (タイムアウト含む) なら同じ導線を
 * スクリプトで実行して先へ進める。到達は goal (expect) で必ず確認する。
 * scripted は現在の画面状態を見て残りの操作だけを行う (エージェントが途中まで
 * 進めていることがあるため、最初からやり直さない)。
 */
async function actOrFallback(
  agent: Agent,
  instruction: string,
  goal: () => Promise<void>,
  scripted: () => Promise<void>
): Promise<'agent' | 'scripted'> {
  let actCompleted = false;
  try {
    await agent.act(instruction, { timeout: 90_000, maxSteps: 6, maxModelCalls: 12 });
    actCompleted = true;
    await goal();
    return 'agent';
  } catch (error) {
    // agent.act 自体の失敗か、act が完了判定しても goal に達していなかったかを区別して残す
    let code: string;
    if (actCompleted) {
      code = 'GOAL_NOT_MET';
    } else if (isAgentError(error)) {
      code = error.code;
    } else {
      code = 'UNKNOWN';
    }
    console.log(`[agent step failed: ${code}] ${describeError(error)}\n→ 残りの導線をスクリプトで実行する`);
    try {
      await scripted();
      await goal();
    } catch (fallbackError) {
      // フォールバック失敗の原因が agent 側のエラーで上書きされないようにする
      console.log(`[scripted fallback failed after ${code}] ${describeError(fallbackError)}`);
      throw fallbackError;
    }
    return 'scripted';
  }
}

test('初回診断: 8 問回答して診断結果とスコア表示を確認する', async ({ app, screen }) => {
  await resetToFirstLaunch(app, screen);

  // イントロ: 標準 8 問が選択され、開始ボタンが表示される
  // (表示上は「診断をはじめる (8 問)」だが accessibilityLabel は「診断をはじめる」)
  await expect(
    screen.getByRole('button', { name: '標準 8 問 (約 60 秒)' })
  ).toBeSelected();
  await screen.getByRole('button', { name: START_BUTTON }).tap();

  // 8 問: 各問で選択肢を 1 つタップ → 「次の問題へ」(最終問は「結果を見る」)
  for (let question = 1; question <= DIAGNOSTIC_QUESTIONS; question += 1) {
    await expect(screen.getByText(`診断 ${question} / ${DIAGNOSTIC_QUESTIONS}`)).toBeVisible();
    await screen
      .getByRole('button')
      .filter({ hasNotText: NON_CHOICE_BUTTON })
      .first()
      .tap();

    const nextButton = screen.getByRole('button', {
      name: question < DIAGNOSTIC_QUESTIONS ? '次の問題へ' : '結果を見る',
    });
    await expect(nextButton).toBeVisible();
    await expect(nextButton).toBeEnabled(); // 選択肢タップが吸収されたらここで即検知する
    await nextButton.tap();
  }

  // 結果画面とスコア表示 (x / 8 問正解)
  await expect(screen.getByText('診断結果')).toBeVisible();
  await expect(screen.getByText(/^[0-8] \/ 8 問正解$/)).toBeVisible();
});

test(
  'レッスン開始: ホームからレッスンを開き、再生してプレイヤー UI を確認する',
  // エージェントステップが 90 秒でタイムアウトしてもフォールバック分の余裕を持たせる
  { timeout: 240_000 },
  async ({ agent, app, screen }) => {
    await resetToHome(app, screen);

    // 導線 (ホーム → 今日の1本 → 再生開始) のみエージェントに任せる (スイート唯一のエージェントステップ)。
    // 失敗したら、その時点の画面から残りをスクリプトで実行する。
    const playButton = screen.getByRole('button', { name: '再生', exact: true });
    const pauseButton = screen.getByRole('button', { name: '一時停止' });
    const todayCard = screen.getByRole('button', { name: TODAY_CARD });
    const how = await actOrFallback(
      agent,
      'ホーム画面の「今日の1本」で始まる名前のカードを押してレッスンを開き、' +
        'レッスン画面の下部にある再生ボタン「再生」を押して再生を始める。' +
        '再生ボタンが「一時停止」に変わったら完了。',
      async () => {
        await expect(pauseButton).toBeVisible();
      },
      async () => {
        if (await pauseButton.isVisible()) return; // 既に再生中
        if (!(await playButton.isVisible())) {
          if (!(await todayCard.isVisible())) {
            // ホームでもレッスン画面でもない (遷移中・別画面) なら初回状態からやり直す
            await resetToHome(app, screen);
          }
          await todayCard.tap();
        }
        await playButton.tap(); // レッスン画面の描画待ちは tap の自動待機に任せる
      }
    );
    console.log(`[lesson navigation] ${how}`);

    // 再生中: 再生ボタンが「一時停止」になり、再生位置 (0:00 / 0:36 形式) が現れる
    await expect(screen.getByRole('button', { name: '一時停止' })).toBeVisible();
    await expect(screen.getByLabel('再生位置')).toBeVisible();

    // カラオケ風表示 (聞くモード): 単語単位のステージと凡例が並ぶ
    await expect(screen.getByLabel('聞くモード')).toBeSelected();
    await expect(screen.getByRole('button', { name: '音変化の凡例を開く' })).toBeVisible();
    // 再生中は文が進むため、文番号は固定しない
    await expect(screen.getByText(/^文 \d+ \/ \d+$/)).toBeVisible();

    // 一時停止して停止状態に戻す (タップが吸収されることがあるため再試行する)。
    // 音声は約 36 秒と短く再生が自動停止するため、再生中の確認はここまでで終え、
    // 速度変更は停止状態で確認する。
    for (let attempt = 1; attempt <= 3 && !(await playButton.isVisible()); attempt += 1) {
      try {
        await pauseButton.tap();
      } catch (error) {
        console.log(`[pause attempt ${attempt}] tap failed: ${describeError(error)}`);
        continue; // タップ自体が失敗したら次の試行で再タップする
      }
      try {
        await playButton.waitFor({ timeout: 3_000 });
      } catch {
        console.log(`[pause attempt ${attempt}] still playing, retrying tap`);
      }
    }
    await expect(playButton).toBeVisible();

    // 速度変更: 再生速度ボタン → シートで 0.85x → ボタン表記が変わる
    await screen.getByRole('button', { name: /^再生速度と区間リピート（現在: / }).tap();
    await expect(screen.getByText('再生と練習の設定')).toBeVisible();
    await screen.getByRole('button', { name: '0.85x' }).tap();
    await screen.getByRole('button', { name: '閉じる', exact: true }).tap();
    await expect(screen.getByText('再生と練習の設定')).toBeHidden();
    await expect(
      screen.getByRole('button', { name: '再生速度と区間リピート（現在: 0.85x）' })
    ).toBeVisible();
    await expect(playButton).toBeVisible();
});

test('ペイウォール: 月額 ¥680 / 年額 ¥4,800・7 日間トライアルを確認して閉じる', async ({
  app,
  screen,
}) => {
  await resetToHome(app, screen);

  // 導線はすべてロケータ。購入・プラン選択・「購入を復元」は一切押さない。
  await screen.getByRole('button', { name: SETTINGS_TAB }).tap();
  await expect(screen.getByText('現在のプラン')).toBeVisible();
  await screen.getByRole('button', { name: PREMIUM_ROW }).tap();
  await expect(screen.getByText(PAYWALL_TITLE)).toBeVisible();

  // 表示確認 (音声なし・購入なし・タップなし)
  await expect(screen.getByText('料金プラン')).toBeVisible();
  // 料金プランの 2 行 (ボタン名は「月額 <価格>, <補足>」の形で、価格に数字を含む。
  // 購入ボタン「年額 … で始める」と区別する)
  await expect(screen.getByRole('button', { name: /^月額 .*\d.*, / })).toBeVisible();
  await expect(screen.getByRole('button', { name: /^年額 .*\d.*, / })).toBeVisible();

  // 価格とトライアル表記。ストア (RevenueCat) から取得した実価格で表示されるため、
  // 端末のストアフロント (通貨・イントロオファー) が異なると失敗する。
  // 閉じる導線も確認できるよう soft にする (失敗はテスト末尾で集計される)。
  await expect.soft(screen.getByRole('button', { name: /^月額 ¥680(?:\D|$)/ }), '月額 ¥680 の表示').toBeVisible({ timeout: 5_000 });
  await expect.soft(screen.getByRole('button', { name: /^年額 ¥4,800(?:\D|$)/ }), '年額 ¥4,800 の表示').toBeVisible({ timeout: 5_000 });
  // トライアル表記は年額ボタンのラベル内にある (テキストノードの分割に依存しないようボタンで特定する)
  await expect.soft(screen.getByRole('button', { name: /^年額 ¥4,800(?:\D|$).*7 ?日間/ }), '7 日間トライアルの表示').toBeVisible({ timeout: 5_000 });

  // 閉じる: ヘッダーの戻る → 設定画面に戻り、ペイウォールの要素が消える
  await screen.getByRole('button', { name: '戻る' }).tap();
  await expect(screen.getByText('現在のプラン')).toBeVisible();
  await expect(screen.getByRole('button', { name: PREMIUM_ROW })).toBeVisible();
  await expect(screen.getByText(PAYWALL_TITLE)).toBeHidden();
});
