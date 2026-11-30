# 月次振り返り手順 (獲得・継続・収益)

最終更新: 2026-11-30 (v1.11 / build 20。初版。ドライランは §5)

月に 1 回、前月の KPI 実測を **誤りなく再現できる形** で集め、翌月の一手を決めるための手順。
KPI の定義 (集計式・イベント名・注意点) は `docs/metrics-map.md` §4 の正本を参照し、本書は
**手順・取得元・時期・未取得項目の扱い** だけを書く (定義を二重管理しない)。

- 対象 KPI: K1 レッスン完走率 / K3 復習完走率 / K5 ペイウォール CVR / K6 D1・D7 継続 / North Star
  (加えて補助で K2・K4・K7・収益)。目標値は `docs/metrics.md` §6。
- 月次の **最終値の確定記入と月次判定** は翌月初旬の月次作業で行う。リリース版ではドライラン (手順の実走) まで。

## 1. タイムライン

| 時点 | やること | 根拠 |
|---|---|---|
| 毎週月曜 (または火曜) | §3 の週次判断シートを前週分作る (7 日窓) | 週ごとの歪みを見て、月次で驚かない |
| 月初 2〜3 営業日目 | 前月分を **月次シート** に確定して記入 (`docs/evidence/monthly/YYYY-MM.md` を新規作成) | GA4 の日次データは 24〜48 時間遅れ、標準レポートは最長 3 日で確定するため月初 2 日目以降に集める |
| 同日 | ASC の売上・サブスクは **1〜2 週間遅れ** で確定する。当月初日時点では「暫定」、`docs/evidence/monthly/` に暫定値と確定待ちの印を付け、中旬に確定値を追記 | App Store Connect Sales and Trends の集計遅延 |
| 同日 | 判定 (目標対比・前月比) と翌月の一手をシート末尾に書き、issue を切る | 「KPI への一手」を作業につなげる |

## 2. 取得元 (どこから何を取るか)

| 分類 | 項目 | 取得元 | 取得方法 | 時期 |
|---|---|---|---|---|
| 継続 | K1 / K3 / K2 / K4 / K7 / North Star | GA4 プロパティ `565384874` (Firebase「mimitore」) | **GA4 探索** で保存クエリを走らせ CSV を落とす (§4)。または GA4 Data API (`analyticsdata.googleapis.com/v1beta/properties/565384874:runReport`) | 月次は月初 2 日目以降 (前月 `startDate=前月初日`, `endDate=前月末日`) |
| 継続 | K6 D1 / D7 | GA4 **維持レポート** (初回起動ユーザーのリテンション、`first_open` 起点) | コンソールのレポート (API はコホートの取得が複雑なためコンソール正) | 同上。D7 は前月末週のコホートが確定しきらないため、前月 **25 日以前** の初回起動コホートで見る旨を併記 |
| 収益 | K5 ペイウォール CVR | GA4 (ユーザー単位: `paywall_viewed` を持つユーザー数 ÷ `purchase_completed` を持つユーザー数。`product_id` ≠ `restored`) | 探索のユーザー数指標。**`docs/metrics-map.md` §4 K5 の注意 (イベント数の比にしない) を守る** | 同上 |
| 収益 | 売上・サブスク登録数・解約率・継続率 | **App Store Connect**「Sales and Trends」(売上とトレンド) /「サブスクリプション」 | コンソールから月次 CSV を落とす (`docs/evidence/monthly/` に保存)。API (`/v1/salesReports`) は `vendorNumber` が必要 | **1〜2 週間遅れ**。月初は暫定 |
| 収益 | 購入件数の裏取り | RevenueCat ダッシュボード (顧客数・有効サブスク・チャーン) | コンソール (API キーは本リポジトリで管理しない) | 任意。ASC と食い違うときの突合用 |
| 獲得 | App Store インプレッション・プロダクトページビュー・ダウンロード数・転換率 | App Store Connect「App Analytics」 | コンソールから CSV | 1〜2 日遅れ |
| 獲得 | レビュー数・評価 | iTunes Lookup (`https://itunes.apple.com/lookup?id=6837503600&country=jp`) → `averageUserRating` / `userRatingCount` | `curl` で取得 (API キー不要) | 即時 |
| リリース | 各版の公開日時・承認所要 | iTunes Lookup (`version`, `currentVersionReleaseDate`) + ASC API (`appStoreVersions`) | `docs/appstore/submissions.md` の台帳と突合 | 即時 |
| 品質 | クラッシュフリー ユーザー | Firebase Crashlytics コンソール | コンソール (確認のみ、数値をシートに記入) | 任意 |

## 3. 週次判断シート (手作業。スクリプトは未整備)

**現状 (2026-11-30): 週次判断シートを生成するスクリプトはリポジトリに存在しない。** `scripts/` は
`generate-icon.swift` / `release/` / `tests/` のみで、asc-submit にも GA4 連携は無い。本版では手順を固定し、
スクリプト化 (GA4 Data API → CSV/Markdown 変換) は次版候補とする (`docs/metrics-map.md` §5 に D-13 として記録)。

手順 (所要 15〜20 分):

1. GA4 探索で §4 の保存クエリ「Weekly KPI」を開き、期間を前週 (月〜日) に変えて実行する。
2. 結果を CSV で出力し、`docs/evidence/weekly/YYYY-Www.md` に次の表で転記する (数値だけ。判定は書かない)。

   | 週 | 完走率 K1 | 復習完走率 K3 | ペイウォール CVR K5 | North Star (週 3 回以上完了ユーザー) | 前週比 | 気づき |
   |---|---|---|---|---|---|---|

3. ASC の売上は週次では見ない (遅延が大きいため)。月次のみ。
4. 気づきは事実だけを書き、対応は月次判定に持ち越す (週次で施策を変えない)。

## 4. GA4 探索の保存クエリ (設定はオーナー作業。1 回だけ)

探索 (Explore) →「自由形式」で次の設定にし、名前を付けて保存する。**GA4 上で真偽値は文字列 `true` / `false`** (`docs/metrics-map.md` §6-3)。

| クエリ名 | 指標 | ディメンション | フィルタ / 条件 |
|---|---|---|---|
| `Weekly KPI` (週次) / `Monthly KPI` (月次) | `イベント カウント`、`ユーザー数`、`合計ユーザー数` | `イベント名` | `イベント名` が `lesson_started`, `lesson_completed`, `lesson_abandoned`, `weak_phrase_playlist_finished`, `paywall_viewed`, `purchase_completed`, `onboarding_completed`, `app_first_open` のいずれか |
| `Monthly KPI detail` (月次のみ) | `イベント カウント` | `イベント名` × `completed` / `product_id` / `progress_bucket` | 上記と同じイベント集合。K3 の `completed = "true"`、K5 の `product_id` (月額・年額・`restored` 区別)、K1 の `progress_bucket` 別で使う |

出力 → 「CSV をダウンロード」→ `docs/evidence/monthly/` (月次) または手元 (週次) に保存する。
API で取る場合は同じイベント集合を `inListFilter` で指定し、`metrics` に `eventCount` と `totalUsers` を入れる
(ドライラン時のリクエスト例は §5)。

## 5. ドライラン結果 (2026-11-30、v1.11)

**本ドライランは手順の実走確認であり、2026-11 の最終値の確定記入ではない。** 数値の記入は 12 月初旬の月次作業で行う。

| 取得元 | 結果 | 詳細 |
|---|---|---|
| iTunes Lookup | **取得可** | `version=1.10`, `currentVersionReleaseDate=2026-11-30T00:09:29Z` |
| ASC API 版状態 | **取得可** | v1.10 = `READY_FOR_SALE` / `AFTER_APPROVAL`、build 19 VALID。`asc-submit versions` / `status` で同じ値 |
| ASC API Sales and Trends (`/v1/salesReports`) | **未取得** | `vendorNumber` が未解決のため 400 (`Invalid vendor number`)。`Accept: application/a-gzip` が必要 (JSON は 406)。vendor 番号は ASC「売上とトレンド」→「レポート」画面に表示される。次回までにオーナーが確認し、環境変数 `ASC_VENDOR_NUMBER` として渡す (秘密情報ではないが docs には書かない) |
| ASC API IAP 一覧 (`/v1/inAppPurchases`) | **未取得** | API キー権限で 403。サブスク件数はコンソールで見る |
| GA4 Data API | **未取得** | `gcloud` ADC は `invalid_grant` (失効)、ユーザートークンはスコープ不足で 403 `insufficient authentication scopes`。**是正**: `gcloud auth application-default login --scopes=https://www.googleapis.com/auth/analytics.readonly` をオーナーがブラウザで実施 (本セッションでは未実施)。実施前は GA4 コンソールの探索で代替 |
| GA4 コンソール (探索・維持レポート) | **未実施** | ブラウザ操作が必要なため本セッションでは未実施。§4 のクエリ定義は `docs/metrics-map.md` §4 から機械的に起こしたもの |
| 週次判断シート生成スクリプト | **存在しない** | §3 参照。手順を docs に固定した |

ドライランで使った GA4 Data API リクエスト (認証整備後にそのまま使える):

```json
POST https://analyticsdata.googleapis.com/v1beta/properties/565384874:runReport
{"dateRanges":[{"startDate":"2026-11-01","endDate":"2026-11-30"}],
 "metrics":[{"name":"eventCount"},{"name":"totalUsers"}],
 "dimensions":[{"name":"eventName"}],
 "dimensionFilter":{"filter":{"fieldName":"eventName","inListFilter":{"values":
   ["lesson_started","lesson_completed","lesson_abandoned","weak_phrase_playlist_finished",
    "paywall_viewed","purchase_completed","onboarding_completed","app_first_open",
    "lesson_resume_offered","lesson_resume_chosen","lesson_quiz_answered"]}}},
 "limit":50}
```

## 6. 未取得項目の扱い (ルール)

1. **未取得は「未取得」と書き、0 を入れない。** 0 と未取得は判断が逆になる (CVR 0% と CVR 不明は別)。
2. 未取得項目を含む月は、**その KPI の月次判定をしない**。判定は「判定保留 (GA4 未取得)」と書き、翌月へ持ち越す。
3. 売上は月初に暫定値を取り、中旬に確定値で上書きする。暫定と確定を両方残す (`暫定: 680 円 → 確定: 1,360 円` のように)。
4. 取得に必要な準備 (ADC の再認証、vendor 番号の確認、保存クエリの作成) は `docs/metrics-map.md` §6 (オーナー作業) に追記し、
   次の月次作業の前に潰す。

## 7. 是正 (ドライランで見つけ、本版で反映したもの)

| # | 是正 | 反映先 |
|---|---|---|
| 1 | 月次手順が docs に存在しなかった | 本書を新設 |
| 2 | 週次判断シートの生成スクリプトが存在しない (手順だけが想定されていた) | §3 に手作業手順を固定、スクリプト化を D-13 として記録 |
| 3 | GA4 Data API の認証が失効・スコープ不足 | §5 に是正コマンドを明記 |
| 4 | `salesReports` は JSON でなく `application/a-gzip` 固定、`vendorNumber` 必須 | §2・§5 に明記 |
| 5 | `docs/metrics-map.md` §6 に「12月の実測判断の前に確認する」項目があったが月次手順が無かった | 本書 §1 から §6 を参照させる |
