# e2e ローカルゲート Runbook

iOS シミュレータ上のミミトレを `e2e` (e2e-inc/e2e) で動かすローカルゲートの手順。
GitHub Actions は作らない (ホステッドランナー枠の都合上、検証はすべてローカル実行)。

- 対象: 3 フロー (初回診断 / レッスン開始・再生 / ペイウォール) — `tests/e2e/mimitore.e2e.ts`
- 設定: `e2e.config.ts` (対象・モデル・上限値)
- エージェントステップ (`agent.act`) は「ホーム → 今日の1本 → 再生開始」の **1 箇所のみ**。増やさない。他はすべてロケータで書く
- エージェントのモデルは EVO のローカル Ollama (`glm-4.7-flash`) のみ。Gemini 等の従量課金 API は使わない

## 前提

| 項目 | 値 |
|---|---|
| Node | nvm の **v24.22.2** |
| e2e | `e2e` 0.26.1 / `@e2e-dev/mobile` 0.13.1 / `ai` 7.1.1 / `@ai-sdk/openai-compatible` 3.0.100 (厳密固定。`package.json` の `^` を戻さない) |
| iOS シミュレータ | Xcode 付属。既定の端末名は `iPhone 17 Pro` |
| アプリ | 既存 `ios/` ワークスペースから作った **Release シミュレータビルド** (JS バンドル同梱。署名なし) |
| モデルサーバー | `http://192.168.2.164:11434/v1` (EVO / Ollama, OpenAI 互換、この Mac のローカル環境の固定アドレス)。`glm-4.7-flash` が載っていること |
| GA4 | 起動引数 `-FIRAnalyticsCollectionEnabled NO` で常時無効 (`e2e.config.ts`)。実行による計測の汚れはない |

環境変数で上書きできる項目 (`e2e.config.ts`):

| 変数 | 既定値 |
|---|---|
| `E2E_APP_PATH` | `/tmp/el-e2e/dd/Build/Products/Release-iphonesimulator/app.app` |
| `E2E_IOS_DEVICE` | `iPhone 17 Pro` |
| `E2E_OLLAMA_BASE_URL` | `http://192.168.2.164:11434/v1` |
| `E2E_OLLAMA_MODEL` | `glm-4.7-flash` |

## 1. シミュレータビルドを作る

`ios/` は生成物 (git 管理外) なので、ブランチを切り替えたら作り直す。
`.env` に RevenueCat の公開キー (`EXPO_PUBLIC_REVENUECAT_API_KEY`) があること (値をコミット・ログに出さない)。

```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use 24.22.2
npm ci
rm -rf ios && LANG=en_US.UTF-8 npx expo prebuild --platform ios   # ios/ 生成 + pod install (残骸を残さない)
xcodebuild build -workspace ios/app.xcworkspace -scheme app -configuration Release \
  -destination "generic/platform=iOS Simulator" -derivedDataPath /tmp/el-e2e/dd \
  ARCHS=arm64 ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO
```

- 成功すると `/tmp/el-e2e/dd/Build/Products/Release-iphonesimulator/app.app` ができる (`** BUILD SUCCEEDED **`)
- `app.config.ts` (プラグイン設定) やネイティブ依存を変えたら作り直す。`src/` の JS 変更も同梱バンドルに反映されるので作り直す
- 別の場所に作った場合は `E2E_APP_PATH` を指定する
- `.env` がないままビルドすると RevenueCat が初期化されず、ペイウォールのプラン行が無効のままになる (ストアフロント判定が `toBeEnabled` でタイムアウトして失敗する)
- `pod install` はロケールがないと Ruby が落ちるため `LANG=en_US.UTF-8` を付ける (`docs/operations.md` §1.0.1 と同じ)

## 2. 実行する

`npm run test:e2e` はテレメトリを無効化した `npx e2e run`。`npx e2e` を直接使うときは初回に
`npx e2e telemetry disable` を 1 回実行しておく (または毎回 `E2E_TELEMETRY_DISABLED=1` を付ける)。

```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use 24.22.2
npm run test:e2e                 # = npx e2e run (3 フロー、1〜2 分)
```

使い分け:

| 目的 | コマンド |
|---|---|
| 1 フローだけ | `npx e2e run mimitore --grep ペイウォール --retries 0` |
| 直前の失敗だけ | `npx e2e run --last-failed` |
| 画面を見ながら | `npx e2e run --headed` |
| エージェントをライブで確認 | `npx e2e run --no-cache` (キャッシュを使わずモデルを呼ぶ) |
| 実行前に環境確認 | `npx e2e doctor` |

終了コード: `0` 全件 PASS / `1` テスト失敗 / `2` 設定・コレクションエラー (再試行しない) / `3` エンジン・モデルプロバイダー等の環境失敗。

各テストは `app.clearState()` で初回起動から始まるため、順序に依存せず単体でも通る。

## 3. ペイウォールのストアフロント判定

価格は RevenueCat がストアから取得した実価格で表示されるため、端末の **ストアフロント** によって金額とトライアル表記が変わる。
テストは月額行の価格表記 (通貨記号) からストアフロントを判定し、そのフロントの **厳密な金額セット** だけを assert する (緩い「価格らしきもの」の確認はしない)。

| 判定 | 根拠 | 月額 | 年額 | トライアル表記 | 購入ボタン |
|---|---|---|---|---|---|
| JP | `月額 ¥…` | `¥680` | `¥4,800` | あり (初回 7 日間無料) | `7 日間無料で始める` |
| US | `月額 $…` | `$3.99` | `$29.99` | なし | `年額 $29.99 で始める` |

- 判定できない表記、ストア商品が取得できていない (プラン行が無効) 状態は失敗にする
- 他方のフロントの表記が混ざって表示されていたら失敗にする
- 判定結果は実行ログに `[paywall] storefront=US` の形で出る。`report.json` には assert したロケータ (金額を含む正規表現) が記録される
- **US はこの Mac のシミュレータで実行・確認済み。JP は未実行**: `src/app/paywall.tsx` の表示ロジック (RevenueCat の `priceString`、`introPrice` の有無での分岐) から導いた表記にしている。JP のストアフロントで初回実行した時に失敗したら、失敗時の画面 (`screen-at-failure.txt`) の実表記に合わせて `PAYWALL_STOREFRONTS.JP` を更新する。推測で足さない
- JP でトライアルが表示されるかはストア側のイントロオファー (`annualHasFreeTrial`) に依存する。JP でトライアル表記がない・金額が違う場合はアプリではなく ASC の商品設定を確認する
- 新しいフロントで実行する場合は `PAYWALL_STOREFRONTS` に実表記を追加する (実表記のみ)
- 課金価格・ペイウォール文言はアプリ側の正本 (`src/features/billing/`) のまま。テスト側のアサーションだけを変える

## 4. 失敗時の trace の読み方

1. ターミナル末尾の `Failed` セクションを見る (失敗行・エラーコード・`❯ trace` のパス)
2. `.e2e/results/<test>/trace.md` を開く。順に:
   - 冒頭の `Look at:` / `Expected:` / `Observed:` — 何を期待して何が見えたか
   - `Waited:` — 待っている間に読めた値。ずっと同じ値なら期待違いかアプリの不具合、値が動くなら競合
   - 各ステップの `screen` 変化 — 操作後 `unchanged` ならタップが効いていない
   - エージェントステップは `cache` の判定 (`replayed` / `missed`) とモデルの最終ターン
   - `## Screen at failure` — 失敗時のアクセシビリティツリー (`attempt-<n>/screen-at-failure.txt` と同じ)
3. 直すのはその evidence から。フローを最初から手で踏み直さない

主なエラーコード:

| コード | 意味 | 対処 |
|---|---|---|
| `LOCATOR_NOT_FOUND` | ロール・名前が違う、画面が開いていない | 失敗時のツリーにある名前と照合する |
| `LOCATOR_AMBIGUOUS` | 2 つ一致した | スコープを絞る / `filter` / `exact` |
| `ASSERTION_FAILED` | 期待違い、または状態が `assertionTimeout` (15 秒) 以内に確定しない | `Observed:` と比較、`{ timeout }` |
| `STEP_TIMEOUT` / `STEP_BUDGET_EXHAUSTED` | エージェントの目的が大きい・曖昧 | 指示を畳み込む (現行は 90 秒・6 ステップ) |
| `MODEL_PROVIDER_FAILED` | Ollama に届かない | EVO の Ollama と `glm-4.7-flash` の稼働を確認 |
| `REPLAY_STALE` | `--strict-cache` 時にコミット済みの記録が再生できない | read-write で再実行してキャッシュを更新 |

エージェントステップがタイムアウト・失敗したときは、テストが同じ導線をスクリプトで実行して先へ進む (`[agent step failed: …]` → `[lesson navigation] scripted`)。到達は `expect` で必ず確認するので、結果自体は PASS になりうるが、ログに `scripted` が出ていたらエージェント側 (モデル or 指示) の衰退シグナルとして点検する。

フォールバック **しない** エラー (`[agent step fatal: …]` で即失敗): エージェントステップと goal の通常の失敗 (category `test`: ステップのタイムアウト・アサーション失敗) 以外のすべて (テスト全体の期限切れ `TEST_TIMEOUT`、E2EError に分類できない未知のエラーも含む)。モデルサーバーに届かない (`MODEL_PROVIDER_FAILED`、終了コード 3)、エンジン・シミュレータの断 (`ENGINE_FAILURE` 等)、設定エラー (`REPLAY_STALE` / `POLICY_DENIED` 等、終了コード 2)、中断。環境が壊れたままスクリプトだけで通っても検証にならないため。

## 5. 再生キャッシュ (`.e2e/cache/`)

エージェントステップの操作記録 (tap の対象など)。**コミット対象** (エージェントステップが 1 箇所なのでエントリは 1 ファイル)。2 回目以降はモデルを呼ばずに記録を再生する (実行ログの `Cache 1 replayed`、`report.json` の `run.usage.modelTokens` が 0)。

- 生成物 (`report.json` / `results/` / `timings.json`) は `.gitignore` で除外している
- 一覧: `npx e2e cache ls`、全削除: `npx e2e cache clear`
- キャッシュのキーは テスト名 (describe / test のタイトル) ・ファイル名・指示文 (`agent.act` の文言) ・`params`。これらを変えると新しいキーになり、モデルが呼ばれて記録が作られる

### キャッシュを再生成する

```bash
npx e2e cache clear                 # または .e2e/cache/ を削除
npm run test:e2e                    # 1 回目: モデルを呼んで記録を作る (Cache 1 missed)
npm run test:e2e                    # 2 回目: 再生できること (Cache 1 replayed)
git add .e2e/cache && git commit    # 更新されたエントリをコミット
```

- アプリの画面・文言 (初期おすすめレッスン・既定目標・カード文言を含む) を変えたら必ず再生成する (古い記録のままでも、到達確認が通れば PASS になる)
- 再生成後は `ls .e2e/cache` でエントリが 1 つ (`npx e2e cache stats` で entries 1) であることを確認する。テスト名・指示文を変えると別ハッシュのファイルが増え、旧ファイルは自動削除されない
- 節目 (リリース前・指示文変更後) には `npx e2e run --no-cache` を 1 回実行し、モデルがライブで導線を通せること (`[lesson navigation] agent`、`Cache 1 missed`) を確認する
- キャッシュには画面のアクセシビリティ文字列がそのまま記録される。現在はホーム・レッスン画面のみで秘密は含まれないが、アカウント情報等を扱う画面へエージェントステップを広げる場合は記録内容を点検してからコミットする
- CI (環境変数 `CI`) ではキャッシュは read-only になる

## 6. 制約

- アプリ本体コード (`src/`) はテストのために変えない。testID 等が本当に必要なら最小限に留め PR に一覧化する
- エージェントステップを増やさない (現行 1 箇所)。診断フローはロケータのみ
- 購入・プラン選択・「購入を復元」は押さない (表示の確認のみ)
- 従量課金のモデル API を設定しない。ローカル Ollama が止まっていたら `MODEL_PROVIDER_FAILED` で止まって報告する
