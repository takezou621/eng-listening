# 月次振り返り手順 (獲得・継続・収益)

最終更新: 2026-12-02 (v1.14 / build 23。本番実施の第 2 段の記録は §10、第 1 段は §9。実施結果は `docs/evidence/monthly/2026-11.md`。最終確認は §8、ドライランは §5)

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
| 月初 2〜3 営業日目 (K6 D1・D7 は別扱い) | **K6 の D7 は「作業日 − 10 日」以前に初回起動したコホートだけを確定値として記入する** (D1 は「作業日 − 4 日」以前)。例: 12/2 作業なら D7 は 11/22 以前、D1 は 11/28 以前のコホート。それより後のコホート (D7 なら 11/23〜11/30、D1 なら 11/29〜11/30) は「未確定」と書き、翌月の月次シートで確定値を追記する | 対象日 (D7 = 初回起動日 + 7 日、D1 = + 1 日) が終わった後、**GA4 の日次データの遅れ (24〜48 時間、§1 冒頭) の上限 48 時間が経過**して初めて確定する (= 初回起動日 + 10 日 / + 4 日の 0 時以降)。v1.11 の「− 8 日 / − 2 日」は対象日が終わった直後で遅延を全く含まず、11/24 夜コホートの D7 (12/1 夜) が 12/2 の作業時点でまだ揃っていなかった (v1.12 レビュー指摘) |

## 2. 取得元 (どこから何を取るか)

| 分類 | 項目 | 取得元 | 取得方法 | 時期 |
|---|---|---|---|---|
| 継続 | K1 / K3 / K2 / K4 / K7 / North Star | GA4 プロパティ `565384874` (Firebase「mimitore」) | **GA4 探索** で保存クエリを走らせ CSV を落とす (§4)。K7 と North Star は **ユーザー単位の集計が必須** (イベント合計では出ない)。または GA4 Data API (`analyticsdata.googleapis.com/v1beta/properties/565384874:runReport`) | 月次は月初 2 日目以降 (前月 `startDate=前月初日`, `endDate=前月末日`) |
| 継続 | K6 D1 / D7 | GA4 **維持レポート** (初回起動ユーザーのリテンション、`first_open` 起点) | コンソールのレポート (API はコホートの取得が複雑なためコンソール正) | 同上。ただし D7 は §1 のとおり **作業日 − 10 日以前の初回起動コホートだけ** (D1 は − 4 日以前) を確定値にする (月末コホートは未確定として翌月に持ち越す) |
| 収益 | K5 ペイウォール CVR | GA4 (ユーザー単位: **`purchase_completed` (`product_id` ≠ `restored`) を持つユーザー数 ÷ `paywall_viewed` を持つユーザー数**。分子 < 分母) | 探索のユーザー数指標。**`docs/metrics-map.md` §4 K5 の注意 (イベント数の比にしない) を守る** | 同上 |
| 収益 | 売上・サブスク登録数・解約率・継続率 | **App Store Connect**「Sales and Trends」(売上とトレンド) /「サブスクリプション」 | コンソールから月次 CSV を落とす (`docs/evidence/monthly/` に保存)。API (`/v1/salesReports`) は `vendorNumber` が必要 | **1〜2 週間遅れ**。月初は暫定 |
| 収益 | 購入件数の裏取り | RevenueCat ダッシュボード (顧客数・有効サブスク・チャーン) | コンソール (API キーは本リポジトリで管理しない) | 任意。ASC と食い違うときの突合用 |
| 獲得 | App Store インプレッション・プロダクトページビュー・ダウンロード数・転換率 | App Store Connect「App Analytics」 | コンソールから CSV | 1〜2 日遅れ |
| 獲得 | レビュー数・評価 | iTunes Lookup (`https://itunes.apple.com/lookup?id=6837503600&country=jp`) → `averageUserRating` / `userRatingCount` | `curl` で取得 (API キー不要) | 即時 |
| リリース | 各版の公開日時・承認所要 | iTunes Lookup (`version`, `currentVersionReleaseDate`) + ASC API (`appStoreVersions`) | `docs/appstore/submissions.md` の台帳と突合 | 即時 |
| 品質 | クラッシュフリー ユーザー | Firebase Crashlytics コンソール | コンソール (確認のみ、数値をシートに記入) | 任意 |

## 3. 週次判断シート (手作業。スクリプトは未整備)

**現状 (2026-12-01): 週次判断シートを生成するスクリプトはリポジトリに存在しない。** `scripts/` は
`generate-icon.swift` / `release/` / `tests/` のみで、asc-submit にも GA4 連携は無い (v1.13 で再確認、§9)。v1.11 で手順を固定し、
スクリプト化 (GA4 Data API → CSV/Markdown 変換) は次版候補とする (`docs/metrics-map.md` §5 に D-13 として記録)。

手順 (所要 15〜20 分)。**各 KPI を出せるクエリは違う** (§4)。1 つのクエリで全 KPI を埋めようとしない。

1. GA4 探索で §4 の保存クエリを開き、期間を前週 (月〜日) に変えて実行する。
   - `KPI events` (§4) → K1 (完走率)、K2、K4
   - `KPI detail` (§4) → K3 (`completed = "true"` のみ分子)、K5 の **ユーザー数** (§2 の式)
   - `North Star` (ユーザー別完了回数) → North Star
   - K7 は週次では見ない (コホートが月単位のため)。
2. 結果を CSV で出力し、`docs/evidence/weekly/YYYY-Www.md` に次の表で転記する (数値だけ。判定は書かない)。

   | 週 | 完走率 K1 | 復習完走率 K3 | ペイウォール CVR K5 | North Star (週 3 回以上完了ユーザー) | 前週比 | 気づき |
   |---|---|---|---|---|---|---|

3. ASC の売上は週次では見ない (遅延が大きいため)。月次のみ。
4. 気づきは事実だけを書き、対応は月次判定に持ち越す (週次で施策を変えない)。

## 4. GA4 探索の保存クエリ (設定はオーナー作業。1 回だけ)

探索 (Explore) →「自由形式」で次の設定にし、名前を付けて保存する。**GA4 上で真偽値は文字列 `true` / `false`** (`docs/metrics-map.md` §6-3)。
共通のイベント集合 (フィルタ「イベント名 が 次のいずれか」): `lesson_started`, `lesson_completed`, `lesson_abandoned`,
`weak_phrase_playlist_finished`, `paywall_viewed`, `purchase_completed`, `purchase_started`, `paywall_plan_selected`,
`lesson_quiz_answered`, `lesson_quiz_shown`, `lesson_quiz_skipped`, `lesson_resume_offered`, `lesson_resume_chosen`,
`onboarding_completed`, `onboarding_skipped`, `app_first_open`。

| クエリ名 | 指標 | ディメンション | フィルタ / 条件 | 出る KPI |
|---|---|---|---|---|
| `KPI events` (週次・月次共通) | `イベント カウント`、`ユーザー数` | `イベント名` | 共通イベント集合 | **K1** = `lesson_completed` ÷ (`lesson_completed` + `lesson_abandoned`)、**K2**、**K4** の分母 (件数比でよい KPI) |
| `KPI detail` (週次・月次共通) | `イベント カウント`、`ユーザー数` | `イベント名` × `completed` / `product_id` / `correct` / `choice` / `progress_bucket` | 共通イベント集合 | **K3** = `weak_phrase_playlist_finished` の `completed = "true"` ÷ 同イベント全体 (件数比)。**K4** = `lesson_quiz_answered` の `correct = "true"` ÷ 全体。**K2** = `lesson_resume_chosen` の `choice = "resume"` ÷ `lesson_resume_offered`。**K5** = `purchase_completed` (`product_id` ≠ `restored`) の **ユーザー数** ÷ `paywall_viewed` の **ユーザー数** (ユーザー数指標を使う。イベント カウントの比は使わない — `docs/metrics-map.md` §4 K5) |
| `North Star` | `ユーザー数` | `ユーザー ID` (または `アプリ インスタンス ID`) | 共通イベント集合のうち `lesson_completed` のみ。**セグメント**: 「`lesson_completed` のイベント カウント ≥ 3」を期間内で作成 | セグメントに該当する **ユーザー数** = North Star (週 = 週 3 回以上、月 = 月 12 回以上に読み替えるときは同様に閾値を変える)。イベント合計をユーザー数で割った値では**ない** |
| `K7 cohort` (月次のみ) | `ユーザー数` | `初回起動日` (または `ユーザー ID` + `初回起動日`) | セグメント: 「`app_first_open` を持つユーザー」のうち、同じ期間内に `onboarding_completed` を持つ / `onboarding_skipped` を持つ | **K7** = `onboarding_completed` を持つ初回起動ユーザー数 ÷ 初回起動ユーザー数。期間内の全ユーザーを分母にしない (期間前に初回起動したユーザーが分子だけに入り 100% を超える — `docs/metrics-map.md` §4 K7) |

- K6 (D1 / D7) は探索ではなく GA4 **維持レポート** (新規ユーザーのリテンション、`first_open` 起点) を使う。コホートの確定時期は §1。
- 探索の「セグメント」は ユーザー単位の条件 (期間内のイベント回数など) を作れる。ユーザー ID を出力に含めると個人の特定につながるため、**CSV にはユーザー数だけを残し、ユーザー ID 列は保存しない** (`docs/metrics.md` §1 の個人情報方針)。
- 出力 → 「CSV をダウンロード」→ `docs/evidence/monthly/` (月次) または手元 (週次) に保存する。
- API で取る場合は `KPI events` / `KPI detail` 相当を `runReport` (`inListFilter` + `eventCount` / `totalUsers`) で再現できるが、
  **North Star と K7 は Data API ではコホート (ユーザー単位の条件付き集計) が必要なため BigQuery エクスポート** (`docs/metrics.md` §1、日次リンク済み) で
  `SELECT COUNT(DISTINCT user_pseudo_id) FROM … GROUP BY user_pseudo_id HAVING COUNT(*) >= 3` の形で数える。ドライラン時のリクエスト例は §5。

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

ドライランで使った GA4 Data API リクエスト (認証整備後にそのまま使える。`KPI events` 相当 = K1・K2・K4 のみ。
K3・K5 は `dimensions` に `completed` / `product_id` を追加、North Star・K7 は BigQuery エクスポートで集計 — §4):

```json
POST https://analyticsdata.googleapis.com/v1beta/properties/565384874:runReport
{"dateRanges":[{"startDate":"2026-11-01","endDate":"2026-11-30"}],
 "metrics":[{"name":"eventCount"},{"name":"totalUsers"}],
 "dimensions":[{"name":"eventName"}],
 "dimensionFilter":{"filter":{"fieldName":"eventName","inListFilter":{"values":
   ["lesson_started","lesson_completed","lesson_abandoned","weak_phrase_playlist_finished",
    "paywall_viewed","purchase_started","purchase_completed","paywall_plan_selected",
    "onboarding_completed","onboarding_skipped","app_first_open",
    "lesson_resume_offered","lesson_resume_chosen","lesson_quiz_answered",
    "lesson_quiz_shown","lesson_quiz_skipped"]}}},
 "limit":50}
```

## 6. 未取得項目の扱い (ルール)

1. **未取得は「未取得」と書き、0 を入れない。** 0 と未取得は判断が逆になる (CVR 0% と CVR 不明は別)。
2. 未取得項目を含む月は、**その KPI の月次判定をしない**。判定は「判定保留 (GA4 未取得)」と書き、翌月へ持ち越す。
3. 売上は月初に暫定値を取り、中旬に確定値で上書きする。暫定と確定を両方残す (`暫定: 680 円 → 確定: 1,360 円` のように)。
4. 取得に必要な準備 (ADC の再認証、vendor 番号の確認、保存クエリの作成) は `docs/metrics-map.md` §6 (オーナー作業) に追記し、
   次の月次作業の前に潰す。

## 7. 是正 (ドライランで見つけ、v1.11 で反映したもの)

| # | 是正 | 反映先 |
|---|---|---|
| 1 | 月次手順が docs に存在しなかった | 本書を新設 |
| 2 | 週次判断シートの生成スクリプトが存在しない (手順だけが想定されていた) | §3 に手作業手順を固定、スクリプト化を D-13 として記録 |
| 3 | GA4 Data API の認証が失効・スコープ不足 | §5 に是正コマンドを明記 |
| 4 | `salesReports` は JSON でなく `application/a-gzip` 固定、`vendorNumber` 必須 | §2・§5 に明記 |
| 5 | `docs/metrics-map.md` §6 に「12月の実測判断の前に確認する」項目があったが月次手順が無かった | 本書 §1 から §6 を参照させる |

## 8. 本番実施前の最終確認 (2026-11-30 23:44 JST、v1.12)

12 月初旬の月次作業の前に、ドライラン (§5) で未取得だった項目と手順の実走性を再確認した。**本確認も 2026-11 の最終値の記入ではない。**

| 確認項目 | 結果 | 本番までに必要なこと |
|---|---|---|
| iTunes Lookup | **取得可** (v1.11 = `2026-11-30T14:35:12Z`。公開日時の突合に使う) | なし |
| ASC API 版状態 (`asc-submit versions` / `status`) | **取得可** (v1.11 = READY_FOR_SALE / build 20 VALID) | なし |
| ASC Sales and Trends (`/v1/salesReports`) | **未取得**。`ASC_VENDOR_NUMBER` は未設定 (本マシン・リポジトリともに値を置かない) | オーナーが ASC「売上とトレンド」→「レポート」で vendor 番号を確認し、実行時だけ環境変数 `ASC_VENDOR_NUMBER` として渡す。**月初は暫定値、中旬に確定値** (§1) |
| GA4 Data API (`gcloud` ADC) | **未取得**。`gcloud auth application-default print-access-token` が `invalid_grant` (再確認時も失効したまま) | オーナーがブラウザで `gcloud auth application-default login --scopes=https://www.googleapis.com/auth/analytics.readonly` を実施。**実施前は GA4 コンソールの探索 (§4) で代替** (コンソールなら認証整備は不要) |
| GA4 コンソール (探索・維持レポート) | **未実施** (ブラウザ操作が必要なため agent では実施不可)。保存クエリ (§4) の作成も未確認 | オーナーが §4 の 4 クエリ (`KPI events` / `KPI detail` / `North Star` / `K7 cohort`) を作成。**月次作業の 2〜3 日前に 1 回だけ行う** (初回のみ) |
| 週次判断シートの生成スクリプト | **存在しない** (再確認: `scripts/` は `generate-icon.swift` / `release/appstore-spec.py` / `release/appstore-upload.sh` / `tests/*.test.mjs` のみ、最終変更 `bdf520c`。asc-submit にも GA4 連携なし) | 週次は **§3 の手作業** (GA4 探索 → CSV → `docs/evidence/weekly/YYYY-Www.md` に転記)、月次は **§1・§2・§4・§6 と下のチェックリスト** (`docs/evidence/monthly/YYYY-MM.md` に転記) で行う。スクリプト化は D-13 のまま次版候補 |
| `docs/evidence/monthly/` `docs/evidence/weekly/` | **未作成** | 初回の月次・週次作業でディレクトリを作成してファイルを置く |

### 本番実施チェックリスト (12 月初旬、`docs/evidence/monthly/2026-11.md` を新規作成)

1. **作業日を決める**: 12 月 2〜3 営業日目以降。D7 の確定コホートは「作業日 − 10 日」以前、D1 は「作業日 − 4 日」以前 (初回起動日 + 7 / + 1 日の対象日が終わり、GA4 の遅れ 48 時間も経過していること。§1)。
2. **認証を潰す**: GA4 コンソールにログインできることを確認 (Data API を使う場合のみ ADC の再認証)。Sales and Trends を API で取る場合のみ `ASC_VENDOR_NUMBER` を用意。
3. **K1〜K5・North Star・K7** を §4 のクエリで取得 (月次は期間を `2026-11-01`〜`2026-11-30` にする)。**North Star のセグメント閾値は月次では `lesson_completed` ≥ 12 に変える** (セグメントは週次の ≥ 3 のままだと「月 3 回以上」になり別の指標になる — §4)。`KPI detail` で `completed` / `choice` / `progress_bucket` 等のパラメータで割る場合は、事前に `docs/metrics-map.md` §6-2 のカスタム定義の登録状況を確認する (未登録のパラメータは探索に出ない)。ユーザー ID 列は保存しない。
4. **K6 D1 / D7** を維持レポートから取得。月末コホートは「未確定」と書く。
5. **売上・サブスク** を ASC コンソールから暫定で取得し「暫定」の印を付ける (§6-3)。
6. **取得できなかった項目は「未取得」** と書き、その KPI の月次判定は「判定保留」にする (§6-1, §6-2)。**0 を入れない**。
7. **獲得** (App Analytics のインプレッション・プロダクトページビュー・ダウンロード数・転換率、レビュー数・評価) を ASC コンソールと iTunes Lookup から取得する (§2)。
8. 判定 (目標対比・前月比。初回は前月比なし) と翌月の一手をシート末尾に書き、issue を切る。

## 9. 本番実施 第 1 段の記録 (2026-12-01 08:34 JST、v1.13)

第 1 段では、API / Lookup で **その場で取得できる最終値** を `docs/evidence/monthly/2026-11.md` に記入し、未取得項目の
取得元・取得可能時期・扱いを確定した。**月次判定の最終結論は出していない** (第 2 段で実施)。

| 項目 | 結果 | 詳細 |
|---|---|---|
| ASC API 版状態・build | **取得可 → 記入済み** | 1.0.1 〜 1.12 が全て READY_FOR_SALE (§10 で初回版が `1.0.1` と判明。当時 `1.0` と記した)。v1.12 = build 21 VALID (`usesNonExemptEncryption = false`) |
| iTunes Lookup `currentVersionReleaseDate` | **取得可 → 記入済み** | v1.12 = `2026-11-30T23:23:33Z` (08:23:33 JST)。**jp は 08:33 JST 時点でまだ 1.11 を返した** (US は 1.12)。版の公開判定は ASC API を正とする |
| iTunes Lookup レビュー数・評価 | **取得可 → 記入済み** | `userRatingCount = 0` / `averageUserRating = 0` (レビュー 0 件)。未取得ではなく確定値の 0 |
| GA4 Data API (`gcloud` ADC) | **未取得** (§8 から変化なし) | `gcloud auth application-default print-access-token` が `invalid_grant`。是正は §5 のオーナー作業 |
| GA4 コンソール (探索・維持レポート) | **未実施** | ブラウザ操作が必要。K1〜K7・North Star は全て「未取得」で記入 |
| ASC Sales and Trends (`/v1/salesReports`) | **未取得** (§8 から変化なし) | `ASC_VENDOR_NUMBER` 未設定。売上・サブスクは「未取得」で記入 (暫定値も未取得) |
| ASC App Analytics (獲得) | **未取得** | 当時は本表で「API では取得不可 (コンソールのみ)」、シート `2026-11.md` §2.3 で「追加の権限が必要」と記載 (どちらも実測は `/v1/analyticsReports` の 403 のみ。§10 で Analytics Reports API の実測結果へ更新)。オーナーの CSV 取得待ち |
| 週次判断シートの生成スクリプト | **存在しない** (再確認) | 下記 |

### 週次判断シートの生成手順の再確認 (§3)

2026-12-01 08:35 JST、`main` (`3db7fe0`) で再確認した。

- `scripts/` の構成は `generate-icon.swift` / `release/appstore-spec.py` / `release/appstore-upload.sh` /
  `tests/completionFlow.test.mjs` / `tests/modelSegmentStop.test.mjs` の 5 ファイルのみ (前回の §8 から変化なし。
  `scripts/` を最後に触れたコミットは `bdf520c` = v1.10 の申請記録 PR)。
- `scripts/` と asc-submit (`~/dev/asc-submit`) に `analyticsdata` / `ga4` / `bigquery` / `runReport` の参照は **0 件**。
  `package.json` の `scripts` にも GA4 関連のコマンドは無い (`lint` / `typecheck` / `test` のみ)。
- `docs/evidence/weekly/` は **未作成** (週次シートは 1 度も置かれていない)。
- 結論: **週次判断シートは現行 scripts では生成できない。§3 の手作業 (GA4 探索 → CSV → `docs/evidence/weekly/YYYY-Www.md`
  への転記) が唯一の経路** のまま。初回の週次作業 (2026-W48 以降) で `docs/evidence/weekly/` を作成する。
  スクリプト化 (D-13) は GA4 Data API の認証が戻らない限り意味が無いため、**ADC 再認証を先に潰す**ことが前提。

## 10. 本番実施 第 2 段の記録 (2026-12-02 00:13 JST、v1.14)

第 2 段は v1.13 の公開 (2026-12-02 00:01 JST) 直後に手順 6「公開→次版即開始」で実施した。第 1 段で未取得だった項目のうち
**API / Lookup で新たに取得できたもの** を `docs/evidence/monthly/2026-11.md` に記入し、なお未取得の項目の扱いを確定した。
**月次判定の最終結論は出していない** (第 3 段で実施)。

| 項目 | 結果 | 詳細 |
|---|---|---|
| v1.13 の承認・公開 | **取得可 → 台帳に記入済み** | READY_FOR_SALE / build 22 VALID / Lookup `2026-12-01T15:01:18Z` (US・jp ともに 1.13)。`docs/appstore/submissions.md` v1.13 の節 |
| ASC 初回版の版名・build | **取得可 → 記入済み (第 1 段の修正)** | ASC 台帳の初回版は **`1.0.1` / build 7** (`1.0` は存在しない)。第 1 段では「1.0 / build 未取得」としていた |
| iTunes Lookup レビュー数・評価 | **取得可 → 再確認** | `userRatingCount = 0` / `averageUserRating = 0` (変化なし) |
| GA4 Data API (`gcloud` ADC) | **未取得** (§9 から変化なし) | `invalid_grant`。是正は §5 のオーナー作業 |
| GA4 コンソール (探索・維持レポート) | **未実施** | K1〜K7・North Star は全て「未取得」のまま |
| ASC Sales and Trends (`/v1/salesReports`) | **未取得** (§9 から変化なし) | `ASC_VENDOR_NUMBER` 未設定。`Accept: application/json` では 406 (a-gzip が必須、§5 どおり) |
| ASC App Analytics (獲得) | **未取得** (§9 の「API では取得不可」・第 1 段の「追加の権限が必要」から内容を更新: 一覧は取れるが要求が 0 件) | レポート本体 `/v1/analyticsReports` は `GET_INSTANCE` のみ。要求一覧 `GET /v1/apps/{id}/analyticsReportRequests` は取得可だが **0 件** (00:28 JST 実測)。レポート取得には CREATE での要求作成が必須。レポート要求の作成は ASC の状態を変えるため agent では行わない → オーナーが 1 回だけ作成して ID を記録、またはコンソール CSV |
| 週次判断シートの生成スクリプト | **存在しない** (再確認) | 下記 |

### 週次判断シートの生成手順の再確認 (§3)

2026-12-02 00:13 JST、`main` (`bb5d4e2`) で再確認した。

- `scripts/` は `generate-icon.swift` / `release/appstore-spec.py` / `release/appstore-upload.sh` /
  `tests/completionFlow.test.mjs` / `tests/modelSegmentStop.test.mjs` の 5 ファイルのみ (§9 から変化なし。
  `scripts/` を最後に触れたコミットは `bdf520c` のまま)。
- `scripts/` と asc-submit (`~/dev/asc-submit`) に `analyticsdata` / `ga4` / `bigquery` / `runReport` の参照は **0 件**。
  `package.json` の `scripts` にも GA4 関連のコマンドは無い。
- `docs/evidence/weekly/` は **未作成** (週次シートは 1 度も置かれていない)。
- 結論: **週次判断シートは現行 scripts では生成できない。§3 の手作業が唯一の経路** のまま (3 回連続で同じ結論)。
  スクリプト化 (D-13) は ADC 再認証が前提で、**2 版連続 (v1.13・v1.14) で GA4 の未取得が解消されていない**。
  次版は「agent がリリース作業に同乗して転記だけを行い、GA4・売上の取得はオーナーが先行して行う」形に切り替える (§2 の取得元は変えない)。

### 第 3 段 (判定) の開始条件

1. オーナーが GA4 コンソールで §4 の 4 クエリを実行し、結果 (ユーザー数・イベント数だけ。ユーザー ID 列は除く) を `docs/evidence/monthly/` に置く。
   **あわせて維持レポート (K6 D1 / D7、`first_open` 起点・新規ユーザーのリテンション) の結果も同じ場所に置く** (§4 のクエリでは K6 は出ない。ユーザー ID 列は保存しない)。
2. オーナーが ASC コンソールで Sales and Trends (11 月暫定) と App Analytics の CSV を `docs/evidence/monthly/` に置く。
3. **K6 を全コホートで確定させるなら 12/10 以降** (D7 の対象日 = 初回起動日 + 7 日、確定 = 遅延 48 時間込みで + 10 日の 0 時以降。11/30 コホートは対象日 12/7・確定 12/10)。D1 だけなら 12/4 以降 (11/30 コホートの対象日 12/1・確定 12/4)。
4. 揃った時点で `docs/evidence/monthly/2026-11.md` §2 を埋め、§3 の判定と翌月の一手を記入する。
