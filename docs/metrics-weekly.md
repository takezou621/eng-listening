# ミミトレ 週次計測台帳 (App Store / GA4)

最終更新: 2026-12-21

App Store (ASC) と GA4 の週次の確定値を記録する台帳です。イベントの定義は
[metrics.md](metrics.md)、KPI との対応は [metrics-map.md](metrics-map.md) が正本で、
この台帳はその **値の記録** です。台帳自体は数値を生成しません。

## 1. 記入のルール

- **週は太平洋時間 (PT) の月曜〜日曜**。Sales Report も App Analytics のレポート日も PT 基準のため、
  JST で窓を切らない (1 日ずれる)
- **週の全日がそろった週だけ確定値を書く**。そろっていない週は «未確定» とし、既知の日数と値を備考に書く
- **取得できない値は書かない**。`未取得` と書き、理由 (取得経路・権限・遅延) と確認日時を添える。
  推測値・近似値で埋めない
- 母数が小さい (目安: 週 100 未満) うちは **率で判定しない**。絶対数と前週比の向きだけを読む

## 2. 取得経路

| 指標 | 出典 | 取得方法 |
|---|---|---|
| 初回 DL (代理) | Sales Report (日次 SUMMARY、ベンダー 85006198) の SKU `mimitore-ios`・Product Type `1` / `1F` の Units | `.github/workflows/metrics.yml` が毎日 `metrics-data` ブランチの `data/metrics/sales-daily.csv` に追記 |
| サブスク販売数・売上 | 同 Sales Report の SKU `com.takezou.englistening.premium.monthly` / `.annual` (Product Type `IAY` など) | 同上。`proceeds` は 1 unit あたりの金額なので、行の売上は `units × proceeds` を `proceeds_currency` ごとに合算する (換算しない) |
| 表示・ページ閲覧 (日次ユニークの合計)・初回 DL (正本) | App Analytics API の ONGOING リクエスト `147c8782…` の «App Store Discovery and Engagement Standard» / «App Downloads Standard» | 同 workflow が `metrics-data` の `app_store_discovery_and_engagement_standard.csv` / `app_downloads_standard.csv` に追記 |
| 過去分の表示・ページ閲覧・初回 DL (正本) | App Analytics API の ONE_TIME_SNAPSHOT リクエスト `62f311bc…` | 手動で取得して台帳に転記 (下の «未取得項目») |
| レッスン開始・完了などのアプリ内イベント | GA4 プロパティ 565384874 (33eigo) | **未接続** (下の «未取得項目») |

`metrics-data` ブランチは main にマージしないデータ専用ブランチです。読むときは
`git fetch origin metrics-data && git show FETCH_HEAD:data/metrics/sales-daily.csv` のようにします。

表示とページ閲覧の列は **週次ユニーク数ではありません**。API のレポートには週単位で重複を除いた値が無いため、
内訳行 (ソース × ページ種別 × 端末 × 地域 × 日) の `Unique Counts` を週の 7 日分合計した値
(«日次ユニークの合計») を記録します。同じ端末が複数の日・行に現れると重複して数えるので、
ASC 分析の画面の週次ユニーク値より大きくなり得ます。週どうしの比較はこの数え方の値どうしで行い、
画面の週次ユニーク値とは混ぜません。

## 3. 週次表 (App Store)

| 週 (PT) | 表示 (日次ユニークの合計) | ページ閲覧 (日次ユニークの合計) | 初回 DL (正本) | 初回 DL (代理) | アップデート | サブスク販売 | 備考 |
|---|---|---|---|---|---|---|---|
| 2026-11-30〜12-06 | 未取得 | 未取得 | 未取得 | 5 | 10 | 0 | 参考 (前々週)。Sales Report は 7 日分とも配信済み |
| 2026-12-07〜12-13 | 未取得 | 未取得 | 未取得 | 6 | 19 | 0 | 7 日分とも配信済み。日別の初回 DL (代理): 12-08: 3 / 12-09: 1 / 12-11: 1 / 12-13: 1、他の日は 0 |
| 2026-12-14〜12-20 | 未取得 | 未取得 | 未取得 | 未確定 (既知 6 日分: 0) | 未確定 (同: 20) | 未確定 (同: 0) | PT 12-20 の Sales Report は 2026-12-21 10:05 JST 時点で未配信 (404)。12-14〜12-19 の初回 DL (代理) は 6 日とも 0 |

- 出典: ASC API Sales Report (日次 SUMMARY、PT reportDate 11-30〜12-19)、2026-12-21 10:05 JST に取得
- サブスク販売 0 は «Sales Report の配信済みの日に、サブスクの SKU の行が 1 行も無い» という意味
  (配信済み: PT 11-30〜12-19)。RevenueCat 側の数字とは突き合わせていない
- 初回 DL (代理) は Sales Report のトランザクション件数で、ASC 分析の «初回ダウンロード» とは定義が違う
  近似値です。正本の値が取れたら «初回 DL (正本)» 列に入れて、こちらはトレンドの参考にとどめます

## 4. 週次表 (GA4 アプリ内イベント)

| 週 (PT) | アクティブユーザー | `lesson_started` (ユーザー / 回) | `lesson_completed` (ユーザー / 回) | `purchase_completed` (`restored` 除く) | 備考 |
|---|---|---|---|---|---|
| 2026-12-07〜12-13 | 未取得 | 未取得 | 未取得 | 未取得 | GA4 の読み取り権限が無い (下の «未取得項目» 1) |
| 2026-12-14〜12-20 | 未取得 | 未取得 | 未取得 | 未取得 | 同上 |

GA4 の日付はプロパティのタイムゾーン基準で、Data API の日付範囲もそのタイムゾーンで切られます。
**この表の週は «プロパティのタイムゾーンでの月〜日»** で、PT の週とは境界がずれます
(プロパティが JST なら 17 時間ずれる)。そのため App Store の表と同じ行の値を割り算して率を出しません
(例: 初回 DL に対するレッスン開始率)。率を出すときは GA4 の中の値どうし
(`first_open` に対する `lesson_started` など) で出します。値を入れるときはプロパティのタイムゾーンを
確認して表の上に書きます。

## 5. 未取得項目と、取得できるようになる条件

1. **GA4 (プロパティ 565384874) の読み取り権限が無い** (2026-12-21 10:07 JST 確認)。
   既存の読み取り用サービスアカウント `ga4-reader@eyechecker-e092c.iam.gserviceaccount.com`
   (eyechecker / Kilde の GA4 読み取りに使っているもの) で Data API の runReport を呼ぶと
   `403 PERMISSION_DENIED (User does not have sufficient permissions for this property)` が返る。
   GA4 管理画面の «プロパティのアクセス管理» で、このサービスアカウントに **閲覧者** を付けると読めるようになる
   (オーナー作業)。BigQuery の日次エクスポート (Firebase プロジェクト `mimitore-84015`) から読む経路も、
   今の手元の認証では読めない (gcloud の認証が期限切れで、再ログインが必要)
2. **App Analytics の表示・ページ閲覧・初回 DL (正本)**。ONGOING リクエストと ONE_TIME_SNAPSHOT
   リクエストは 2026-12-21 10:09 JST に作成した。Apple が最初のレポートを生成するまで最大 1〜2 日かかる。
   - ONGOING: 作成以降の日次インスタンスが生成されたら、`metrics.yml` の日次実行が自動で CSV に入れる
     (2026-12-22〜23 JST の実行から入り始める見込み — 推測)
   - ONE_TIME_SNAPSHOT: 過去の期間を含むスナップショット。生成されたら 12-07〜12-13・12-14〜12-20 の
     表示・ページ閲覧・初回 DL (正本) を取得し、上の表に転記する
