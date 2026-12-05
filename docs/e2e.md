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
| モデルサーバー | `http://192.168.2.164:11434/v1` (EVO / Ollama, OpenAI 互換)。`glm-4.7-flash` が載っていること |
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
LANG=en_US.UTF-8 npx expo prebuild --platform ios      # ios/ 生成 + pod install
xcodebuild build -workspace ios/app.xcworkspace -scheme app -configuration Release \
  -destination "generic/platform=iOS Simulator" -derivedDataPath /tmp/el-e2e/dd \
  ARCHS=arm64 ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO
```

- 成功すると `/tmp/el-e2e/dd/Build/Products/Release-iphonesimulator/app.app` ができる (`** BUILD SUCCEEDED **`)
- `app.config.ts` (プラグイン設定) やネイティブ依存を変えたら作り直す。`src/` の JS 変更も同梱バンドルに反映されるので作り直す
- 別の場所に作った場合は `E2E_APP_PATH` を指定する
- `pod install` はロケールがないと Ruby が落ちるため `LANG=en_US.UTF-8` を付ける (`docs/operations.md` § と同じ)

## 2. 実行する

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
- 新しいフロントで実行する場合は `PAYWALL_STOREFRONTS` に実表記を追加する (実機で確認した表記のみ。推測で足さない)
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
| `ASSERTION_FAILED` | 期待違い、または状態が 5 秒以内に確定しない | `Observed:` と比較、`{ timeout }` |
| `STEP_TIMEOUT` / `STEP_BUDGET_EXHAUSTED` | エージェントの目的が大きい・曖昧 | 指示を畳み込む (現行は 90 秒・6 ステップ) |
| `MODEL_PROVIDER_FAILED` | Ollama に届かない | EVO の Ollama と `glm-4.7-flash` の稼働を確認 |
| `REPLAY_STALE` | `--strict-cache` 時にコミット済みの記録が再生できない | read-write で再実行してキャッシュを更新 |

エージェントステップがタイムアウト・失敗したときは、テストが同じ導線をスクリプトで実行して先へ進む (`[agent step failed: …]` → `[lesson navigation] scripted`)。到達は `expect` で必ず確認するので、結果自体は PASS になりうるが、ログに `scripted` が出ていたらエージェント側 (モデル or 指示) の衰退シグナルとして点検する。

## 5. 再生キャッシュ (`.e2e/cache/`)

エージェントステップの操作記録 (tap の対象など)。**コミット対象**。2 回目以降はモデルを呼ばずに記録を再生する (実行ログの `Cache 1 replayed`、`report.json` の `run.usage.modelTokens` が 0)。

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

- アプリの画面・文言を変えたら必ず再生成する (古い記録のままでも、到達確認が通れば PASS になる)
- ライブ動作 (モデルが本当に導線を通せるか) を確認したいときは `npx e2e run --no-cache` を 1 回
- CI (環境変数 `CI`) ではキャッシュは read-only になる

## 6. 制約

- アプリ本体コード (`src/`) はテストのために変えない。testID 等が本当に必要なら最小限に留め PR に一覧化する
- エージェントステップを増やさない (現行 1 箇所)。診断フローはロケータのみ
- 購入・プラン選択・「購入を復元」は押さない (表示の確認のみ)
- 従量課金のモデル API を設定しない。ローカル Ollama が止まっていたら `MODEL_PROVIDER_FAILED` で止まって報告する
