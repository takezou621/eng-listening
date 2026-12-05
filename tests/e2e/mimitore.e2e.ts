/**
 * ミミトレ (eng-listening) e2e: 3 フロー。
 *
 * 方針 (docs/e2e.md):
 * - 3 フローとも原則ロケータ (screen.getByRole / getByText) で書く。
 * - エージェントステップ (agent.act) は「レッスンを開いて再生開始」の
 *   1 箇所のみ (増やさない)。1 回タイムアウトしたら同じ導線を
 *   スクリプトで実行して先へ進む (モデルサーバーに届かない等の環境エラーは失敗にする)。
 * - agent.assert は使わない。確認はすべて expect で行う。
 * - エージェントのモデルは e2e.config.ts のローカル Ollama (glm-4.7-flash) のみ。
 * - GA4 は起動引数 -FIRAnalyticsCollectionEnabled NO で無効化 (e2e.config.ts)。
 */
import { isAgentError, type Agent, type App, type Screen } from 'e2e';
import { isE2EError } from 'e2e/runner';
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

/**
 * フォールバックせず失敗させるエージェントエラーのコード (環境・契約のエラー)。
 * モデルサーバーに届かない・キャッシュの記録が再生できない状態でスクリプトだけで
 * 通っても検証にならないため。
 */
const FATAL_AGENT_ERROR_CODES = new Set([
  'MODEL_PROVIDER_FAILED',
  'MODEL_UNAVAILABLE',
  'REPLAY_STALE',
  'POLICY_DENIED',
]);

/**
 * フォールバックせず失敗させる (環境・エンジン起因の) エラーかどうか。
 * agent.act だけでなく goal / scripted の expect がエンジン断 (ENGINE_FAILURE 等、
 * category = infrastructure) を投げることもあるため、AgentError に限らず category で判定する。
 * 通常の goal 未達 (アサーション失敗 = category test) はフォールバックの対象。
 */
function isFatalError(error: unknown): string | null {
  if (!isE2EError(error)) return null;
  if (error.category === 'infrastructure') return error.code;
  if (isAgentError(error) && FATAL_AGENT_ERROR_CODES.has(error.code)) return error.code;
  return null;
}

type ButtonLocator = ReturnType<Screen['getByRole']>;

/**
 * いずれかのロケータが表示されるまで待ち、表示されたものを返す (どれも出なければ null)。
 * isVisible() は待機しないため、画面遷移中の状態判定にはこれを使う。
 */
async function waitForAnyVisible(
  locators: readonly ButtonLocator[],
  timeout: number,
  message: string
): Promise<ButtonLocator | null> {
  let found: ButtonLocator | null = null;
  try {
    await expect
      .poll(
        async () => {
          found = null;
          for (const locator of locators) {
            if (await locator.isVisible()) {
              found = locator;
              return true;
            }
          }
          return false;
        },
        { timeout, message }
      )
      .toBe(true);
  } catch {
    return null;
  }
  return found;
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
    const fatalCode = isFatalError(error);
    if (fatalCode !== null) {
      console.log(`[agent step fatal: ${fatalCode}] ${describeError(error)}`);
      throw error;
    }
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
        // isVisible() は待機しないので、遷移中に false を読んでやり直さないよう
        // 表示されるまで待ってから状態を判定する
        const lessonControl = await waitForAnyVisible(
          [pauseButton, playButton],
          10_000,
          'レッスン画面 (再生 / 一時停止ボタン) かホーム (今日の1本) が表示されること'
        );
        if (lessonControl === pauseButton) return; // 既に再生中
        if (lessonControl !== playButton) {
          // レッスン画面ではない → ホームか別画面かを確認してからカードを開く
          const card = await waitForAnyVisible(
            [todayCard],
            5_000,
            'ホーム (今日の1本) が表示されること'
          );
          if (card === null) await resetToHome(app, screen); // 別画面なら初回状態からやり直す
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
    // ループ条件の isVisible() は即時判定でよい: 直前の waitFor / expect で停止を確認済みか、
    // 直後に playButton.waitFor(3 秒) で待っているため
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

/**
 * ストアフロント別の厳密な表示セット。価格は RevenueCat から取得したストアの実価格で
 * 表示されるため、端末のストアフロントごとに金額とトライアル表記が異なる。
 * 行のボタン名は「<プラン> <価格>, <補足>」の形 (価格行と補足の文字列を結合したもの)。
 * US はシミュレータで確認した実表記。JP は src/app/paywall.tsx の表示ロジックから導いた
 * 表記で未実行 (JP のストアフロントで初回実行した時に実表記へ合わせる)。
 */
const PAYWALL_STOREFRONTS = {
  JP: {
    label: 'JP',
    monthly: /^月額 ¥680, 自動更新・いつでも解約可（無料トライアルなし）。$/,
    annual: /^年額 ¥4,800 \(初回 7 日間無料\), 7日間無料 → 終了後は年額 ¥4,800 で自動更新/,
    purchase: /^7 日間無料で始める$/,
    summary: /初回 7 日間無料 → 終了後は年額 ¥4,800 で自動更新/,
    // JP の画面に表示されていてはいけない表記
    foreign: /\$/,
  },
  US: {
    label: 'US',
    monthly: /^月額 \$3\.99, 自動更新・いつでも解約可（無料トライアルなし）。$/,
    annual: /^年額 \$29\.99, 月あたり約 \$2・自動更新・いつでも解約できます。$/,
    purchase: /^年額 \$29\.99 で始める$/,
    summary: /^年額 \$29\.99 で自動更新されます。/,
    // US の画面に表示されていてはいけない表記 (US の商品にトライアルはない)
    foreign: /[¥￥]|日間無料/,
  },
} as const;
type Storefront = keyof typeof PAYWALL_STOREFRONTS;

/**
 * 月額行の価格表記 (通貨記号) からストアフロントを判定する。
 * ストア商品の取得前は行が無効で、アプリ内の既定値「¥680」(JP と同じ表記) が
 * 表示されるため、行が有効になるまで待ってから読む。
 */
async function detectStorefront(screen: Screen): Promise<Storefront> {
  // 通貨記号で絞らない (未対応のフロントでも 20 秒待たず実表記付きで失敗させる)
  const monthlyRow = screen.getByRole('button', { name: /^月額 .+, / });
  await monthlyRow.waitFor({ timeout: 20_000 });
  await expect(monthlyRow).toBeEnabled({ timeout: 20_000 });
  const text = await monthlyRow.textContent();
  if (text?.startsWith('月額 ¥')) return 'JP';
  if (text?.startsWith('月額 $')) return 'US';
  throw new Error(`不明なストアフロントです (月額行: ${text})`);
}

test('ペイウォール: ストアフロントを判定し、そのフロントの金額とトライアル表記を確認して閉じる', async ({
  app,
  screen,
}) => {
  await resetToHome(app, screen);

  // 導線はすべてロケータ。購入・プラン選択・「購入を復元」は一切押さない。
  await screen.getByRole('button', { name: SETTINGS_TAB }).tap();
  await expect(screen.getByText('現在のプラン')).toBeVisible();
  await screen.getByRole('button', { name: PREMIUM_ROW }).tap();
  await screen.getByText(PAYWALL_TITLE).waitFor();
  await expect(screen.getByText('料金プラン')).toBeVisible();

  // 価格表記からストアフロントを判定する (soft にはしない: 判定できなければ失敗)
  const storefront = await detectStorefront(screen);
  const expected = PAYWALL_STOREFRONTS[storefront];
  console.log(`[paywall] storefront=${expected.label}`);

  // 判定したフロントの金額セット (厳密に一致。他のフロントの表記は表示されないこと)
  const monthlyRow = screen.getByRole('button', { name: expected.monthly });
  const annualRow = screen.getByRole('button', { name: expected.annual });
  const purchaseButton = screen.getByRole('button', { name: expected.purchase });
  await expect(monthlyRow, `月額行 (${expected.label})`).toBeEnabled();
  await expect(annualRow, `年額行 (${expected.label})`).toBeEnabled();
  await expect(annualRow, `既定で年額が選択される (${expected.label})`).toBeSelected();
  await expect(purchaseButton, `購入ボタン (${expected.label})`).toBeEnabled();
  await expect(screen.getByText(expected.summary), `請求の説明 (${expected.label})`).toBeVisible();
  // 他のフロントの通貨・トライアル表記が画面のどこにも混ざっていないこと
  // (JP は年額に 7 日間トライアルあり、US はトライアルなし)
  await expect(screen.getByText(expected.foreign), `他フロントの表記 (${expected.label})`).toHaveCount(0);

  // 閉じる: ヘッダーの戻る → 設定画面に戻り、ペイウォールの要素が消える
  await screen.getByRole('button', { name: '戻る' }).tap();
  await expect(screen.getByText('現在のプラン')).toBeVisible();
  await expect(screen.getByRole('button', { name: PREMIUM_ROW })).toBeVisible();
  await expect(screen.getByText(PAYWALL_TITLE)).toBeHidden();
});
