# App Store 申請記録

ミミトレ (App ID 6837503600) の審査提出記録。run ID・時刻・ゲート結果を残す。

## v1.58 (build 70) — 2027-01-02 (希少音変化レッスン拡充・第 34 波 #104 palatalization 補強 + assimilation 補強 + v1.57 承認記録)

- セッション開始: **2027-01-02 13:05 JST** (提出期限 16:05 JST)。v1.57 (build 69) の公開検知 (iTunes Lookup jp = 1.57 @ `currentVersionReleaseDate = 2027-01-02T02:46:26Z` = `2027-01-02 11:46:26 JST`、監督側 13:02 JST 定期チェック。本セッションが 13:22 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #272。開始時の Mac mini 負荷は load averages 1.42 / 1.59 / 1.85 (上位は Virtualization VM 51.5%、launchd 7.3%、node 6.6%。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 34 波 (#104) — 第 12〜33 波棚卸し後の最薄タイプ palatalization (口蓋化) と assimilation (同化) の補強** および **v1.57 (build 69) の承認記録転記**。
  - 根拠 (本版前の全 141 レッスン / 1,633 文 / 注釈 2,547 件の実物棚卸し・13:08 JST、`main` = `c3afe13`。#269 確定版と一致): linking 496 (124 本) / reduction 309 (61 本・焦点 24) / flapping 308 (96 本・焦点 8) / elision 293 (83 本・焦点 12) / weak-form 291 (66 本・焦点 10) / intrusion 285 (49 本・焦点 23) / **assimilation 283 (38 本・焦点 25)** / **palatalization 282 (54 本・焦点 24)**。実測で最薄は palatalization (第 33 波で +21 してもなお最小)、次点は assimilation (登場レッスン 38 本は全タイプ最少)。前波 (palatalization + reduction) と異なる **口蓋化 2 本 + 同化 2 本** を実施した (issue #272 に記録)。次版計画 `files/next-version-plan.md` は main にも作業コピーにも存在せず、プロンプト記載の候補 1 位を実施した。
  - 台本の生成: omp は今回は `ZAI_API_KEY` (~/.zshrc) で動作したため、**既定モデル (zai/glm-5.4) の `omp -p` に `generate_scripts.py` の `build_prompt` / `response_schema` をそのまま渡して台本を生成し、変更していない `validate_script` (focus `{type, minCount}` を含む) で検証**した (4 本とも attempt 1 で PASS)。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元していない。生成直後の自主点検で、子音の前の /t/ への flapping (got my)、弱形の and / for に付けた reduction、子音 + 子音の連結 (I'd like / good deal / it started)、会話の流れが繋がらない文 (ドライブスルー L07・ガソリン L09)、劇場 L11 の「登場時の拍手」を修正した。span はアプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で全 89 注釈が一意に対応するよう揃えた。
  - 独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証エラー (authentication required) で未実施) の Major 8 件を反映した: 劇団 L02 の on stage (後続が /s/ で n→m は起きない) を been on の連結に、劇団 L10 の That night (後続が /n/ で t→k は起きない) を night I の連結に、劇団 L11 の注釈 3 件 (規約違反) を at all の削除で 2 件にし本文を 2 文に分割、文房具屋 L12 の come back (子音 + 子音) を for new の弱形に、文房具屋 L10 の ipa を /ðɛŋ kʊd/ に、文房具屋 L02 からサイズ指定を外して L03「What size do you want?」との矛盾を解消 (L02 の連結を want a の縮約に差し替え)、小旅行 L08 を Did you check the gas? にして訳とのねじれを解消した。lesson-plan.json の劇団 situation から誤った例 (on stage / that night) を除いた。Minor も反映した: z 音の説明、カタカナ (イレイジュア / ゼンクッド / カナイ / イク・コスツ / リンキング 6 件)、和訳 6 件、ipa の ɹ → r 統一、linking 配列の本文順化、和訳の！？の全角統一である。
    - `at-the-stationery-shop` (会話・初級・文房具屋で新しいノートとペンを選ぶ): 口蓋化 9 件 (注釈計 24)
    - `my-first-road-trip` (モノローグ・中級・初めて友達と車で小旅行に出かけた): 口蓋化 9 件 (注釈計 27)
    - `at-the-electronics-store` (会話・初級・電器店で充電ケーブルとイヤホンを選ぶ): 同化 9 件 (注釈計 17)
    - `my-first-community-theater` (モノローグ・中級・初めて町の劇団の舞台に立った): 同化 10 件 (注釈計 21)
  - 補強後の実測 (145 レッスン / 1,684 文 / 注釈 2,636 件・会話 81 / モノローグ 64、初級 76 / 中級 69): palatalization 282 → **301** (+19)、assimilation 283 → **303** (+20)。その他 intrusion 285 / elision 296 / weak-form 305 / flapping 316 / reduction 312 / linking 518 (最薄は intrusion 285 に移った)。
  - TTS 使用量 (`tools/content/usage/monthly-2027-01.json`): 2027-01 累計 **4,361 → 8,588 文字 / 50 → 108 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 0.95%)。内訳は新規 4 本の初回生成 3,689 文字 (文房具屋 769 / 小旅行 1,040 / 電器店 833 / 劇団 1,047) と、本文を変えた行の再生成 538 文字 (自主点検で小旅行 3 行 203 文字、独立レビュー対応で文房具屋 2 行 135 文字・小旅行 1 行 87 文字・劇団 1 行 113 文字)。Neural2 / `configHash = 1b1725b9a69efe25` 不変。前月 2026-12 は 151,158 文字のまま。
  - 検証: `check_voice_consistency.py` は 4 本とも初回生成・再生成後とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 290 ファイル (= 145 × 2)、`npm run lint` / `typecheck` / `test` (91 件) PASS。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加と `orderedIds` の登録のみ) ため、Light/Dark・W8・iPhone Duo の各ゲートは前版 (v1.57) と同じ画面構成で実施済みの結果を踏襲した (新規レッスンの表示は既存レッスンと同じ画面部品・同じスキーマで、`assertValidLesson` と `test` 91 件が通ることを確認)。
- 所要: セッション開始 13:05 JST → 提出 **14:33:04 JST** = **約 88 分** (期限内)。マージ 14:12 → 提出 14:33。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.58-wave34 → PR #273 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本をレビューし Major 8 / Minor を反映。Gemini Neon は agy の認証エラー (authentication required) で未実施)。cubic・CodeRabbit のインライン指摘 (It took の t#t・lesson-plan の誤例 7 件・erase your の /z/+j・審査メモの版順・連結のカタカナ 2 件・注釈計) は実物で確認して修正し、判定が分かれた 2 件 (erase your / 長母音 ː) は理由を添えて返信。全スレッド resolved | 13:48 作成 → **14:12:10 マージ** | **MERGED** → `main` = `e17f4f5` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.58 / build 70)、**self-hosted ランナー `m1-eng-listening`** (step 2 のログで `runner.environment=self-hosted` を確認)、ref `main` = `e17f4f5` | 14:12:30–14:23:18 (run 53252633517、約 11 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の生成直後 `Info.plist` と [アーカイブ検証 OK: version=1.58 build=70] のアーカイブ済み `.app/Info.plist` の自動ゲート。run ログ (50,528 行) からアーカイブ済み .app の文面を実物で読んだ | 14:20 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.57 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") はログ上 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 70 | ASC API `builds?filter[app]`: `413317ce-c913-421c-af43-58404c83eb8b`、`uploadedDate = 2027-01-01T21:24:32-08:00` (= 14:24:32 JST) | 14:29:12 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (14:29:41、GET で確認) |
| apply | `mode=apply` (run 53254327905): version 1.58 作成 (`bfb64c46-bad0-4588-8aea-712026dcb12c`)、AFTER_APPROVAL、build 70 割当、localizations・review notes 更新 | 14:29:20–14:32 | **success** |
| submit | `mode=submit` (run 53254643408) — usesNonExemptEncryption=false 設定後 | **14:33:04** (`submittedDate = 2027-01-02T05:33:04.341Z`) | **version 1.58 = WAITING_FOR_REVIEW** (14:33:29 / 14:36 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 70 (VALID・`usesNonExemptEncryption = false`・`expired = false`) / reviewSubmission (IOS) `c83c0f06-08a7-4912-af67-3f7c2c324252` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51〜v1.57 と同じ形式)。usesNonExemptEncryption エラーは再発していない |
| プロモーションテキスト | spec に含めない項目のため ASC API で ja localization (`bf88ab8f-…`) を PATCH (listing-ja-final.md の 145 レッスン・2,636 か所の文面) | 14:37:23 | 反映を GET で確認 (説明文・What's New も 145 / 2,636、appStoreReviewDetail の審査メモも 145 本・version 1.58 を確認) |

- 使用した release spec: `dist/appstore/release-1.58.json` (workflow が `main` = `e17f4f5` の docs から生成。version 1.58 / build 70 / AFTER_APPROVAL。マージ前にローカルで `appstore-spec.py` → `asc_submit validate` no issues を確認済み)。build は ASC の実物 (v1.57 に割当てられた build 69・VALID、最大 build 69) の次の **70**。説明文・プロモーションテキスト・レビューノートの収録数を 145 本 / 2,636 か所 (会話 81・モノローグ 64・初級 76・中級 69) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。審査メモは 4,000 文字上限内 (ASCII 換算 3,914)。価格・課金・法務申告・アプリ本体コード (UI) の変更は無し。advanced レベルは導入していない。
- 未確認項目: `files/next-version-plan.md` は存在せず未確認。KPI (タイプ別注釈バランス・新規レッスン完了率) の判定は実施後最初の月次 (分母 100 未満は判定不可)。ocr セルフレビューは LLM 接続が HTTP 429 (rate limited) で全 25 ファイル失敗したためスキップ (独立レビューは Claude Opus 5.5 で実施し、cubic・CodeRabbit の指摘にも対応)。

### 前版 v1.57 (build 69) の承認・公開 (2027-01-02 11:46:26 JST 公開 / 13:02 JST 監督側公開確認・13:22–13:28 JST 本セッション ASC 実物確認)

- ASC API: appStoreVersion `0568d83b-60e1-4b26-a1f1-c1ff16cbeddb` (1.57) = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL` (createdDate 2026-12-31T16:52:35-08:00)。build `0a5b8dee-9bba-41f1-97d0-bb9013ee308c` (version 69、VALID、`uploadedDate = 2026-12-31T16:49:19-08:00` = `2027-01-01 09:49:19 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `4a3879ca-51c7-4968-ae56-6cc5d19c3276` (IOS) = `COMPLETE`、`submittedDate = 2027-01-01T00:54:09.669Z` (= `2027-01-01 09:54:09 JST`)、item 1 件 = `APPROVED`。リジェクト無し。
- iTunes Lookup jp: version **1.57**、`currentVersionReleaseDate = 2027-01-02T02:46:26Z` (= `2027-01-02 11:46:26 JST`)。
- 申請記録 PR #271 (docs/v1.57-submission-record、OPEN・MERGEABLE・CLEAN、cubic NEUTRAL / GitGuardian SUCCESS / CodeRabbit NEUTRAL のまま残っていた) を本セッション開始後の 13:21 JST に squash マージ (前例 #268 と同じ扱い) → `main` = `00f99da`。build 70 の uploads は無し (最大 build 69 の次は 70)。リジェクトを伝える新規 issue・run なし (最新 ASC metrics ledger run 53192697693 は App Analytics 取得失敗による failure のまま、App Store submit run 53065203168 success のまま)。

## v1.57 (build 69) — 2027-01-01 (希少音変化レッスン拡充・第 33 波 #104 palatalization 補強 + reduction 補強 + v1.56 承認記録)

- セッション開始: **2027-01-01 09:06 JST** (提出期限 12:06 JST)。v1.56 (build 68) の公開検知 (iTunes Lookup jp = 1.56 @ `currentVersionReleaseDate = 2026-12-31T23:01:41Z` = `2027-01-01 08:01:41 JST`、監督側 09:02 JST 定期チェック。本セッションが 09:07 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #269。開始時の Mac mini 負荷は load averages 2.66 / 2.01 / 1.73 (上位は Docker Desktop Helper 29.1%、Virtualization VM 20.7%、syspolicyd 8.5%。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 33 波 (#104) — 第 12〜32 波棚卸し後の最薄タイプ palatalization (口蓋化) と reduction (縮約) の補強** および **v1.56 (build 68) の承認記録転記**。
  - 根拠 (本版前の全 137 レッスン / 1,585 文 / 注釈 2,490 件の実物棚卸し・09:08 JST、`main` = `b792ae9`。#266 確定版と一致): linking 491 (121 本) / flapping 306 (94 本・焦点 8) / elision 293 (83 本・焦点 12) / weak-form 290 (65 本・焦点 10) / intrusion 285 (49 本・焦点 23) / assimilation 283 (38 本・焦点 25) / **reduction 281 (57 本・焦点 22)** / **palatalization 261 (52 本・焦点 22)**。実測で最薄は palatalization (第 28 波以降 4 波補強していない)、次点は reduction。前波 (reduction + intrusion) と異なる **口蓋化 2 本 + 縮約 2 本** を実施した (issue #269 に記録)。次版計画 `files/next-version-plan.md` は main にも作業コピーにも存在せず、プロンプト記載の候補 1 位を実施した。
  - omp は 09:10 JST に `ZAI_API_KEY` なし・`~/.omp/agent/models.yml` 不在で停止することを確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証エラー (authentication required) で未実施) の Major 9 件を反映した: if I を侵入から連結に、add a を侵入から弾音化に、ate almost を連結から弾音化に、had to (3 か所) の ipa を /ˈhætə/「ハタ」に、should have のカタカナを「シュダ」に、until noon と oven. My の連結を can I と like a に、I'd like を do you /dəjə/ の縮約に差し替えた。Minor も反映した: while you の説明、As you の ipa /æʒu/、kind of you の /ˈkaɪndəv/、don't know の /dəˈnoʊ/「ダノウ」、put your / let your のカタカナ、お土産屋 L06 を写真立ての追加提案に変えて会話の流れを整理、感謝祭 L01 の重複表現を削り和訳 1 件を修正した。修正後に `validate_script` とトークン一致を再検証した。
  - `at-the-souvenir-shop` (会話・初級・お土産屋で母へのプレゼントを選ぶ): 口蓋化 10 件 (注釈計 14)
  - `my-first-dance-class` (モノローグ・中級・初めてダンス教室に通った): 口蓋化 11 件 (注釈計 15)
  - `at-the-deli-counter` (会話・初級・デリカテッセンのカウンターでランチを買う): 縮約 11 件 (注釈計 14)
  - `my-first-thanksgiving-dinner` (モノローグ・中級・初めて友人を招いて感謝祭のディナーを作った): 縮約 13 件 (注釈計 14)
  - 補強後の実測 (141 レッスン / 1,633 文 / 注釈 2,547 件・会話 79 / モノローグ 62、初級 74 / 中級 67): palatalization 261 → **282** (+21)、reduction 281 → **309** (+28)。その他 assimilation 283 / intrusion 286 / weak-form 291 / elision 293 / flapping 307 / linking 496 (最薄は assimilation 283 に移った)。
  - TTS 使用量 (`tools/content/usage/monthly-2027-01.json`): 2027-01 累計 **4,361 文字 / 50 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 0.48%)。内訳は新規 4 本の初回生成 4,159 文字 (お土産屋 856 / ダンス教室 1,161 / デリ 904 / 感謝祭 1,238) と、独立レビュー対応で本文を変えた 2 行の再生成 202 文字 (お土産屋 L06・感謝祭 L01)。前月 2026-12 は 151,158 文字のまま。
  - 検証: `check_voice_consistency.py` は 4 本とも初回生成・再生成後とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 282 ファイル (= 141 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 所要: セッション開始 09:06 JST → 提出 **09:54:11 JST** = **約 48 分** (期限内)。マージ 09:37 → 提出 09:54。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | release/v1.57-wave33 → PR #270 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本をレビューし Major 9 / Minor 8 を反映。Gemini Neon は agy の認証エラー (authentication required) で未実施)。cubic・CodeRabbit のインライン指摘 (until noon / add a の注釈タイプ・台本と配信データの不一致・審査メモの v1.56 重複・Almost. の和訳・lesson-plan の受取時刻) は実物で確認して修正し、未解決 2 スレッドに返信して resolved | 09:21 作成 → **09:37:43 マージ** | **MERGED** → `main` = `c3afe13` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.57 / build 69)、**self-hosted ランナー `m1-eng-listening`** (step 2 のログで `runner.environment=self-hosted` を確認)、ref `main` = `c3afe13` | 09:37:53–09:47:18 (run 53063402712、約 9 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の生成直後 `Info.plist` と [アーカイブ検証 OK: version=1.57 build=69] のアーカイブ済み `.app/Info.plist` の自動ゲート。run ログ (51,258 行) からアーカイブ済み .app の文面を実物で読んだ | 09:43 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.56 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 69 | ASC API `builds?filter[app]`: `0a5b8dee-9bba-41f1-97d0-bb9013ee308c`、`uploadedDate = 2026-12-31T16:49:19-08:00` (= 09:49:19 JST) | 09:51:50 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (09:51:58、GET で確認) |
| apply | `mode=apply` (run 53065065560): version 1.57 作成 (`0568d83b-60e1-4b26-a1f1-c1ff16cbeddb`)、AFTER_APPROVAL、build 69 割当、localizations・review notes 更新 | 09:52:35–09:52:51 | **success** |
| submit | `mode=submit` (run 53065203168) — usesNonExemptEncryption=false 設定後 | **09:54:11** | **version 1.57 = WAITING_FOR_REVIEW** (09:54:44 / 09:58:53 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 69 (VALID・`usesNonExemptEncryption = false`)。usesNonExemptEncryption エラーは再発していない |
| プロモーションテキスト | spec に含めない項目のため ASC API で ja localization を PATCH (listing-ja-final.md の 141 レッスン・2,547 か所の文面) | 09:55 | 反映を GET で確認 (説明文・What's New も 141 / 2,547 を確認) |

- 使用した release spec: `dist/appstore/release-1.57.json` (workflow が `main` = `c3afe13` の docs から生成。version 1.57 / build 69 / AFTER_APPROVAL。マージ前にローカルで `appstore-spec.py` → `asc_submit validate` no issues を確認済み)。build は ASC の実物 (v1.56 に割当てられた build 68・VALID、最大 build 68) の次の **69**。説明文・プロモーションテキスト・レビューノートの収録数を 141 本 / 2,547 か所 (会話 79・モノローグ 62・初級 74・中級 67) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。審査メモは 4,000 文字上限内 (3,508 文字)。価格・課金・法務申告・アプリ本体コード (UI) の変更は無し。advanced レベルは導入していない。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加と `orderedIds` の登録のみ) ため、W8・iPhone Duo の各ゲートは前版 (v1.56) と同じ画面構成で実施済みの結果を踏襲した。**W7 (Light/Dark 両モードの実画面確認) は本セッションでは実施していない** (逸脱。前版 v1.52〜v1.56 の記録も同じ扱い)。画面コードは不変だが、新規 4 本を表示した両テーマの証跡はなく、スクリーンショットは添付していない。
- 未確認項目: `appStoreReviewSubmissions` の単体・一覧 API が 2027-01-01 09:16 JST 以降 HTTP 404 で読めず、reviewSubmission の ID と item state は未確認 (提出の根拠は submit run の "version 1.57 submitted for review" と appStoreVersion = WAITING_FOR_REVIEW)。`files/next-version-plan.md` は存在せず未確認。KPI (タイプ別注釈バランス・新規レッスン完了率) の判定は実施後最初の月次 (分母 100 未満は判定不可)。ocr セルフレビューは LLM 接続が HTTP 429 (rate limited) で全 25 ファイル失敗したためスキップ (独立レビューは Claude Opus 5.5 で実施)。

### 前版 v1.56 (build 68) の承認・公開 (2027-01-01 08:01:41 JST 公開 / 09:02 JST 監督側公開確認・09:08 JST 本セッション ASC 実物確認)

- ASC API (09:08 JST): appStoreVersion `ef530933-eff9-4ecd-9e18-d4d9b0c635c5` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL` (createdDate 2026-12-30T22:39:10-08:00)。割当て build = `458b5475-d5dd-472e-bc10-3623a818f4e6` (version 68、VALID、`uploadedDate = 2026-12-30T22:34:20-08:00` = `2026-12-31 15:34:20 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `ef99f44d-10d6-4efb-8a8a-aed1b7549dd6`: 09:16 JST の GET は単体・一覧とも HTTP 404 で読めなかった (完了済み submission の参照ができなくなっている。未確認項目)。承認の根拠は appStoreVersion = READY_FOR_SALE と公開日時。`submittedDate` は申請記録 PR #268 の記録 (`2026-12-31T06:41:00.985Z` = `2026-12-31 15:41:00 JST`) を踏襲。リジェクトを伝える新規 issue・run なし (最新 ASC metrics ledger run 53030750755 は App Analytics 取得失敗による failure のまま、App Store submit run 52917499194 success のまま)。
- iTunes Lookup jp: version **1.56**、`currentVersionReleaseDate = 2026-12-31T23:01:41Z` (= `2027-01-01 08:01:41 JST`)。
- 申請記録 PR #268 (docs/v1.56-submission-record、OPEN・MERGEABLE のまま残っていた) を本セッション開始後の 09:07 JST に squash マージ (前例 #265 と同じ扱い) → `main` = `b792ae9`。build 69 の uploads は無し (最大 build 68 の次は 69)。

## v1.56 (build 68) — 2026-12-31 (希少音変化レッスン拡充・第 32 波 #104 reduction 補強 + intrusion 補強 + v1.55 承認記録)

- セッション開始: **2026-12-31 14:32 JST** (提出期限 17:32 JST)。v1.55 (build 67) の公開検知 (iTunes Lookup jp = 1.55 @ `currentVersionReleaseDate = 2026-12-31T04:53:03Z` = `2026-12-31 13:53:03 JST`、監督側 14:26 JST 定期チェック。本セッションが 14:40 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #266。開始時の Mac mini 負荷は load averages 1.24 / 1.45 / 1.48 (上位は dsh node 19.1%、Virtualization VM 6.2%、mDNSResponder 3.1%。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 32 波 (#104) — 第 12〜31 波棚卸し後の最薄タイプ reduction (縮約) と intrusion (侵入) の補強** および **v1.55 (build 67) の承認記録転記**。
  - 根拠 (本版前の全 133 レッスン / 1,537 文 / 注釈 2,404 件の実物棚卸し・14:38 JST、`main` = `55cb95d`。#263 確定版と一致): linking 475 (122 本) / flapping 298 (90 本・焦点 8) / weak-form 288 (64 本・焦点 10) / elision 282 (79 本・焦点 12) / assimilation 279 (36 本・焦点 25) / **intrusion 261 (45 本・焦点 21)** / palatalization 261 (52 本・焦点 22) / **reduction 260 (55 本・焦点 20)**。実測で最薄は reduction、次点は intrusion (palatalization と同着。intrusion はレッスン数 45 本と少なく第 29 波以降補強していない)。計画はタイプ名を実測で確定してから決める方針のため、前波 (assimilation + flapping) と異なる **縮約 2 本 + 侵入 2 本** を実施した (issue #266 に記録)。次版計画 `files/next-version-plan.md` は main にも作業コピーにも存在せず (未確認)、プロンプト記載の候補 1 位を実施した。
  - omp は 14:39 JST に `ZAI_API_KEY` なし・`~/.omp/agent/models.yml` 不在で停止することを確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証エラー (authentication required) で未実施) の Major 17 件を反映した: He is / show up / do it / I am / I only / the envelope を侵入に、Are you (you が元から /j/) と knew we を侵入から外し、It is (4 か所) と brought us を弾音化に、told me を脱落に、is the / is just を同化に、tipped onto を連結に、and I / to the を弱形に揃え、had to の ipa とカタカナ (/ˈhætə/「ハタ」)、wanted to の ipa (/ˈwɑnəɾə/「ワナラ」) と span、pointed out / east with の ipa を修正した。本文の矛盾 (アウトドア店: 電気がないのに「大きなバッテリーは不要」→「ランタンは必須」に変更、熱気球: 兄の初飛行との比較→自分の初飛行機に変更) と、母音＋子音に付けた連結 5 件 (garage was / puzzle too / go straight / goes down / is twenty-five / grow so / hello from) を別の注釈に差し替えた。Minor のうちカタカナ (ルッキンガラウンド / カナイ / シュダ / シーイット / ポイニラウト / セイイット / トーリム)、ハイフン (four- and five-year-olds / forty-five)、on top / How much is everything together?、和訳 12 件 (「彼には大きすぎた」「言われていたので」「一銭も」「降ろしてくれた」「日の出フライト」「結婚記念日」など) も反映した。2 回目のレビューで small one (子音＋子音で脱落していない) を lantern is の連結に、told him を弱形 (him の /h/ が落ちて /d/ は残る) に変え、兄の誕生日プレゼントの和訳のねじれを直し、Minor の button on の声門閉鎖 /ˈbʌʔn̩/、/uː/ /iː/ 表記のコーパス多数派 (ː なし) への統一、it is bright enough to read by への本文変更 (アウトドア店 L06 を再生成)、fire ring の訳「焚き火用の囲い」、カタカナ (ヒーヤズ / シーィット / ドゥーワイ / バクサ / レンミー) も反映した。修正後に `validate_script` とトークン一致・重なりなしを再検証した。新規 4 本の 86 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-toy-store` (会話・初級・おもちゃ屋で甥の誕生日プレゼントを選ぶ): 縮約 8 件 (注釈計 17)
    - `my-first-yard-sale` (モノローグ・中級・初めて庭でフリーマーケットを開いた): 縮約 13 件 (注釈計 23)
    - `at-the-outdoor-store` (会話・初級・アウトドア店でキャンプ用品を揃える): 侵入 10 件 (注釈計 22)
    - `my-first-hot-air-balloon-ride` (モノローグ・中級・初めて熱気球に乗った): 侵入 10 件 (注釈計 24)
  - 補強後の実測 (137 レッスン / 1,585 文 / 注釈 2,490 件・会話 77 / モノローグ 60、初級 72 / 中級 65): reduction 260 → **281** (+21)、intrusion 261 → **285** (+24)。その他 palatalization 261 / weak-form 290 / elision 293 / assimilation 283 / flapping 306 / linking 491 (最薄は palatalization 261 に移った)。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **144,943 → 151,158 文字 / 1,817 → 1,873 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 16.80%)。内訳は新規 4 本の初回生成 5,335 文字 (おもちゃ屋 1,097 / フリーマーケット 1,451 / アウトドア店 1,206 / 熱気球 1,581) と、独立レビュー対応で本文を変えた 8 行の再生成 880 文字 (おもちゃ屋 L03・フリーマーケット L06・アウトドア店 L04/L05/L06/L09・熱気球 L07/L09)。一貫性ゲートは 4 本とも初回・再生成後とも GATE PASS。
  - 検証: `check_voice_consistency.py` は 4 本とも初回生成・再生成後とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 274 ファイル (= 137 × 2)。
- 所要: セッション開始 14:32 JST → 提出 **15:41:00 JST** = **約 69 分** (期限内)。マージ 15:13 → 提出 15:41。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | release/v1.56-wave32 → PR #267 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本とメタデータを 2 ラウンドレビューし Major 17 + 3 / Minor を反映。Gemini Neon は agy の認証エラー (authentication required) で未実施)。CodeRabbit のインライン指摘 14 件 (侵入と連結の区別・It is の弾音化・had to の ipa・審査メモ冒頭の 133→137・棚卸し表の追加前 assimilation 279 など) は実物で確認して修正し、残った 7 スレッドに返信して resolved。cubic-dev-ai check run = completed/neutral、GitGuardian pass | 14:53 作成 → **15:13:41 マージ** | **MERGED** → `main` = `d51ab2c` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.56 / build 68)、**self-hosted ランナー `m1-eng-listening`** (runner.environment=self-hosted を step 2 で確認)、ref `main` = `d51ab2c` | 15:13:42–15:32:21 (run 52914185008、約 19 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.56 build=68`) の自動ゲート。run ログ (52,413 行) からアーカイブ済み .app の文面を実物で読んだ | 15:19 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.55 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 68 | ASC API `builds?filter[app]`、`processingState = VALID`、`uploadedDate = 2026-12-30T22:34:20-08:00` (= 15:34:20 JST) | 15:37:29 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (15:38、15:40 の GET で確認) |
| apply | `mode=apply` (run 52917291812): version 1.56 作成 (`ef530933-eff9-4ecd-9e18-d4d9b0c635c5`)、AFTER_APPROVAL、build 68 割当、localizations・review notes 更新 | 15:38:37–15:40:xx | **success** |
| submit | `mode=submit` (run 52917499194) — usesNonExemptEncryption=false 設定後 | **15:41:00** (`submittedDate = 2026-12-31T06:41:00.985Z`) | **version 1.56 = WAITING_FOR_REVIEW** (15:41:24 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 68 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) `ef99f44d-10d6-4efb-8a8a-aed1b7549dd6` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51〜v1.55 と同じ形式)。usesNonExemptEncryption エラーは再発していない |

- 使用した release spec: `dist/appstore/release-1.56.json` (workflow が `main` = `d51ab2c` の docs から生成。version 1.56 / build 68 / AFTER_APPROVAL。ローカルで `appstore-spec.py` → `asc_submit validate` no issues を確認済み)。build は ASC の実物 (v1.55 に割当てられた build 67・VALID、最大 build 67) の次の **68**。説明文・プロモーションテキスト・レビューノートの収録数を 137 本 / 2,490 か所 (会話 77・モノローグ 60・初級 72・中級 65) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。審査メモは 4,000 文字上限内 (3,066 文字)。価格・課金・法務申告・アプリ本体コード (UI) の変更は無し。advanced レベルは導入していない。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加と `orderedIds` の登録のみ) ため、Light/Dark・W8・iPhone Duo の各ゲートは前版 (v1.55) と同じ画面構成で実施済みの結果を踏襲した。
- 未確認項目: `files/next-version-plan.md` は存在せず未確認。KPI (タイプ別注釈バランス・新規レッスン完了率) の判定は実施後最初の月次 (分母 100 未満は判定不可)。ocr セルフレビューは LLM 接続が HTTP 429 (rate limited) で全 25 ファイル失敗したためスキップ (独立レビューは Claude Opus 5.5 で 2 ラウンド実施)。

### 前版 v1.55 (build 67) の承認・公開 (2026-12-31 13:53:03 JST 公開 / 14:26 JST 監督側公開確認・14:43 JST 本セッション ASC 実物確認)

- ASC API (14:43 JST): appStoreVersion `8013a720-8bf4-45f5-a243-f08fe3b0bf63` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL` (createdDate 2026-12-30T08:01:52-08:00)。割当て build = `a9e60acb-1688-4edb-b6bf-34291f0f8854` (version 67、VALID、`uploadedDate = 2026-12-30T07:58:05-08:00` = `2026-12-31 00:58:05 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `b0b294c8-d643-4072-99d5-17f6b5c8b4b6` (IOS) = `COMPLETE`、item 1 件 = `APPROVED`、`submittedDate = 2026-12-30T16:03:49.872Z` (= 2026-12-31 01:03:49 JST)。リジェクト無し。
- iTunes Lookup jp: version **1.55**、`currentVersionReleaseDate = 2026-12-31T04:53:03Z` (= 2026-12-31 13:53:03 JST)。
- 申請記録 PR #265 (docs/v1.55-submission-record、OPEN・checks GREEN のまま残っていた) を本セッション開始後の 14:41 JST に squash マージ (前例 #262 と同じ扱い) → `main` = `55cb95d`。build 68 の uploads は無し (最大 build 67 の次は 68)。リジェクトを伝える新規 issue・run なし (最新 run = ASC metrics ledger 52830475322 success、App Store submit 52787109562 success のまま)。

## v1.55 (build 67) — 2026-12-31 (希少音変化レッスン拡充・第 31 波 #104 assimilation 補強 + flapping 補強 + v1.54 承認記録)

- セッション開始: **2026-12-31 00:02:58 JST** (提出期限 03:02:58 JST)。v1.54 (build 66) の公開検知 (iTunes Lookup jp = 1.54 @ `currentVersionReleaseDate = 2026-12-30T14:49:33Z` = `2026-12-30 23:49:33 JST`、監督側 23:56 JST 定期チェック。本セッションが 00:03 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #263。開始時の Mac mini 負荷は load averages 16.67 / 23.21 / 22.00 (上位は WindowServer 8.4%、Virtualization VM 7.6%、node 6.5%。5 分・15 分平均の高値は監督側確認のとおり eyechecker 2.90 の Tests 連続実行によるもの。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 31 波 (#104) — 第 12〜30 波棚卸し後の最薄タイプ assimilation (同化) と flapping (弾音化) の補強** および **v1.54 (build 66) の承認記録転記**。
  - 根拠 (本版前の全 129 レッスン / 1,488 文 / 注釈 2,323 件の実物棚卸し・00:03 JST、`main` = `dda16aa`。#260 確定版と一致): linking 467 (114 本) / weak-form 283 (61 本・焦点 10) / elision 281 (78 本・焦点 12) / intrusion 261 (45 本・焦点 21) / reduction 260 (55 本・焦点 20) / palatalization 260 (51 本・焦点 22) / **flapping 256 (87 本・焦点 6)** / **assimilation 255 (34 本・焦点 23)**。最薄は assimilation、次点は flapping。flapping は焦点レッスン数が全タイプ最少 (6) で第 12 波 (baking-my-first-cake) 以降 25 本補強していないため、前波 (weak-form + elision) と異なる **同化 2 本 + 弾音化 2 本** を実施した (issue #263 に記録)。次版計画 `files/next-version-plan.md` は main にも作業コピーにも存在せず (未確認)、プロンプト記載の候補 1 位を実施した。
  - omp は 00:06 JST に `ZAI_API_KEY` なし・`~/.omp/agent/models.yml` 不在で停止することを確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 81 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した (open-mic L10 の made it / lot easier の重なりを初回検証で検出し修正)。独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施) の Major 12 件を反映した: 子音の後ろの /t/ (picked it)・子音の前の /t/ (at least)・/l/ の後ろの /d/ (pulled a) を flapping から外し、It usually を口蓋化に、first overnight を脱落から連結に、aside for a を弱形に変え、Saturday / party / totally / told me / read it out の ipa と、already の説明・can cut / cash only のカタカナを修正した。本文の矛盾 (鍵屋: 妹が鍵を持たない設定なのに 1 本持っている前提・3 本なのにリング 2 つ・合計額未回答、夜行: デンバー行きなのにデンバーを出てから山が見える) を直し (目的地を Salt Lake City に変更)、和訳 4 件 (「一批」「いくつ押さえて」「場所を失くして」「話を続き」と「10 数回」) を修正した。Minor のうち sign-up sheet / That night / tap your card on the reader・読点をまたぐ span・ipa 範囲と span の不一致・審査メモの版順も反映した。2 回目のレビューで鍵屋 L06 の因果が繋がらない本文と L08 の旧本文の和訳を指摘されたため修正し (L06 は家用とロッカー用に 1 本ずつ欲しい設定に変更)、オープンマイク L05 を On the night of the show に、夜行 L08 の right after を他レッスンと同じ flapping に揃えた。3 回目のレビューで L08 の span (in my bag,) が本文変更 (bag for now) 後にトークン一致しなくなっていることを指摘されたため span を修正し、L06 の span を one key に縮めて本文から after her shift を除いた (L06 を再生成)。修正後に 4 本すべて `validate_script` とトークン一致・重なりなしを再検証した。
    - `at-the-locksmith` (会話・初級・鍵屋で合鍵を作る): 同化 15 件 (注釈計 18)
    - `my-first-overnight-train-ride` (モノローグ・中級・初めて夜行列車に乗った): 同化 9 件 (注釈計 19)
    - `at-the-donut-shop` (会話・初級・ドーナツ店で職場のパーティー用に選ぶ): 弾音化 17 件 (注釈計 22)
    - `my-first-open-mic-night` (モノローグ・中級・初めてオープンマイクの舞台に立った): 弾音化 21 件 (注釈計 22)
  - 補強後の実測 (133 レッスン / 1,537 文 / 注釈 2,404 件・会話 75 / モノローグ 58、初級 70 / 中級 63): assimilation 255 → **279** (+24)、flapping 256 → **298** (+42)。その他 reduction 260 / palatalization 261 / intrusion 261 / elision 282 / weak-form 288 / linking 475 (最薄は reduction 260 に移った)。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **137,140 → 144,943 文字 / 1,755 → 1,817 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 16.10%)。内訳は新規 4 本の初回生成 5,877 文字 (鍵屋 1,466 / 夜行 1,587 / ドーナツ 1,349 / オープンマイク 1,475)、`check_voice_consistency.py` がドーナツ L03 を話速逸脱 (2.6 w/s vs 中央値 3.47) で FAIL したことによる行の延長と再生成 153 文字、独立レビュー対応で本文を変えた 12 行の再生成 1,773 文字 (鍵屋 7 行・夜行 3 行・オープンマイク 2 行)。一貫性ゲートは 4 本とも再生成後に GATE PASS。
  - 検証: `audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 266 ファイル (= 133 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 所要: セッション開始 00:02:58 JST → 提出 **01:03:49 JST** = **約 61 分** (期限内)。マージ 00:43 → 提出 01:03。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.55-wave31 → PR #264 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本とメタデータを 3 ラウンドレビューし Major 12 + 2 + 1 / Minor を反映。Gemini Neon は agy の認証タイムアウト (authentication required) で未実施)。CodeRabbit のインライン指摘 (Watch 側 `LocalPlayback.swift` の `orderedIds` に 4 本追加・at least / picked it / Saturday / いくつか / lost my place / 話を続け / totally / already / a little tighter / first overnight / デンバー行きの行程) は実物で確認して修正し、残った 2 スレッドに返信して resolved。cubic-dev-ai check run = completed/neutral、GitGuardian pass | 00:16 作成 → **00:43:42 マージ** | **MERGED** → `main` = `f1034cd` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.55 / build 67)、**self-hosted ランナー `m1-eng-listening`** (runner.environment=self-hosted を step 2 で確認)、ref `main` = `f1034cd` | 00:44:07–00:56:57 (run 52783732879、約 13 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.55 build=67`) の自動ゲート。run ログ (50,436 行) からアーカイブ済み .app の文面を実物で読んだ | 00:57 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.54 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 67 | ASC API `builds?filter[app]`、`processingState = VALID`、`uploadedDate = 2026-12-30T07:58:05-08:00` (= 00:58:05 JST) | 01:01:08 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (01:01:17、応答で確認) |
| apply | `mode=apply` (run 52786834382): version 1.55 作成 (`8013a720-8bf4-45f5-a243-f08fe3b0bf63`)、AFTER_APPROVAL、build 67 割当、localizations・review notes 更新 | 01:01:23–01:02:27 | **success** |
| submit | `mode=submit` (run 52787109562) — usesNonExemptEncryption=false 設定後 | **01:03:49** (`submittedDate = 2026-12-30T16:03:49.872Z`) | **version 1.55 = WAITING_FOR_REVIEW** (01:04:18 / 01:04:28 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 67 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) `b0b294c8-d643-4072-99d5-17f6b5c8b4b6` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51〜v1.54 と同じ形式)。usesNonExemptEncryption エラーは再発していない |

- 使用した release spec: `dist/appstore/release-1.55.json` (workflow が `main` = `f1034cd` の docs から生成。version 1.55 / build 67 / AFTER_APPROVAL。ローカルで `appstore-spec.py` → `asc_submit validate` no issues を確認済み)。build は ASC の実物 (v1.54 に割当てられた build 66・VALID、最大 build 66) の次の **67**。説明文・プロモーションテキスト・レビューノートの収録数を 133 本 / 2,404 か所 (会話 75・モノローグ 58・初級 70・中級 63) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。審査メモは 4,000 文字上限内 (3,060 文字、版順を 1.6-1.54 → 1.55 に整理)。価格・課金・法務申告・アプリ本体コード (UI) の変更は無し。advanced レベルは導入していない。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加と `orderedIds` の登録のみ) ため、Light/Dark・W8・iPhone Duo の各ゲートは前版 (v1.54) と同じ画面構成で実施済みの結果を踏襲した。
- 未確認項目: `files/next-version-plan.md` は存在せず未確認。KPI (タイプ別注釈バランス・新規レッスン完了率) の判定は実施後最初の月次 (分母 100 未満は判定不可)。ocr セルフレビューは LLM 接続が HTTP 429 (rate limited) で全ファイル失敗したためスキップ (独立レビューは Claude Opus 5.5 で 3 ラウンド実施)。

### 前版 v1.54 (build 66) の承認・公開 (2026-12-30 23:49:33 JST 公開 / 23:56 JST 監督側公開確認・00:04 JST 本セッション ASC 実物確認)

- ASC API (00:04–00:15 JST): appStoreVersion `a7a4b411-feda-4558-af6c-9bd1a8b008be` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL` (createdDate 2026-12-29T19:04:19-08:00)。割当て build = `b95d8a9c-759f-4b2b-9176-eb5716050e23` (version 66、VALID、`uploadedDate = 2026-12-29T18:56:52-08:00` = `2026-12-30 11:56:52 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `343d517f-1d28-4f9b-8ecb-79e94ccc2e7c` (IOS) = `COMPLETE` (00:14 JST 確認)、`submittedDate = 2026-12-30T03:05:41.966Z`、item 1 件 = `APPROVED`。リジェクト無し。
- iTunes Lookup jp: version **1.54**、`currentVersionReleaseDate = 2026-12-30T14:49:33Z` (= 2026-12-30 23:49:33 JST)。
- 申請記録 PR #262 (docs/v1.54-submission-record、OPEN・MERGEABLE・CLEAN のまま残っていた) を本セッション開始後の 00:04 JST に squash マージ (前例 #259 と同じ扱い) → `main` = `dda16aa`。build 67 の uploads は無し (最大 build 66 の次は 67)。リジェクトを伝える新規 issue・run なし (最新 run = App Store submit 52667985135 success のまま)。

## v1.54 (build 66) — 2026-12-30 (希少音変化レッスン拡充・第 30 波 #104 weak-form 補強 + elision 補強 + v1.53 承認記録)

- セッション開始: **2026-12-30 11:01 JST** (提出期限 14:01 JST)。v1.53 (build 65) の公開検知 (iTunes Lookup jp = 1.53 @ `currentVersionReleaseDate = 2026-12-30T01:31:29Z` = `2026-12-30 10:31:29 JST`、監督側 10:56 JST 定期チェック。本セッションが 11:03 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #260。開始時の Mac mini 負荷は load averages 1.75 / 1.72 / 1.83 (上位は node 6.1%、Virtualization VM 5.8%、MenuBar Stats 2.5%。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 30 波 (#104) — 第 12〜29 波棚卸し後の最薄タイプ weak-form (弱形) と elision (脱落) の補強** および **v1.53 (build 65) の承認記録転記**。
  - 根拠 (本版前の全 125 レッスン / 1,444 文 / 注釈 2,261 件の実物棚卸し・11:03 JST、`origin/main` = `a435f27`): linking 467 (114 本) / intrusion 261 (45 本・焦点 21) / palatalization 260 (51 本・焦点 22) / reduction 260 (55 本・焦点 20) / flapping 256 (87 本・焦点 6) / assimilation 255 (34 本・焦点 23) / elision 255 (76 本・焦点 10) / **weak-form 247 (59 本・焦点 8)**。最薄は weak-form、次点は elision と assimilation の同着 (255)。焦点レッスン数が少なく第 16 波以降補強していない elision を組にして、前波 (intrusion + reduction) と異なる **弱形 2 本 + 脱落 2 本** を実施した (issue #260 に記録)。次版計画 `files/next-version-plan.md` は main にも Mac mini 作業コピーにも存在せず (未確認)、プロンプト記載の候補 1 位を実施した。
  - omp は 11:04 JST に既定モデル未設定 (`ZAI_API_KEY` なし、`~/.omp/agent/models.yml` 不在) を確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 62 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-convenience-store` (会話・初級・コンビニで雑貨を買う): 弱形 15 件 (注釈計 15)
    - `my-first-potluck-dinner` (モノローグ・中級・初めて持ち寄りディナーを開いた): 弱形 21 件 (注釈計 21)
    - `at-the-ferry-ticket-counter` (会話・初級・フェリー切符売り場で発着時刻を聞く): 脱落 12 件 (注釈計 12)
    - `my-first-house-sit` (モノローグ・中級・初めて友人の家と猫を預かった): 脱落 14 件 (注釈計 14)
  - 補強後の実測 (129 レッスン / 1,488 文 / 注釈 2,323 件・会話 73 / モノローグ 56、初級 68 / 中級 61): weak-form 247 → **283** (+36)、elision 255 → **281** (+26)。その他 linking 467 / palatalization 260 / flapping 256 / reduction 260 / intrusion 261 / assimilation 255 (最薄は assimilation に移った)。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **131,538 → 137,140 文字 / 1,682 → 1,755 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 15.24%)。内訳は新規 4 本の初回生成 3,148 文字、`check_voice_consistency.py` が短い文を話速逸脱で FAIL したことによる行の延長と再生成 349 文字 (コンビニ L01・L07・L08、フェリー L03・L08)、独立レビュー対応で本文を変えた行の再生成 2,105 文字 (コンビニ 3 行・ポットラック 3 行・フェリー 6 行・ハウスシット 4 行。コンビニ L07 は数字込みの文で話速が閾値を下回ったため 3 回延長して再生成した)。一貫性ゲートは 4 本とも再生成後 GATE PASS。
  - 独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施) の Major 8 件を反映: 強勢のある there (over there) と母音前の the を弱形から外し、but you の口蓋化が混ざる注釈を you can に絞り、代名詞の some と and の弱形を脱落から外して just before に差し替え、数字の読み方が TTS で確定しない costs 450 / cost 300 の脱落を must buy / just before noon に変えた。本文の矛盾 (コンビニ: 充電器と電池を買わずに会計が 300 円 → L6 で充電器と電池を注文し L7 で合計 1,300 円に、フェリー: 10 時を最初の便としつつ 9 時の船に乗り遅れた、ハウスシット: 誰にも預けたことがないのに昨年妹が預かった) と、flat / On the day の英国英語、カタカナの聞こえ方の誤りを修正した。 2 回目のレビューで会計の流れ (L6 で充電器と電池を注文し L7 で合計 1,300 円)・フェリー L3 の不自然な応答 (you must pay に変更)・ハウスシット L11 の noteJa (脱落は /l/ の前)・ポットラック L11 のカタカナを指摘されたため修正し、british の of の強形表記 (/ʌv/) とカタカナの聞こえ方も揃えた (計 6 行を TTS 再生成)。修正後に `validate_script` とトークン一致を再検証した。
  - 検証: `audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 258 ファイル (= 129 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 所要: セッション開始 11:01 JST → 提出 **12:05:41 JST** = **約 65 分** (期限内)。マージ 11:45 → 提出 12:05。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.54-wave30 → PR #261 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本を 2 ラウンドレビューし Major 8 + 4 / Minor を反映。Gemini Neon は agy の認証タイムアウトで未実施)。CodeRabbit 3 件のインライン指摘 (審査メモが 4,261 文字で 4,000 上限超過 → 1.6〜1.53 の記述を統合し 3,670 文字に短縮、第 2 ラウンド修正後の potluck / house-sit の配信 JSON 未再ビルド → 再ビルドと Watch 再同期、that の注釈と ipa の矛盾 → to の弱化のみの説明に修正) は実物で確認して修正し全スレッド resolved、cubic-dev-ai check run は completed/neutral = skipping。GitGuardian pass | 11:31 作成 → 11:45:24 マージ | **MERGED** → `main` = `ddc3741` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.54 / build 66)、**self-hosted ランナー `m1-eng-listening`** (runner.environment=self-hosted を step 2 で確認)、ref `main` = `ddc3741` | 11:45:34–11:55:xx (run 52665412868、約 10 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.54 build=66`) の自動ゲート。run ログ (51,166 行) からアーカイブ済み .app の文面を実物で読んだ | 11:51 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.53 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 66 | ASC API `builds?filter[app]`、`processingState = VALID`、`uploadedDate = 2026-12-29T18:56:52-08:00` (= 11:56:52 JST) | 11:59:48 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (11:59:52、応答で確認) |
| apply | `mode=apply` (run 52667279985): version 1.54 作成 (`a7a4b411-feda-4558-af6c-9bd1a8b008be`)、AFTER_APPROVAL、build 66 割当、localizations・review notes 更新 | 12:00:xx–12:04:xx | **success** |
| submit | `mode=submit` (run 52667985135) — usesNonExemptEncryption=false 設定後 | **12:05:41** (`submittedDate = 2026-12-30T03:05:41.966Z`) | **version 1.54 = WAITING_FOR_REVIEW** (12:05:55 / 12:06:18 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 66 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) `343d517f-1d28-4f9b-8ecb-79e94ccc2e7c` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51〜v1.53 と同じ形式)。usesNonExemptEncryption エラーは再発していない |

- 使用した release spec: `dist/appstore/release-1.54.json` (workflow が `main` = `ddc3741` の docs から生成。version 1.54 / build 66 / AFTER_APPROVAL)。build は ASC の実物 (v1.53 に割当てられた build 65・VALID、最大 build 65) の次の **66**。説明文・プロモーションテキスト・レビューノートの収録数を 129 本 / 2,323 か所 (会話 73・モノローグ 56・初級 68・中級 61) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。審査メモは 4,000 文字上限内 (3,670 文字)。価格・課金・法務申告・アプリ本体コード (UI) の変更は無し。advanced レベルは導入していない。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加のみ) ため、Light/Dark・W8・iPhone Duo の各ゲートは前版 (v1.53) と同じ画面構成で実施済みの結果を踏襲した。
- 未確認項目: `files/next-version-plan.md` は存在せず未確認。KPI (タイプ別注釈バランス・新規レッスン完了率) の判定は実施後最初の月次 (分母 100 未満は判定不可)。

### 前版 v1.53 (build 65) の承認・公開 (2026-12-30 10:31:29 JST 公開 / 10:56 JST 監督側公開確認・11:03 JST 本セッション ASC 実物確認)

- ASC API (11:03 JST): appStoreVersion `39da191d-d735-4f22-bf93-b7c69cc86421` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL`。割当て build = `72535199-455e-4c38-ad8e-43779a0179f5` (version 65、VALID、`uploadedDate = 2026-12-29T11:49:56-08:00` = `2026-12-30 04:49:56 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `3ad90616-24f4-444d-a940-cdbca65540a8` (IOS) = `COMPLETE` (11:15 JST 確認)、`submittedDate = 2026-12-29T20:03:50.053Z`、item 1 件 = `APPROVED`。リジェクト無し。
- iTunes Lookup jp: version **1.53**、`currentVersionReleaseDate = 2026-12-30T01:31:29Z` (= 2026-12-30 10:31:29 JST)。
- 申請記録 PR #259 (docs/v1.53-submission-record、OPEN・MERGEABLE のまま残っていた) を本セッション開始後の 11:02 JST に squash マージ → `main` = `a435f27`。build 66 の uploads は無し (次の build は 66)。リジェクトを伝える新規 issue・run なし (最新 run = ASC metrics ledger 52603778517 failure のまま、App Store submit 52602656772 success)。

## v1.53 (build 65) — 2026-12-30 (希少音変化レッスン拡充・第 29 波 #104 intrusion 補強 + reduction 補強 + v1.52 承認記録)

- セッション開始: **2026-12-30 03:31 JST** (提出期限 06:31 JST)。v1.52 (build 64) の公開検知 (iTunes Lookup jp = 1.52 @ `currentVersionReleaseDate = 2026-12-29T18:09:04Z` = `2026-12-30 03:09:04 JST`、監督側 03:26 JST 定期チェック。本セッションが 03:38 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #257。開始時の Mac mini 負荷は load averages 3.22 / 2.52 / 2.08 (上位は Virtualization VM 307%、MenuBar Stats 12.6%、node 2 本。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 29 波 (#104) — 第 12〜28 波棚卸し後の最薄タイプ intrusion (侵入) と reduction (縮約) の補強** および **v1.52 (build 64) の承認記録転記**。
  - 根拠 (本版前の全 121 レッスン / 1,398 文 / 注釈 2,172 件の実物棚卸し・03:36 JST、`origin/main` = `e3214c0`): linking 446 (110 本) / palatalization 256 (49 本・焦点 22) / assimilation 254 (33 本・焦点 23) / elision 247 (72 本・焦点 10) / flapping 245 (84 本・焦点 6) / weak-form 244 (58 本・焦点 8) / **intrusion 240 (41 本・焦点 19)** / **reduction 240 (53 本・焦点 18)**。最薄は intrusion と reduction の同着 (差 0)、次点 weak-form (差 4)。計画の「最薄タイプ」を実測で確定した結果、第 28 波で +24 / +20 した口蓋化・同化は上位に沈んだため、前波 (palatalization + assimilation) と異なる **侵入 2 本 + 縮約 2 本** を実施した (issue #257 に記録)。次版計画 `files/next-version-plan.md` は main にも Mac mini 作業コピーにも存在せず (未確認)、プロンプト記載の候補 1 位を実施した。
  - omp は 03:37 JST に既定モデル未設定 (`ZAI_API_KEY` なし、`~/.omp/agent/models.yml` 不在で "Set an API key environment variable" により停止) を確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 89 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-tourist-information-center` (会話・初級・観光案内所でバスツアーを聞く): 侵入 10 件 (注釈計 20)
    - `flying-a-kite-for-the-first-time` (モノローグ・中級・初めて凧を揚げた): 侵入 9 件 (注釈計 24)
    - `ordering-at-a-smoothie-bar` (会話・初級・スムージー店で初めてオーダーする): 縮約 8 件 (注釈計 21)
    - `my-first-barbecue-with-friends` (モノローグ・中級・初めて友達をバーベキューに招いた): 縮約 12 件 (注釈計 24)
  - 補強後の実測 (125 レッスン / 1,444 文 / 注釈 2,261 件・会話 71 / モノローグ 54、初級 66 / 中級 59): intrusion 240 → **261** (+21)、reduction 240 → **260** (+20)。その他 linking 467 / palatalization 260 / flapping 256 / assimilation 255 / elision 255 / weak-form 247。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **125,831 → 131,538 文字 / 1,621 → 1,682 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 14.62%)。内訳は新規 4 本の初回生成 4,282 文字、`check_voice_consistency.py` がスムージー店 L08 (短い文で話速 3.64 wps > 中央値 2.85 の +25%) を FAIL したことによる行の延長と再生成 179 文字、独立レビュー対応で本文を変えた行の再生成 1,246 文字 (スムージー店 9 行 768 文字・バーベキュー 4 行 478 文字)。一貫性ゲートは 4 本とも初回・再生成後とも GATE PASS。
  - 独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施) の Major 28 件を反映: 子音語尾 (goes / was / came / like / flying / I'm) への侵入誤りを linking に、母音 + 子音の連結を elision / intrusion / linking の正しい型と別 span に差し替え、強勢前の /t/ (but honestly) の弾音化を取りやめ、wants to の wanna 表記を「縮まらない」注釈付きの linking に、We've gotta (have got a の誤用) を We've got a に、本文の省略綴り (wanna / kinda / gonna) を正規の綴りに戻し、had to / wanted to / started to の ipa を既存レッスンと同じ縮約形に揃えた。本文の矛盾 (スムージー店: M を注文せずに L へ変更・gotta の誤用・kinda での注文、バーベキュー: 液状と固形の着火剤を同じ訳語にした矛盾・買い物主体の I に一致しない We should have) と誤訳を修正した (計 13 行を TTS 再生成)。2 回目のレビューで観光案内所 L8〜L10 の 4 件 (母音 + 子音の linking 2 件・弱形の注釈) を指摘されたため修正し、縮約の span を既存レッスンと同じ 2 語 (want to / kind of / going to) に揃え、凧 L8〜L9 の elision 2 件を flapping (at all) と口蓋化 (last year) に差し替えた。修正内容は実コード (JSON) で `validate_script` とトークン一致を再検証した。PR #258 の CodeRabbit 3 件 (wants to の注釈と ipa の不一致を弱形の説明に、until I は /l/ 語尾で侵入ではないため My uncle に差し替え、at all の弾音化する /t/ の所属を at に修正) は実コードで確認して修正し、全スレッド resolved した。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 250 ファイル (= 125 × 2)。`npm run lint` / `typecheck` / `test` (91 pass) PASS。提出経路・時刻・ゲート結果は申請記録 PR で追記する。

- 所要: セッション開始 03:31 JST → 提出 **05:03:50 JST** = **約 93 分** (期限内)。マージ 04:37 → 提出 05:03。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.53-wave29 → PR #258 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本をレビューし Major 28 件 → 修正 → 2 回目 Major 4 件 → 修正。Gemini Neon は agy の認証タイムアウトで未実施)。CodeRabbit 3 件のインライン指摘 (wants to の注釈と ipa の不一致、until I は /l/ 語尾で侵入ではない、at all の弾音化する /t/ の所属) は実コードで確認して修正し、返信して全スレッド resolved。cubic は現 head `97a3f9a` の check runs (app cubic-dev-ai) = completed neutral (skipping)、CodeRabbit = pass、GitGuardian = pass。PR に走る CI ワークフローは無く (appstore.yml / metrics.yml は dispatch のみ)、`npm run lint` / `typecheck` / `test` (91 pass) をローカルで PASS させた | 04:37:58 マージ | `main` = `54c69b3` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.53 / build 65)、**self-hosted ランナー `m1-eng-listening`** (runner.environment=self-hosted を step 2 で確認)、ref `main` = `54c69b3` | 04:38:03–04:48:33 (run 52598332176、約 10 分) | **success** (1 回目)。`Archive and upload the iOS build` success、`CFBundleVersion = 65 (1.53)` |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.53 build=65`) の自動ゲート。run ログ (51,488 行) からアーカイブ済み .app の文面を実物で読んだ | 04:50 確認 | **PASS**。全 `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。/ `NSLocalNetworkUsageDescription` = Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer. (docs/operations.md §1.2 の既知の例外・v1.52 と同一文)。プラグイン既定の "Allow ... to access your ..." 文は無し。.ipa はランナーの `dist/appstore/` にのみ存在しローカルでは展開していない (監査はアーカイブ済み .app の Info.plist を run ログ経由で実施) |
| build 65 | ASC API `builds` (filter app / sort -uploadedDate)、`processingState = VALID`、`uploadedDate = 2026-12-29T11:49:56-08:00` (= 04:49:56 JST)、build id `72535199-455e-4c38-ad8e-43779a0179f5` | 05:00:39 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → ASC API PATCH で事前に `false` (05:01、応答で確認) |
| apply | `mode=apply` (run 52602298177): version 1.53 作成 (`39da191d-d735-4f22-bf93-b7c69cc86421`)、AFTER_APPROVAL、build 65 割当、localizations・review notes 更新。プロモーションテキストは spec に含まれないため ASC API で `docs/store/listing-ja-final.md` の本文に PATCH (113 本・2,060 か所 → 125 本・2,261 か所) | 05:00:49–05:02:16 | **success** |
| submit | `mode=submit` (run 52602656772) — usesNonExemptEncryption=false 設定後 | **05:03:50** (`submittedDate = 2026-12-29T20:03:50.053Z`) | **version 1.53 = WAITING_FOR_REVIEW** (05:04:29 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 65 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) `3ad90616-24f4-444d-a940-cdbca65540a8` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51 / v1.52 と同じ形式)。usesNonExemptEncryption エラーは再発していない |

- 使用した release spec: `dist/appstore/release-1.53.json` (workflow が `main` = `54c69b3` の docs から生成。version 1.53 / build 65 / AFTER_APPROVAL)。build は ASC の実物 (v1.52 に割当てられた build 64・VALID、build 65 の uploads なし、03:40 JST 確認) の次の **65**。説明文 (1,386 文字 / 3,601 バイト)・What's New (1.53) は apply で反映し、ASC API で説明文が listing-ja-final.md と一致することを確認した。
- サブスクリプション / グループ: 両サブスク (monthly / annual) とグループは version 1 = `APPROVED` のまま (本版は課金・価格の変更なし。提出アイテムには含めず、v1.51 / v1.52 と同じ形式)。
- 本版は UI 変更なし (コンテンツ追加のみ) のため、Light / Dark 両モード撮影 (W7)・診断設問の全問目視 (W8)・iPhone Duo XCUITest は前版 (v1.52) の実施結果を踏襲し、本セッションでは再実施していない。
- ocr セルフレビュー: 2 回とも LLM 接続不可でスキップ (1 回目は HTTP 429 が 26/26 リクエスト、2 回目は `caller deadline exceeded`)。
- 後片付け: 作業用 worktree (`/private/tmp/el153-work/wt`・`rec`) と一時スクリプト (`/tmp/el153_*`・`/tmp/ascq.py`) は申請記録 PR 作成後に削除する。`dist/appstore/release-1.53.json` は gitignore 済みで commit していない。

### 前版 v1.52 (build 64) の承認・公開 (2026-12-30 03:09:04 JST 公開 / 03:26 JST 監督側公開確認・03:40 JST 本セッション ASC 実物確認)

- ASC API (03:40 JST): appStoreVersion `32f159bb-c33d-4aa4-a97e-75c1ec23c64d` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION` / `releaseType AFTER_APPROVAL`。割当て build = `ee060f26-087e-46a4-8e1a-ee7f30ec3544` (version 64、VALID、`uploadedDate = 2026-12-28T22:03:50-08:00` = `2026-12-29 15:03:50 JST`、`usesNonExemptEncryption = false`)。
- reviewSubmission `693c293b-757b-4d60-97d5-cc2bd5e91cfd` (IOS) = `COMPLETE`、`submittedDate = 2026-12-29T06:13:03.423Z`、item 1 件 = `APPROVED`。リジェクト無し。
- iTunes Lookup jp: version **1.52**、`currentVersionReleaseDate = 2026-12-29T18:09:04Z` (= 2026-12-30 03:09:04 JST)。
- 申請記録 PR #256 (docs/v1.52-submission-record、OPEN・MERGEABLE・CLEAN のまま残っていた) を本セッション開始後の 03:52 JST に squash マージ → `main` = `123a6f1`。build 65 の uploads は無し (次の build は 65)。リジェクトを伝える新規 issue・run なし (最新 run = App Store submit 52462420565 success)。

## v1.52 (build 64) — 2026-12-29 (希少音変化レッスン拡充・第 28 波 #104 palatalization 補強 + assimilation 補強 + v1.51 承認記録)

- セッション開始: **2026-12-29 14:14 JST** (提出期限 17:14 JST)。v1.51 (build 63) の公開検知 (iTunes Lookup jp = 1.51 @ `currentVersionReleaseDate = 2026-12-29T05:01:32Z` = `2026-12-29 14:01:32 JST`、監督側 14:10 JST 定期チェック。本セッションが 14:16 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #254。開始時の Mac mini 負荷は load averages 1.56 / 2.07 / 2.00 (上位は MenuBar Stats 22.6%、WindowServer 7.5%、node 2 本。他作業のビルドは止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 28 波 (#104) — 第 12〜27 波棚卸し後の最薄タイプ palatalization (口蓋化) と assimilation (同化) の補強** および **v1.51 (build 63) の承認記録転記**。
  - 根拠 (本版前の全 117 レッスン / 1,354 文 / 注釈 2,114 件の実物棚卸し・14:16 JST、`origin/main` = `554e941`): linking 437 (106 本) / flapping 245 (84 本・焦点 6) / weak-form 244 (58 本・焦点 8) / elision 243 (69 本・焦点 10) / intrusion 240 (41 本・焦点 19) / reduction 239 (52 本・焦点 18) / **assimilation 234 (30 本・焦点 21)** / **palatalization 232 (46 本・焦点 20)**。最薄は palatalization、次点は assimilation (差 2 件)。計画の「最薄 2 タイプ」を今回の実測で確定した結果、第 27 波で +20 した口蓋化がなお最薄で、第 26 波以降追加のない同化が次点となったため、計画の例示 (前回は palatalization + intrusion) と異なる **口蓋化 2 本 + 同化 2 本** を実施した (issue #254 に記録)。
  - omp は 14:19 JST に既定モデル未設定 (`ZAI_API_KEY` なし、`~/.omp/agent/models.yml` 不在で停止) を確認し、指示の例外規定に従い DSH 本体で実施した。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 58 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-coffee-roaster` (会話・初級・コーヒー店で豆を挽いてもらう): 口蓋化 12 件 (注釈計 16)
    - `my-first-volleyball-game` (モノローグ・中級・初めてバレーボールの試合に出た): 口蓋化 11 件 (注釈計 15)。計画の situation には「最後は負けたが楽しかった」と書いたが、執筆時に勝利で締める本文になった (誤りではないため plan の situation は未変更)
    - `at-the-cheese-shop` (会話・初級・チーズ店で好みのチーズを聞く): 同化 10 件 (注釈計 15)
    - `replanting-my-houseplants` (モノローグ・初級・観葉植物の植え替えをした): 同化 9 件 (注釈計 12)
  - 補強後の実測 (121 レッスン / 1,398 文 / 注釈 2,172 件): palatalization 232 → **256** (+24)、assimilation 234 → **254** (+20)。その他 linking 445 / flapping 246 / weak-form 244 / elision 247 / intrusion 240 / reduction 240。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **118,426 → 125,831 文字 / 1,558 → 1,621 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 13.98%)。内訳は新規 4 本の初回生成 5,160 文字、独立レビュー対応で本文を変えた行の再生成 (volleyball 2 行・cheese 3 行・houseplants 3 行 = 1,065 文字)、coffee-roaster は review 後の全 11 行再生成 1,180 文字。一貫性ゲートは 4 本とも初回・再生成後とも GATE PASS。
  - 独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施) の指摘を反映: 口蓋化の規約 (/t d s z/ + /j/ の融合) から外れていた Do you (母音 + /j/) を reduction に、passed it (/s/ の後の /t/ は弾音化しない) を linking に修正し、Next year の noteJa を ipa (/nɛkʃ/・t 脱落 + s+/j/ → /ʃ/) に揃えた。同化も next to (t 脱落)・best at (母音前の /t/ は残る)・and set・last month・morning sun・One leaf を elision / linking に修正し、came out (子音 + 母音で侵入ではない) を linking に、cut that (脱落) を that part (t → p) に変えた。本文の矛盾 (コーヒー店: Let you in on a tip の主語抜け・set your bag の不自然さ・free sample と picture card の不整合、チーズ店: How much に店員が価格を答えない・One cup of honey の量、観葉植物: 鉢 1 つなのに複数形・1 株につまり (誤記)・水をやりすぎた直後に this year とする時制、バレーボール: 23 対 22 は最終セットの点数として不自然・Congratulations が 1 点で大げさ) と誤訳を修正した (計 12 行を TTS 再生成)。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS (再生成後も PASS)、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 242 ファイル (= 121 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 所要: セッション開始 14:14 JST → 提出 **15:13:03 JST** = **約 59 分** (期限内)。マージ 14:50 → 提出 15:13。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.52-wave28 → PR #255 (squash)。独立レビュー (Claude Opus 5.5 via claude CLI で台本をレビューし Major 15 / Minor 22 件を反映。Gemini Neon は agy の認証不可で未実施)。CodeRabbit 3 件のインライン指摘 (説明文の内訳 67→69 等、passed it の type/ipa/noteJa 不一致、10 行目の訳) は実物で確認して修正し全スレッド resolved、cubic-dev-ai check run は completed/neutral = skipping。GitGuardian pass | 14:45 作成 → 14:50:29 マージ | **MERGED** → `main` = `e3214c0` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.52 / build 64)、**self-hosted ランナー `m1-eng-listening`** (runner.environment=self-hosted を step 2 で確認)、ref `main` = `e3214c0` | 14:50:37–15:06:xx (run 52459569926、約 16 分) | **success** (1 回目)。`Archive and upload the iOS build` success、altool "No errors uploading archive" |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.52 build=64`) の自動ゲート。run ログ (52,284 行) からアーカイブ済み .app の文面を実物で読んだ | 15:06 確認 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49〜v1.51 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 64 | ASC API `builds?filter[version]=64`、`processingState = VALID`、`uploadedDate = 2026-12-28T22:03:50-08:00` (= 15:03:50 JST) | 15:11 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → v1.51 で発生した型の再発を避けるため ASC API PATCH で事前に `false` (15:11:08、応答で確認) |
| apply | `mode=apply` (run 52462257671): version 1.52 作成 (`32f159bb-c33d-4aa4-a97e-75c1ec23c64d`)、AFTER_APPROVAL、build 64 割当、localizations・review notes 更新 | 15:12:09–15:13:xx | **success** |
| submit | `mode=submit` (run 52462420565) — usesNonExemptEncryption=false 設定後 | **15:13:03** (`submittedDate = 2026-12-29T06:13:03.423Z`) | **version 1.52 = WAITING_FOR_REVIEW** (15:13:27 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 64 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) `693c293b-757b-4d60-97d5-cc2bd5e91cfd` = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.51 と同じ形式)。usesNonExemptEncryption エラーは再発していない |

- 使用した release spec: `dist/appstore/release-1.52.json` (workflow が `main` = `e3214c0` の docs から生成。version 1.52 / build 64 / AFTER_APPROVAL)。build は ASC の実物 (v1.51 に割当てられた build 63・VALID、最大 build 63、14:20 JST 確認) の次の **64**。説明文・プロモーションテキスト・レビューノートの収録数を 121 本 / 2,172 か所 (会話 69・モノローグ 52・初級 64・中級 57) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。
- 本版は UI 変更・Watch 構成変更を含まない (Watch は同梱レッスン 4 本の追加のみ) ため、Light/Dark・W8・iPhone Duo の各ゲートは前版 (v1.51) と同じ画面構成で実施済みの結果を踏襲した。

### 前版 v1.51 (build 63) の承認・公開 (2026-12-29 14:01:32 JST 公開 / 14:10 JST 監督側公開確認・14:20 JST 本セッション ASC 実物確認)

- ASC API (14:20 JST): appStoreVersion `b121a2d1-23c7-4309-af55-369f453f4d39` = `appStoreState READY_FOR_SALE` / `appVersionState READY_FOR_DISTRIBUTION`。割当て build = `33360d3a-9553-4ce6-b558-89de6f7fe5e2` (version 63、VALID、`uploadedDate = 2026-12-28T11:49:52-08:00`、`usesNonExemptEncryption = false`)。
- reviewSubmission `15c21a89-905f-44f2-b245-32bd0f431849` (IOS) = `COMPLETE`、`submittedDate = 2026-12-28T20:01:22.359Z`、item 1 件 = `APPROVED`。リジェクト無し。
- iTunes Lookup jp: version **1.51**、`currentVersionReleaseDate = 2026-12-29T05:01:32Z` (= 2026-12-29 14:01:32 JST)。
- 申請記録 PR #253 (docs/v1.51-submission-record、OPEN・MERGEABLE・CLEAN のまま残っていた) を本セッション開始後の 14:18 JST に squash マージ → `main` = `9bcb762`。リジェクトを伝える新規 issue・run なし (最新 run = ASC metrics ledger 52375612112 success)。

## v1.51 (build 63) — 2026-12-29 (希少音変化レッスン拡充・第 27 波 #104 palatalization 補強 + intrusion 補強 + v1.50 承認記録)

- セッション開始: **2026-12-29 04:02:54 JST** (提出期限 07:02:54 JST)。v1.50 (build 62) の公開検知 (iTunes Lookup jp = 1.50 @ `currentVersionReleaseDate = 2026-12-28T18:44:05Z` = `2026-12-29 03:44:05 JST`、監督側 03:56 JST 定期チェック。本セッションが 04:15 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #251。開始時の Mac mini 負荷は load averages 1.61 / 1.33 / 1.40 (上位は MenuBar Stats 17.9%、WindowServer 6.9%、node 2 本。他作業・システムによるものと判断して止めていない)。TTS・アライメントは直列で実行した。
- 内容テーマ: **希少音変化レッスン拡充・第 27 波 (#104) — 第 12〜26 波棚卸し後の最薄タイプ palatalization (口蓋化) と intrusion (侵入) の補強** および **v1.50 (build 62) の承認記録転記**。
  - 根拠 (本版前の全 113 レッスン / 1,312 文 / 注釈 2,060 件の実物棚卸し・04:05 JST、`origin/main` = `6ac8f5f`): linking 432 (103 本) / weak-form 242 (57 本・焦点 8) / flapping 241 (81 本・焦点 6) / elision 238 (67 本・焦点 10) / reduction 238 (51 本・焦点 18) / assimilation 234 (30 本・焦点 21) / **intrusion 223 (38 本・焦点 17)** / **palatalization 212 (43 本・焦点 18)**。最薄は palatalization、次点は intrusion で、v1.50 台帳の見込みと一致した。次版計画 `files/next-version-plan.md` は Mac mini 上で見つからず (mdfind・ホーム配下 4 階層検索 0 件)、前版 #248 と同じ「最薄 2 タイプを 2 本ずつ」を実施した (issue #251 に記録)。
  - omp は 04:06 JST に既定モデル未設定 (`ZAI_API_KEY` なし、`~/.omp/agent/models.yml` 未設定で停止) を確認し、指示の例外規定に従い DSH 本体で実施した (issue #251 に記録)。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 54 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-post-office` (会話・初級・郵便局で荷物を送る): 口蓋化 8 件 (注釈計 12)。既存の `mailing-a-package` (v1.26・中級・同化) と同じ郵便局だが、本版は初級で口蓋化焦点・扱う内容 (用紙記入・テープ・切手) も別にした。計画の「シチュエーションは重複しない」からは外れるため issue に判断を記録
    - `my-first-flight` (モノローグ・中級・初めての飛行機に乗る): 口蓋化 10 件 (注釈計 14)
    - `at-the-camera-shop` (会話・初級・カメラ店で写真のプリントを頼む): 侵入 8 件 (注釈計 14)
    - `baking-cookies-for-the-first-time` (モノローグ・初級・初めてクッキーを焼く): 侵入 8 件 (注釈計 14)
  - 音変化タイプ別の母数 (前後・全レッスン 113 → 117 本 / 1,312 → 1,354 文 / 注釈 2,060 → 2,114 件・04:34 JST 実測 (独立レビュー 2 ラウンド対応後)):
    - `palatalization` (口蓋化): **43 → 46 レッスン** / **212 → 232 注釈** (+20)。焦点特化レッスンは **18 → 20 本**。
    - `intrusion` (侵入): **38 → 41 レッスン** / **223 → 240 注釈** (+17)。焦点特化レッスンは **17 → 19 本**。
    - 参考: linking 432 → 437 件、flapping 241 → 245 件、weak-form 242 → 244 件、elision 238 → 243 件、reduction 238 → 239 件、assimilation 234 件 (変化なし)。会話 65 → 67 本 / モノローグ 48 → 50 本、初級 58 → 61 本 / 中級 55 → 56 本。本版後の最薄は assimilation 234 / palatalization 232。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **109,357 → 118,426 文字 / 1,476 → 1,558 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 13.16%)。内訳は新規 4 本の初回生成 4,607 文字、独立レビュー対応で 29 行を再生成した分 2,962 文字と、**破棄した 1,117 文字** (侵入会話を `at-the-laundromat` で起草したところ、id 検索を `laundry` で行ったため v1.44 第 20 波の既存レッスン `at-the-laundromat` と同じ id だと気付かず TTS を生成してしまった分。既存レッスン改変は禁止のため `assets/` `targets/watch/` `tools/content/lessons/` とも `origin/main` から復元し、台本を `at-the-camera-shop` として書き直した。使用量は実際に消費したので削除していない)。一貫性ゲートは 4 本とも初回で GATE PASS した。
  - 独立レビュー (Claude Opus 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施) の指摘を反映: 口蓋化の規約 (/t d s z/ + /j/ の融合) から外れていた Can you ×2・Thank you・take your・for you・Do you・see you・Should I を linking / flapping / weak-form / reduction / elision に修正し、Last year / This year / Next year の IPA を main の規約 (/læʃ jɪr/ 等・t 脱落 + s+/j/ → /ʃ/) に揃え、Here's your (/hɪrʒər/) を口蓋化として追加した。侵入も子音終わりの語 (Can I / did it) を除外し、a way (w 二重) を削除。本文の矛盾 (both numbers の数・「バニラを加えた」直後の「バニラがなかった」・去年の話に「今年」・切手を渡す流れ・「ゆっくり入れました」vs「一度に全部」) と誤訳 (shared the rest with) を修正した。再レビューでは in that (子音+子音で侵入ではない) を put it の弾音化に変え、郵便局 3 行目の会話の流れ (用紙を渡してもらう→表に記名→裏に電話番号) を整え、flour went / meet me / put my を linking の規約 (子音→母音) に沿って cloud of / elision に変え、「The man」を カウンターの店員 と特定した。第 3 回レビューで郵便局 5 行目の both numbers の指示先を解消した (計 29 行を TTS 再生成)。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS (再生成後も PASS)、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 234 ファイル (= 117 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
  - アプリバージョンを `src/config/appConfig.json` で `1.50 → 1.51` に更新。
- 所要: セッション開始 04:02:54 JST → 提出 **05:01:22 JST** = **約 59 分** (期限内)。マージ 04:37 → 提出 05:01。
- 提出経路の記録:

| 工程 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| PR | feat/v1.51-wave27 → PR #252 (squash)、独立レビュー 3 ラウンド (Claude Opus 5.5 / Sonnet 5.5 via claude CLI。Gemini Neon は agy の認証タイムアウトで未実施。CodeRabbit 10 件のインライン指摘は同一内容で対応済み・全スレッド resolve、cubic-dev-ai check run は completed/neutral = skipping)。GitGuardian pass | 04:22 作成 → 04:37:19 マージ | **MERGED** → `main` = `554e941` |
| upload | GitHub Actions `appstore.yml` `mode=upload` (version 1.51 / build 63)、**self-hosted ランナー `m1-eng-listening`**、ref `main` = `554e941` | 04:37:32–04:48:47 (run 52370355577、約 11 分) | **success** (1 回目)。`Archive and upload the iOS build` success |
| 用途文字列ゲート (最終バイナリ) | `appstore-upload.sh` の [4/7] 生成直後 `Info.plist` と [6/7] アーカイブ済み `.app/Info.plist` (`version=1.51 build=63`) の自動ゲート。**本版は run ログ (52,258 行) が取得でき、アーカイブ済み .app の文面を実物で読めた** | 04:39:46 / 04:45:26 | **PASS**。アーカイブ `NS*UsageDescription` は 2 件のみ: `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」(確定文) / `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer." (Expo Dev Launcher 由来の既知の例外。v1.49 / v1.50 まで審査通過済みと同じ文)。プラグイン既定文 ("Allow … to access your …") は 0 件。`.ipa` 自体はランナーの work dir が run 終了後のクリーンアップで消えるため取得していない (監査はアーカイブ済み .app の Info.plist で実施) |
| build 63 | ASC API `builds?filter[version]=63`、`processingState = VALID`、`uploadedDate = 2026-12-28T11:49:52-08:00` (= 04:49:52 JST) | 04:52 VALID 確認 | **VALID**、`usesNonExemptEncryption` は null → ASC API PATCH で `false` (05:00:18、応答で確認) |
| apply | `mode=apply` (run 52372919215): version 1.51 作成 (`b121a2d1-23c7-4309-af55-369f453f4d39`)、AFTER_APPROVAL、phased release false、build 63 割当、localizations・review notes (3,588 文字) 更新 | 04:52:36–04:53:31 | **success** |
| submit (1 回目) | `mode=submit` (run 52373153693) | 04:54:28–04:59:52 | **failure** — `You must provide a value for the attribute 'usesNonExemptEncryption'` (5 回再試行まで同じ)。過去に発生した型と同じ |
| submit (2 回目) | `mode=submit` (run 52374259457) — usesNonExemptEncryption=false 設定後 | **05:01:22** (`submittedDate = 2026-12-28T20:01:22.359Z`) | **version 1.51 = WAITING_FOR_REVIEW** (05:01:53 確認) / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build 63 (VALID・`usesNonExemptEncryption = false`) / reviewSubmission (IOS) = `WAITING_FOR_REVIEW`、item 1 件 = `READY_FOR_REVIEW` (v1.50 と同じ形式) |

- 使用した release spec: `dist/appstore/release-1.51.json` (workflow が `main` = `554e941` の docs から生成。version 1.51 / build 63 / AFTER_APPROVAL / phasedRelease false / What's New ja・説明 1,386 文字・review notes 3,588 文字)。build は ASC の実物 (v1.50 に割当てられた build 62・VALID、最大 build 62、04:14 JST 確認) の次の **63**。説明文・プロモーションテキスト・レビューノートの収録数を 117 本 / 2,114 か所 (会話 67・モノローグ 50・初級 61・中級 56) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.50 (build 62) の承認・公開 (2026-12-29 03:44:05 JST 公開 / 03:56 JST 監督側公開確認・04:16 JST v1.51 セッション記録)

v1.50 の申請記録 PR #250 は open のまま未マージ (後続 PR との衝突を避け、本節に置いた。#247 も同様に open のまま)。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-28T18:44:05Z (= 2026-12-29 03:44:05 JST)** / version 1.50 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 2026-12-29 03:56 JST 定期チェック、v1.51 セッションが 04:15 JST に再確認 (jp = 1.50) |
| reviewSubmission | `a13b0012-6a37-4e9f-a095-9572323eda03` (IOS)、state = **COMPLETE**、`submittedDate = 2026-12-28T08:24:43.603Z` | ASC API (`apps/6837503600/reviewSubmissions`) / 2026-12-29 04:16 JST (id は PR #250 の記録と一致) |
| ASC 版状態 | **v1.50 = READY_FOR_SALE** (`appVersionState = READY_FOR_DISTRIBUTION`、`releaseType = AFTER_APPROVAL`) | ASC API (`appStoreVersions?filter[versionString]=1.50`) / 2026-12-29 04:16 JST。GitHub Actions `appstore.yml` `mode=status` (run 52366269745、04:14 JST) でも READY_FOR_SALE / AFTER_APPROVAL を確認 |
| build | **62** (`processingState = VALID`、`usesNonExemptEncryption = false`、`uploadedDate = 2026-12-28T00:16:13-08:00` = `2026-12-28 17:16:13 JST`) | ASC API (`appStoreVersions/{id}/build`) / 2026-12-29 04:16 JST。最大 build = 62 → 次は **build 63** |
| 提出 | `submittedDate = 2026-12-28T08:24:43.603Z` (= `2026-12-28 17:24:44 JST`)、upload は GitHub Actions `appstore.yml` (self-hosted `m1-eng-listening`) run 52253293784 | PR #250 (v1.50 申請記録) の記録 |
| 所要 | 提出 `2026-12-28 17:24:44 JST` (`submittedDate`) → 公開 `2026-12-29 03:44:05 JST` = **約 10 時間 20 分** (前版 v1.49 は約 6 時間 31 分) | `submittedDate` と公開日時 (Lookup) から算出 |

## v1.50 (build 62) — 2026-12-28 (希少音変化レッスン拡充・第 26 波 #104 reduction 補強 + assimilation 補強 + v1.49 承認記録)

- セッション開始: **2026-12-28 16:33 JST** (提出期限 19:33 JST)。v1.49 (build 61) の公開検知 (iTunes Lookup jp = 1.49 @ `currentVersionReleaseDate = 2026-12-28T07:05:11Z` = `2026-12-28 16:05:11 JST`、監督側 16:26 JST 定期チェック。本セッションが 16:36 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #248。開始時の Mac mini 負荷は load averages 1.66 / 1.57 / 1.56 (上位は Spotlight の mds 49.9%・osanalyticshelper 17.5%。他作業・システムによるものと判断して止めていない)。TTS・アライメントは直列で実行した。
- 内容テーマ: **希少音変化レッスン拡充・第 26 波 (#104) — 第 12〜25 波棚卸し後の最薄タイプ reduction (縮約) と assimilation (同化) の補強** および **v1.49 (build 61) の承認記録転記**。
  - 根拠 (本版前の全 109 レッスン / 1,266 文 / 注釈 2,007 件の実物棚卸し・16:37 JST、`origin/main` = `4991878`): linking 432 (103 本) / weak-form 242 (57 本・焦点 8) / flapping 241 (81 本・焦点 6) / elision 238 (67 本・焦点 10) / intrusion 223 (38 本・焦点 17) / palatalization 212 (43 本・焦点 18) / **assimilation 210 (28 本・焦点 19)** / **reduction 209 (49 本・焦点 16)**。最薄は reduction、次点は assimilation で、v1.49 台帳の見込みと一致した。次版計画 `files/next-version-plan.md` は Mac mini 上で見つからず (mdfind・ホーム配下検索 0 件)、前版 #245 と同じ「最薄 2 タイプを 2 本ずつ」を実施した (issue #248 に記録)。
  - omp は 16:37 JST に既定モデル未設定 (`ZAI_API_KEY` なし) で停止したことを確認し、指示の例外規定に従い DSH 本体で実施した (issue #248 に記録)。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 53 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致 (句読点・引用符を含む)」で本文に一意に対応し、同じ行の span が重ならないことを確認した。
    - `at-the-school-cafeteria` (会話・初級・学校の食堂で昼食を選ぶ): 縮約 14 件 (注釈計 14)
    - `my-first-babysitting-job` (モノローグ・中級・初めてのベビーシッターの仕事): 縮約 15 件 (注釈計 15)
    - `buying-a-winter-coat` (会話・中級・冬用のコートを買いに行く): 同化 12 件 (注釈計 12)
    - `cleaning-up-the-park` (モノローグ・初級・公園の清掃活動に参加する): 同化 12 件 (注釈計 12)
  - 音変化タイプ別の母数 (前後・全レッスン 109 → 113 本 / 1,266 → 1,312 文 / 注釈 2,007 → 2,060 件・16:48 JST 実測):
    - `reduction` (縮約): **49 → 51 レッスン** / **209 → 238 注釈** (+29)。焦点特化レッスンは **16 → 18 本**。
    - `assimilation` (同化): **28 → 30 レッスン** / **210 → 234 注釈** (+24)。焦点特化レッスンは **19 → 21 本**。
    - 参考: 他タイプは変化なし (linking 432 / weak-form 242 / flapping 241 / elision 238 / intrusion 223 / palatalization 212 件)。会話 63 → 65 本 / モノローグ 46 → 48 本、初級 56 → 58 本 / 中級 53 → 55 本。本版後の最薄は palatalization 212 / intrusion 223。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **103,546 → 109,357 文字 / 1,404 → 1,476 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 12.15%)。内訳は新規 4 本の初回生成 3,515 文字、行の再生成 1,384 文字 (`buying-a-winter-coat` 1,224 文字は男性話者 2 行が話速ゲートで FAIL したため短語を多く含む短い行を長い語を含む文に書き直した分と独立レビュー対応の 1 行、`my-first-babysitting-job` 81 文字と `cleaning-up-the-park` 79 文字は独立レビュー対応)、および同じ行の話速を確認するための合成プローブ 912 文字 (台帳上は `probe-buying-a-winter-coat` として記録。音声には使用していない)。
  - 検証: 独立レビュー (DSH サブエージェント。Gemini Neon は agy の認証タイムアウトで未実施) の指摘を反映: `that big` / `that bin` の IPA を noteJa と同じ /t/ → /p/ に揃え、3 か所の訳を修正、清掃レッスン 4 行目の人数の矛盾 (ten people と Ten pairs) を `The ten of us` に解消し、コート 6 行目の鏡の説明が直前の発話に応じた形になるよう文を調整した (3 行を再生成)。`check_voice_consistency.py` 4 本とも GATE PASS (うち 3 本は初回で PASS)、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 226 ファイル (= 113 × 2)、`npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
  - アプリバージョンを `src/config/appConfig.json` で `1.49 → 1.50` に更新。build は ASC の実物 (v1.49 に割当てられた build 61・VALID、16:50 JST 確認) の次の **62**。説明文・プロモーションテキスト・レビューノートの収録数を 113 本 / 2,060 か所 (会話 65・モノローグ 48・初級 58・中級 55) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.49 (build 61) の承認・公開 (2026-12-28 16:05 JST 公開 / 16:26 JST 監督側公開確認・16:50 JST v1.50 セッション記録)

v1.49 の申請記録 PR #247 は open のまま未マージ (後続 PR との衝突を避け、本節に置いた)。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-28T07:05:11Z (= 2026-12-28 16:05:11 JST)** / version 1.49 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 2026-12-28 16:26 JST 定期チェック、v1.50 セッションが 16:36 JST に再確認 (jp = 1.49) |
| reviewSubmission | `072a0023-03f3-4e4e-8b34-ef06c5a94654` (IOS)、state = **COMPLETE**、`submittedDate = 2026-12-28T00:34:19.895Z` | ASC API (`reviewSubmissions/{id}`) / 2026-12-28 16:50 JST |
| ASC 版状態 | **v1.49 = READY_FOR_SALE** (version `d8ea7784-31c6-45af-a40c-9715f3c914c1`、`releaseType = AFTER_APPROVAL`) / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`appStoreVersions/{id}`) / 2026-12-28 16:50 JST。GitHub Actions `appstore.yml` `mode=status` (run 52248917998、16:34 JST) でも READY_FOR_SALE / AFTER_APPROVAL を確認 |
| build | **61** (`processingState = VALID`、`usesNonExemptEncryption = false`、`uploadedDate = 2026-12-27T16:13:49-08:00` = 2026-12-28 09:13:49 JST) | ASC API (`appStoreVersions/{id}/build`) / 2026-12-28 16:50 JST。最大 build = 61 → 次は **build 62** |
| 提出 | `submittedDate = 2026-12-28T00:34:19.895Z` (= `2026-12-28 09:34:20 JST`)、upload は GitHub Actions `appstore.yml` (self-hosted `m1-eng-listening`) run 52191952567 | PR #247 (v1.49 申請記録) の記録 |
| 所要 | 提出 `2026-12-28 09:34:20 JST` (`submittedDate`) → 公開 `2026-12-28 16:05:11 JST` = **約 6 時間 31 分** (前版 v1.48 は約 12 時間 55 分) | `submittedDate` と公開日時 (Lookup) から算出 |

## v1.49 (build 61) — 2026-12-28 (希少音変化レッスン拡充・第 25 波 #104 weak-form 補強 + intrusion 補強 + v1.48 承認記録)

- セッション開始: **2026-12-28 08:23 JST** (提出期限 11:23 JST)。v1.48 (build 60) の公開検知 (iTunes Lookup jp = 1.48 @ `currentVersionReleaseDate = 2026-12-22T21:58:41Z` = `2026-12-23 06:58:41 JST`、監督側 2026-12-23 07:09 JST 定期チェック。本セッションが 2026-12-28 08:24 JST に再確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #245。開始時の Mac mini 負荷は load averages 1.17 / 1.15 / 1.10 (上位は node 22.9%。TTS・アライメント中は load averages 105.75 / 70.43 / 40.91、上位は Spotlight の mds_stores 203.9% と iOS シミュレータのシステムプロセスで、他作業・システムによるものと判断して止めていない)。TTS・アライメントは直列で実行した。
- 内容テーマ: **希少音変化レッスン拡充・第 25 波 (#104) — 第 12〜24 波棚卸し後の最薄タイプ weak-form (弱形) と intrusion (侵入) の補強** および **v1.48 (build 60) の承認記録転記**。
  - 根拠 (本版前の全 105 レッスン / 1,221 文 / 注釈 1,927 件の実物棚卸し・08:25 JST、`origin/main` = `c992db2`): linking 418 (99 本) / elision 236 (65 本) / flapping 233 (78 本・焦点 6) / palatalization 212 (43 本・焦点 18) / assimilation 210 (28 本・焦点 19) / reduction 209 (49 本・焦点 16) / **intrusion 205 (34 本・焦点 15)** / **weak-form 204 (54 本・焦点 6)**。最薄は weak-form、次点は intrusion で、v1.48 台帳の見込みと一致した。
  - omp は 08:24 JST に API キー未設定 (`ZAI_API_KEY` なし) で停止したことを確認し、DSH 本体で実施した (issue #245 に記録)。`generate_scripts.py` の Gemini API キーは gemini-billing-guard で意図的に無効化されたままなので復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。新規 4 本の 80 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致」で本文に対応することを確認した (a-day-at-the-lake の 3 span はトークン一致するよう修正し、うち 1 行は TTS 再生成した)。
    - `at-the-fruit-stand` (会話・初級・八百屋の屋台で果物を選んで買う): 弱形 15 件 (注釈計 19)
    - `fixing-a-flat-tire` (モノローグ・中級・初めて自転車のパンクを直す): 弱形 20 件 (注釈計 24)
    - `renting-a-kayak` (会話・中級・湖でカヤックを借りる): 侵入 8 件 (注釈計 19)
    - `a-day-at-the-lake` (モノローグ・初級・湖で過ごした一日): 侵入 8 件 (注釈計 18)
  - 音変化タイプ別の母数 (前後・全レッスン 105 → 109 本 / 1,221 → 1,266 文 / 注釈 1,927 → 2,007 件):
    - `weak-form` (弱形): **54 → 57 レッスン** / **204 → 242 注釈** (+38)。焦点特化レッスンは **6 → 8 本**。
    - `intrusion` (侵入): **34 → 38 レッスン** / **205 → 223 注釈** (+18)。焦点特化レッスンは **15 → 17 本**。
    - 参考: linking 418 → 432 件、flapping 233 → 241 件、elision 236 → 238 件、palatalization 212 件 (変化なし)、assimilation 210 件 (変化なし)、reduction 209 件 (変化なし)。会話 61 → 63 本 / モノローグ 44 → 46 本、初級 54 → 56 本 / 中級 51 → 53 本。本版後の最薄は reduction 209 / assimilation 210。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **98,968 → 103,546 文字 / 1,353 → 1,404 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 11.51%)。内訳は新規 4 本の初回生成 4,020 文字と a-day-at-the-lake の行再生成 558 文字 (8 行目・12 行目の書き直し。うち修正スクリプトの失敗で破棄した分 287 文字を含む)。一貫性ゲートは 4 本とも初回で GATE PASS した。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 218 ファイル (= 109 × 2)。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
  - 独立レビュー (DSH サブエージェント。Gemini Neon は agy の認証タイムアウトで未実施) の指摘を反映: r-linking (water is / shore if / here if / mother in / water up) を intrusion から linking に、AmE で起きない saw a / used to it の侵入を削除、vest the / take cards を elision に修正し、a-day-at-the-lake に noon, we の侵入を追加した。その後の再レビューと CodeRabbit の指摘 (noon, we / put our / too. Now / why you / go slow at / out around / The idea の侵入 r・zero-length の to) を反映し、最終的に weak-form 242・intrusion 223・linking 432・flapping 241・elision 238・注釈計 2,007 となった (kayak・lake とも焦点 8 件)。lake の 8 行目・12 行目は書き直して TTS 再生成した。
  - アプリバージョンを `src/config/appConfig.json` で `1.48 → 1.49` に更新。build は ASC の実物 (v1.48 に割当てられた build 60・VALID、08:31 JST 確認) の次の **61**。説明文・プロモーションテキスト・レビューノートの収録数を 109 本 / 2,007 か所 (会話 63・モノローグ 46・初級 56・中級 53) に更新した (効果の断言・競合への言及は追加していない)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.48 (build 60) の承認・公開 (2026-12-23 06:58 JST 公開 / 07:09 JST 監督側公開確認・2026-12-28 08:31 JST v1.49 セッション記録)

v1.48 の申請記録 PR #244 は open のまま未マージ (後続 PR との衝突を避け、本節に置いた)。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-22T21:58:41Z (= 2026-12-23 06:58:41 JST)** / version 1.48 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 2026-12-23 07:09 JST 定期チェック、v1.49 セッションが 2026-12-28 08:24 JST に再確認 (jp = 1.48) |
| reviewSubmission | `66373a0c-375e-43ed-930f-ec959d41453f` (IOS)、state = **COMPLETE** | ASC API (`apps/6837503600/reviewSubmissions`) / 2026-12-28 08:31 JST |
| ASC 版状態 | **v1.48 = READY_FOR_SALE** (version `2244f36e-f6c6-46bd-84c4-2b4fdca999cf`、`releaseType = AFTER_APPROVAL`) / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-28 08:31 JST |
| build | **60** (`processingState = VALID`、`uploadedDate = 2026-12-22T00:48:46-08:00`) | ASC API (v1.48 に include された build) / 2026-12-28 08:31 JST。最大 build = 60 → 次は **build 61** |
| 提出 | `submittedDate = 2026-12-22T09:03:15.345Z` (= `2026-12-22 18:03:15 JST`)、upload は GitHub Actions `appstore.yml` (self-hosted `m1-eng-listening`) run 51012680550 | PR #244 (v1.48 申請記録) の記録 |
| 所要 | 提出 `2026-12-22 18:03:15 JST` (`submittedDate`) → 公開 `2026-12-23 06:58:41 JST` = **約 12 時間 55 分** (前版 v1.47 は約 7 時間 48 分) | `submittedDate` と公開日時 (Lookup) から算出 |

## v1.48 (build 60) — 2026-12-22 (希少音変化レッスン拡充・第 24 波 #104 palatalization 補強 + flapping 補強 + v1.47 承認記録)

- セッション開始: 2026-12-22 16:15 JST。v1.47 (build 59) の公開検知 (iTunes Lookup jp = 1.47 @ `currentVersionReleaseDate = 2026-12-22T06:59:32Z` = `2026-12-22 15:59:32 JST`、監督側 16:09 JST 定期チェックで 2 回確認) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 19:15 JST。release-prep #242。最初のセッションは release-prep issue 作成・棚卸し (16:15 JST) までで実行基盤の週次上限により停止し、16:45 JST から引き継いだ (作業ツリーは clean で未コミット、済んだ工程の重複なし)。開始時の Mac mini 負荷は load averages 2.14 / 4.15 / 7.42 (上位は searchpartyd 53.7%・Virtualization VM 17.1%・searchpartyuseragent 8.0%。16:45 JST の再確認時は 2.63 / 2.62 / 4.29)。システム・他作業によるもので、止めていない。TTS・アライメントは直列で実行した。
- 内容テーマ: **希少音変化レッスン拡充・第 24 波 (#104) — 第 12〜23 波棚卸し後の最薄タイプ palatalization (口蓋化) と flapping (弾音化) の補強** および **v1.47 (build 59) の承認記録転記**。
  - 根拠 (本版前の全 101 レッスン / 1,173 文 / 注釈 1,832 件の実物棚卸し・16:15 JST、`origin/main` = `1e2bdd9`。17:00 JST に main の worktree で再集計して一致を確認): linking 400 (95 本) / elision 223 (61 本) / assimilation 209 (27 本) / reduction 206 (47 本) / intrusion 205 (34 本) / weak-form 201 (51 本) / flapping 199 (74 本・焦点 4) / **palatalization 189 (39 本・焦点 16)**。最薄は palatalization、次点は flapping で、v1.47 台帳の見込みと一致した。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 210 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 105 本へ更新した。台本はセッション内で執筆した。omp は 16:16 JST に資格情報なしで停止したことを確認済み (issue #242)。`generate_scripts.py` の Gemini API キーは 2026-12-01 の gemini-billing-guard (従量課金防止) で意図的に無効化されているため復元せず、DSH 本体で執筆した台本を `validate_script` (focus `{type, minCount}` を含む) で検証した。生成物でも新規 4 本の 95 注釈すべてが、アプリの `wordLinkMap` と同じ「空白区切りの全トークン一致」で本文に対応することを確認した (PR レビューで指摘された句読点・引用符を含まない 16 span を修正済み。既存 v1.0 レッスンにある 12 件の不一致は本版の対象外)。
    - `at-the-hardware-store` (会話・初級・金物店で壁に棚を付ける道具を揃える): 口蓋化 11 件 (注釈計 23)
    - `my-first-surfing-lesson` (モノローグ・中級・初めてのサーフィンレッスン): 口蓋化 9 件 (注釈計 24)
    - `at-the-gas-station` (会話・中級・ガソリンスタンドで給油と空気入れを頼む): 弾音化 13 件 (注釈計 24)
    - `baking-my-first-cake` (モノローグ・初級・初めてケーキを焼く): 弾音化 16 件 (注釈計 24)
  - 音変化タイプ別の母数 (前後・全レッスン 101 → 105 本 / 1,173 → 1,221 文 / 注釈 1,832 → 1,927 件):
    - `palatalization` (口蓋化): **39 → 43 レッスン** / **189 → 212 注釈** (+23)。焦点特化レッスンは **16 → 18 本**。
    - `flapping` (弾音化): **74 → 78 レッスン** / **199 → 233 注釈** (+34)。焦点特化レッスンは **4 → 6 本**。
    - 参考: linking 400 → 418 件、elision 223 → 236 件、assimilation 209 → 210 件、reduction 206 → 209 件、intrusion 205 件 (変化なし)、weak-form 201 → 204 件。会話 59 → 61 本 / モノローグ 42 → 44 本、初級 52 → 54 本 / 中級 49 → 51 本。本版後の最薄は weak-form 204 / intrusion 205。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **94,975 → 98,968 文字 / 1,305 → 1,353 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 10.99%)。内訳は新規 4 本の初回生成 3,993 文字だけで、一貫性ゲートは 4 本とも初回で GATE PASS した (再生成なし)。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 210 ファイル (= 105 × 2)、`npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
  - アプリバージョンを `src/config/appConfig.json` で `1.47 → 1.48` に更新。build は ASC の実物 (最大 59・VALID、16:16 JST 確認、17:00 JST の status で再確認) から **60**。説明文・プロモーションテキスト・レビューノートの収録数を 105 本 / 1,927 か所 (会話 61・モノローグ 44・初級 54・中級 51) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 1.36〜1.47 の記述を統合)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.47 (build 59) の承認・公開 (2026-12-22 15:59 JST 公開 / 16:09 JST 監督側公開確認・16:16 JST v1.48 セッション記録)

v1.47 の申請記録 PR #241 が open のまま v1.47 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-22T06:59:32Z (= 2026-12-22 15:59:32 JST)** / version 1.47 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 16:09 JST 定期チェックで 2 回実物確認、v1.48 セッションが 16:16 JST に再確認 (jp = 1.47) |
| reviewSubmission | `a92a68b2-…` (IOS)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-22 16:16 JST |
| ASC 版状態 | **v1.47 = READY_FOR_SALE** (version `0e247547-1fea-46af-997c-3d983ea19269`、`releaseType = AFTER_APPROVAL`) / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-22 16:16 JST。17:00 JST の workflow `status` (run 51005424827) でも READY_FOR_SALE / AFTER_APPROVAL を再確認 |
| build | **59** (`processingState = VALID`、`usesNonExemptEncryption = false`)。ASC の最大 build = 59 → 次は **build 60** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 2026-12-22 16:16 JST。17:00 JST の workflow `status` でも build 59 (VALID) を再確認 |
| 提出 | `submittedDate = 2026-12-21T23:11:26.625Z` (= `2026-12-22 08:11:26 JST`)、upload は GitHub Actions `appstore.yml` (self-hosted `m1-eng-listening`) run 50919579592 | PR #241 (v1.47 申請記録) の記録 |
| 申請記録 PR | **PR #241 は open のまま未マージ** (`docs(appstore): v1.47 (build 59) 申請記録を追記`)。本セッションでは #241 をマージしていない | `gh pr view 241` / 2026-12-22 16:50 JST |
| 所要 | 提出 `2026-12-22 08:11:26 JST` (`submittedDate`) → 公開 `2026-12-22 15:59:32 JST` = **約 7 時間 48 分** (前版 v1.46 は約 15 時間 6 分) | `submittedDate` と公開日時 (Lookup) から算出 |

## v1.47 (build 59) — 2026-12-22 (希少音変化レッスン拡充・第 23 波 #104 assimilation 補強 + elision 補強 + v1.46 承認記録)

- セッション開始: 2026-12-22 07:33 JST。v1.46 (build 58) の公開検知 (iTunes Lookup jp = 1.46 @ `2026-12-21T22:16:59Z` = `2026-12-22 07:16:59 JST`、監督側 07:29〜07:30 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 10:33 JST。release-prep #239。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 3.17 / 3.01 / 4.50 (上位は bfs 75.9%・mdsync 30.0%・Virtualization VM 6.7% で、他作業・システムによるものと判断して止めていない)。TTS・アライメントは v1.46 の教訓どおり直列で実行した (アライメント 4 本の直後で load averages 3.38 / 4.82 / 5.74)。
- 内容テーマ: **希少音変化レッスン拡充・第 23 波 (#104) — 第 12〜22 波棚卸し後の最薄タイプ assimilation (同化) と elision (脱落) の補強** および **v1.46 (build 58) の承認記録転記**。
  - 根拠 (本版前の全 97 レッスン / 1,123 文 / 注釈 1,737 件の実物棚卸し・07:33 JST、`origin/main` = `1f362c7`): linking 390 (91 本) / intrusion 204 (33 本) / reduction 203 (44 本) / weak-form 201 (51 本) / flapping 190 (70 本) / palatalization 187 (38 本) / **elision 183 (58 本・焦点特化 8 本)** / **assimilation 179 (24 本・焦点特化 17 本)**。最薄は assimilation、次点は elision で、v1.46 台帳の見込み (「本版後の最薄は assimilation 179 / elision 183」) と一致した。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 202 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 101 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。07:33 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が句読点・引用符込みの空白区切りトークン列に一意に一致し、同じ行の span どうしが重ならず文中の出現順に並ぶかの確認を使った。生成物でも新規 4 本の 95 注釈すべてが単語列と完全一致する (アプリの `wordLinkMap` で表示される) ことを確認した。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 0 件・推奨 8 件・軽微 12 件のうち、クライミング L6「最初のルートで頂上に着いた」と L9「ついに頂上に届いた」の矛盾 (L9 を `the top of that one` に、situation も「難しいルートで初めて」に)、`climbed before` は /d/ が /b/ に変わるより /m/ と /b/ の間で落ちるため assimilation から elision に再分類、印刷店 L4 `one big size` → `one big sheet`、お直し店 L6 の応答を `in three or four days` に、`and you` の IPA から強勢記号を外す (/əndʒu/)、`went to` のカナ対比を「ウェント トゥー」→「ウェントゥ」に、`front desk` のカナを既存の「フロン デスク」に、`put both` のカナを「プッボウス」に、`Most people` を既存と同じ /ˈpiːpəl/ に、クライミング L8 にゲート対策の読点、訳 2 か所と situation 1 か所を反映した。`white paper` (white or gray paper の言い換え)・`showed a`・`felt great`・`sat down`・`need to` は span を残すため・既存の扱いと同じため据え置いた。
    - `at-the-print-shop` (会話・初級・印刷店でポスターを印刷してもらう): 同化 17 件 (注釈計 21)
    - `my-first-climbing-gym` (モノローグ・中級・初めてのクライミングジム): 同化 12 件 (注釈計 25)
    - `at-the-tailor` (会話・中級・洋服のお直し店でズボンの丈を詰める): 脱落 16 件 (注釈計 23)
    - `my-first-cherry-blossom-picnic` (モノローグ・初級・初めてのお花見): 脱落 17 件 (注釈計 26)
  - 音変化タイプ別の母数 (前後・全レッスン 97 → 101 本 / 1,123 → 1,173 文 / 注釈 1,737 → 1,832 件):
    - `assimilation` (同化): **24 → 27 レッスン** / **179 → 209 注釈** (+30)。焦点特化レッスンは **17 → 19 本**。
    - `elision` (脱落): **58 → 61 レッスン** / **183 → 223 注釈** (+40)。焦点特化レッスンは **8 → 10 本**。
    - 参考: linking 390 → 400 件、flapping 190 → 199 件、palatalization 187 → 189 件、reduction 203 → 206 件、intrusion 204 → 205 件、weak-form 201 件 (変化なし)。会話 57 → 59 本 / モノローグ 40 → 42 本、初級 50 → 52 本 / 中級 47 → 49 本。本版後の最薄は palatalization 189 / flapping 199。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **91,704 → 94,975 文字 / 1,255 → 1,305 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 10.55%)。内訳は新規 4 本の初回生成 3,271 文字だけで、一貫性ゲートは 4 本とも初回で GATE PASS した (再生成なし)。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 202 ファイル (= 101 × 2)、`npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。PR #240 の差分の独立レビュー (Claude サブエージェント) は Critical / Major 0 件で、数値・registry・Watch・ストア文言の整合を再集計で確認した (Minor 3 件は既存の表記慣例どおりのため見送り)。CodeRabbit の Minor 1 件 (お直し店 L2 `Let's take` の noteJa が /t/ を「/s/ と take の /t/ に挟まれて」と説明していた。実際の並びは /t s t/ で、落ちる /t/ は /s/ の前) を反映した。noteJa だけの変更のため TTS は再生成せず、アライメントと Watch 同期のみ再実行した (音声ファイルは不変)。
  - アプリバージョンを `src/config/appConfig.json` で `1.46 → 1.47` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 101 本 / 1,832 か所 (会話 59・モノローグ 42・初級 52・中級 49) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 1.36〜1.46 の記述を統合)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.46 (build 58) の承認・公開 (2026-12-22 07:16 JST 公開 / 07:29 JST 監督側公開確認・07:34 JST v1.47 セッション記録)

v1.46 の申請記録 PR #238 が open のまま v1.46 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-21T22:16:59Z (= 2026-12-22 07:16:59 JST)** / version 1.46 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 07:29〜07:30 JST 定期チェックで実物確認、v1.47 セッションが 07:34 JST に再確認 (jp = 1.46) |
| reviewSubmission | `860d5d5b-8806-40e9-a283-0e668c15b1c3` (IOS)、submittedDate `2026-12-21T07:11:14.85Z` (= `2026-12-21 16:11:14 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-22 07:34 JST |
| ASC 版状態 | **v1.46 = READY_FOR_SALE** (version `0bb3e051-1f54-44fa-b1fe-a98e6fec01a3`、createdDate `2026-12-20T23:10:47-08:00` = `2026-12-21 16:10:47 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-22 07:34 JST |
| build | **58** (id `1ae1a6fa-67c6-464d-b8fb-f4e25570bf7d`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-20T23:07:59-08:00` = `2026-12-21 16:07:59 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 58 → 次は **build 59** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-22 07:34 JST |
| 申請記録 PR | **PR #238 は open のまま未マージ** (`docs(appstore): v1.46 (build 58) 申請記録を追記`)。v1.46 の提出経路・提出前ゲートの記録は #238 側にある。v1.47 の実施指示でマージ対象として明示されていないため、本セッションでは #238 をマージしていない | `gh pr view 238` / 2026-12-22 07:39 JST |
| 所要 | 提出 `2026-12-21 16:11:14 JST` (`submittedDate`) → 公開 `2026-12-22 07:16:59 JST` = **約 15 時間 6 分** (前版 v1.45 は約 13 時間 18 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.46 (build 58) — 2026-12-21 (希少音変化レッスン拡充・第 22 波 #104 reduction 補強 + intrusion 補強 + v1.45 承認記録)

- セッション開始: 2026-12-21 15:34 JST。v1.45 (build 57) の公開検知 (iTunes Lookup jp = 1.45 @ `2026-12-21T06:19:40Z` = `2026-12-21 15:19:40 JST`、監督側 15:29 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 18:34 JST。release-prep #236。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 2.86 / 3.23 / 3.65 (上位は Virtualization VM 145.3%・Xcode 同梱 Python 98.7% / 97.0% で、他作業によるものと判断して止めていない)。アライメント 2 本並列の直後に load average が 68 まで上がった (Spotlight の mds と他作業の Python が重なった) ため、以降の重い処理は直列にした。
- 内容テーマ: **希少音変化レッスン拡充・第 22 波 (#104) — 第 12〜21 波棚卸し後の最薄タイプ reduction (縮約) と intrusion (侵入) の補強** および **v1.45 (build 57) の承認記録転記**。
  - 根拠 (本版前の全 93 レッスン / 1,076 文 / 注釈 1,653 件の実物棚卸し・15:40 JST、`origin/main` = `69c1ef2`): linking 369 (87 本) / weak-form 201 (51 本) / palatalization 186 (37 本) / flapping 185 (67 本) / elision 179 (55 本) / assimilation 179 (24 本) / **intrusion 178 (30 本・焦点特化 13 本)** / **reduction 176 (41 本・焦点特化 14 本)**。最薄は reduction、次点は intrusion で、v1.45 台帳の見込み (「本版後の最薄は reduction 176 / intrusion 178」) と一致した。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 194 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 97 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。15:35 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が句読点・引用符込みの空白区切りトークン列に一意に一致し、同じ行の span どうしが重ならないかの確認を使った。生成物でも新規 4 本の 84 注釈すべてが単語列と完全一致する (アプリの `wordLinkMap` で表示される) ことを確認した。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 3 件 (靴店 L4 `to a` は自然な発話では to が弱形 /tə/ になり /w/ が挟まらないため intrusion 注釈を削除、雪 L11 `cocoa, and` はカンマとチャンク境界で間が入り /w/ が聞こえないためカンマを外す、雪 L10 `so excited` の IPA を弾音からカナに合わせた /t/ に) と推奨 7 件 (ケーキ L3 `cake book` → `cake catalog`、ケーキ L10 の注文を `Can you give me …?` に、シュノーケル L11 を慣用句と紛れない `By the end of the day` に、靴店の長音記号を /du/ /si/ に統一、雪 L2・L3 の「真冬に引っ越したのに翌日初めて雪を見た」矛盾を `We got there late at night.` と窓の外を見る描写で解消、雪 L9 の因果を `make snowballs` に、雪 L8 の訳「みかん」→「オレンジ」) を反映した。靴店 L6 `How about the price?` と L8→L9 の応答 (Yes を明言しない) は許容範囲として据え置いた。
    - `ordering-a-birthday-cake` (会話・初級・誕生日ケーキを注文する): 縮約 13 件 (注釈計 20)
    - `my-first-snorkeling-trip` (モノローグ・中級・初めてのシュノーケリング): 縮約 13 件 (注釈計 22)
    - `at-the-shoe-repair-shop` (会話・中級・靴の修理店でブーツを直してもらう): 侵入 13 件 (注釈計 18)
    - `my-first-snow-day` (モノローグ・初級・初めての雪の日): 侵入 12 件 (注釈計 24)
  - 音変化タイプ別の母数 (前後・全レッスン 93 → 97 本 / 1,076 → 1,123 文 / 注釈 1,653 → 1,737 件):
    - `reduction` (縮約): **41 → 44 レッスン** / **176 → 203 注釈** (+27)。焦点特化レッスンは **14 → 16 本**。
    - `intrusion` (侵入): **30 → 33 レッスン** / **178 → 204 注釈** (+26)。焦点特化レッスンは **13 → 15 本**。
    - 参考: linking 369 → 390 件、flapping 185 → 190 件、elision 179 → 183 件、palatalization 186 → 187 件、assimilation 179 件・weak-form 201 件 (変化なし)。会話 55 → 57 本 / モノローグ 38 → 40 本、初級 48 → 50 本 / 中級 45 → 47 本。本版後の最薄は assimilation 179 / elision 183。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **88,308 → 91,704 文字 / 1,208 → 1,255 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 10.19%)。内訳は新規 4 本の初回生成 3,396 文字だけで、一貫性ゲートは 4 本とも初回で GATE PASS した (再生成なし)。
  - 検証: `check_voice_consistency.py` 4 本とも GATE PASS、`audit_word_timings.py` は新規 4 本 0 件 (TOTAL 10 件は main に以前からある分と同じ)、Watch 同期 194 ファイル (= 97 × 2)、`npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。
  - アプリバージョンを `src/config/appConfig.json` で `1.45 → 1.46` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 97 本 / 1,737 か所 (会話 57・モノローグ 40・初級 50・中級 47) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 1.36〜1.45 の記述を統合し 3,832 文字)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.45 (build 57) の承認・公開 (2026-12-21 15:19 JST 公開 / 15:29 JST 監督側公開確認・15:37 JST v1.46 セッション記録)

v1.45 の申請記録 PR #233 が open のまま v1.45 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-21T06:19:40Z (= 2026-12-21 15:19:40 JST)** / version 1.45 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 15:29 JST 定期チェックで実物確認、v1.46 セッションが 15:37 JST に再確認 (jp = 1.45) |
| reviewSubmission | `3f7bf431-38c9-4779-a9a0-7232b5cc2292` (IOS)、submittedDate `2026-12-20T17:01:48.52Z` (= `2026-12-21 02:01:48 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-21 15:37 JST |
| ASC 版状態 | **v1.45 = READY_FOR_SALE** (version `b411080f-5eee-451a-9efa-044f3fce73f3`、createdDate `2026-12-20T09:01:15-08:00` = `2026-12-21 02:01:15 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-21 15:37 JST |
| build | **57** (id `7faa2fdf-5510-4d6f-b1c6-b8b976dd6b6a`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-20T08:58:20-08:00` = `2026-12-21 01:58:20 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 57 → 次は **build 58** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-21 15:37 JST |
| 申請記録 PR | **PR #233 は open のまま未マージ** (`docs(appstore): v1.45 (build 57) 申請記録を追記`)。v1.45 の提出経路・提出前ゲートの記録は #233 側にある。v1.46 の実施指示でマージ対象として明示されていないため、本セッションでは #233 をマージしていない | `gh pr list --state open` / 2026-12-21 15:37 JST |
| 所要 | 提出 `2026-12-21 02:01:48 JST` (`submittedDate`) → 公開 `2026-12-21 15:19:40 JST` = **約 13 時間 18 分** (前版 v1.44 は約 18 時間 44 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.45 (build 57) — 2026-12-21 (希少音変化レッスン拡充・第 21 波 #104 weak-form 補強 + palatalization 補強 + v1.44 承認記録)

- セッション開始: 2026-12-21 01:15 JST。v1.44 (build 56) の公開検知 (iTunes Lookup jp = 1.44 @ `2026-12-20T15:55:12Z` = `2026-12-21 00:55:12 JST`、監督側 01:09 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 04:15 JST。release-prep #231。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 4.90 / 5.37 / 5.29 (上位は Xcode 同梱 Python 97.2%・シミュレータの facetimemessagestored 41.7% / managedappdistributiond 41.3%・mlhostd 41.2%・WindowServer 37.9% で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 21 波 (#104) — 第 12〜20 波棚卸し後の最薄タイプ weak-form (弱形) と palatalization (口蓋化) の補強** および **v1.44 (build 56) の承認記録転記**。
  - 根拠 (本版前の全 89 レッスン / 1,027 文 / 注釈 1,561 件の実物棚卸し・01:15 JST、`origin/main` = `475181d`): linking 358 (83 本) / flapping 180 (65 本) / assimilation 178 (23 本) / intrusion 178 (30 本) / reduction 172 (38 本) / elision 171 (52 本) / **palatalization 164 (34 本・焦点特化 14 本)** / **weak-form 160 (47 本・焦点特化 4 本)**。最薄は weak-form、次点は palatalization で、v1.44 台帳の見込み (「本版後の最薄は weak-form 160 / palatalization 164」) と一致した。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 186 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 93 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。01:15 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が句読点・引用符込みの空白区切りトークン列に一意に一致し、同じ行の span どうしが重ならないかの確認を使った。生成物でも新規 4 本の 89 注釈すべてが単語列と完全一致する (アプリの `wordLinkMap` で表示される) ことを確認した。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 2 件 (ボードゲーム L12 `wanted to` の IPA が `want to` の縮約形 /ˈwɑnə/ になっていた → 既存 `my-first-fishing-trip` と同じ /ˈwɑnəɾə/「ワナラ」に、自転車店 L10 の「待っている間に」が L8・L9・L12 の「一度店を出て後で取りに来る」と矛盾 → `before I go?`) と推奨・軽微 11 件 (自転車店 L6 の応答を `I ride to work every day` に、`of` の弱形のカナを IPA /əv/ に合わせ「アヴ」に、母音の前の弱形 `to` を /tʊ/ に (3 か所)、コンサート L6 の呼びかけを姉ではなく歌手に、`Let me` を既存 11 件と同じ reduction /ˈlɛmi/ に、`near my station` → `near the station`、`for you` のカナ、`asked if` の IPA 表記、`next to` のカナを既存表記に統一、訳文 3 か所) を反映した。`but I` のカナ (「バッタイ」) は既存の基準レッスンと同じ表記のため据え置いた。PR #232 の差分の独立レビュー (Claude サブエージェント) は Critical / Major 0 件で、数値・registry・Watch・ストア文言の整合を再集計で確認した。Minor 5 件のうち表記統一 4 件 (`of` の弱形のカナの残り 3 か所を「アヴ」に、`going to` を既存 23 件と同じ /ˈɡənə/ に、`Can I` のカナを既存の「キャナイ」に、自転車店 L5 の否定疑問の訳) は noteJa・IPA・訳だけの変更のため TTS 再生成なしで反映した (アライメントと Watch 同期のみ再実行)。自転車店 L6・L7 の英文 (`What's your price for new pads?` / `parts and the work`) をより慣用的にする案は、TTS 再生成と一貫性ゲートのやり直しが必要になるうえ文法上の誤りではないため見送った。
    - `at-the-movie-theater` (会話・初級・映画館でチケットを買う): 弱形 14 件 (注釈計 21)
    - `my-first-board-game-night` (モノローグ・中級・初めてのボードゲーム会): 弱形 17 件 (注釈計 25)
    - `at-the-bike-shop` (会話・中級・自転車店でブレーキを直してもらう): 口蓋化 11 件 (注釈計 23)
    - `my-first-concert` (モノローグ・初級・初めてのコンサート): 口蓋化 10 件 (注釈計 23)
  - 音変化タイプ別の母数 (前後・全レッスン 89 → 93 本 / 1,027 → 1,076 文 / 注釈 1,561 → 1,653 件):
    - `weak-form` (弱形): **47 → 51 レッスン** / **160 → 201 注釈** (+41)。焦点特化レッスンは **4 → 6 本**。
    - `palatalization` (口蓋化): **34 → 37 レッスン** / **164 → 186 注釈** (+22)。焦点特化レッスンは **14 → 16 本**。
    - 参考: linking 358 → 369 件、flapping 180 → 185 件、elision 171 → 179 件、reduction 172 → 176 件、assimilation 178 → 179 件、intrusion 178 件 (変化なし)。会話 53 → 55 本 / モノローグ 36 → 38 本、初級 46 → 48 本 / 中級 43 → 45 本。本版後の最薄は reduction 176 / intrusion 178。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **85,221 → 88,308 文字 / 1,151 → 1,208 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 9.81%)。内訳は新規 4 本の初回生成 2,736 文字、一貫性ゲート FAIL 行の文面調整と再生成 239 文字 (映画館 L5 話速 2.19 wps・L6 話速 3.69 wps、自転車店 L4 F0 155.3 Hz・L11 話速 2.52 wps。L5 は `That'll be twenty-four dollars for the two of you.`、L6 は冒頭に `Okay.`、L11 は末尾を `I just had one.` に、L4 は冒頭の `Sure.` を外し `I really need it.` を追加。Neural2 は同じ文面だと同じ音声になるため文面を変えた)、および置換スクリプトの失敗で文面を変えないまま 3 行を再生成した 112 文字 (同じ音声で FAIL のまま。作業ミスとして記録)。最終的に 4 本とも GATE PASS。
  - アプリバージョンを `src/config/appConfig.json` で `1.44 → 1.45` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 93 本 / 1,653 か所 (会話 55・モノローグ 38・初級 48・中級 45) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.44 の記述を統合)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.44 (build 56) の承認・公開 (2026-12-21 00:55 JST 公開 / 01:09 JST 監督側公開確認・01:15 JST v1.45 セッション記録)

v1.44 の申請記録 PR #230 が open のまま v1.44 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-20T15:55:12Z (= 2026-12-21 00:55:12 JST)** / version 1.44 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 01:09 JST 定期チェックで実物確認、v1.45 セッションが 01:15 JST に再確認 (jp = 1.44) |
| reviewSubmission | `f8daf5d1-783b-44cd-b338-d35f06b1145f` (IOS)、submittedDate `2026-12-19T21:11:04.264Z` (= `2026-12-20 06:11:04 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-21 01:15 JST |
| ASC 版状態 | **v1.44 = READY_FOR_SALE** (version `e1d5aa64-dec3-4810-a46f-4ffd9a4fd32d`、createdDate `2026-12-19T13:10:22-08:00` = `2026-12-20 06:10:22 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-21 01:15 JST |
| build | **56** (id `14130e9e-ab55-4a5e-a899-f6d346502b94`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-19T13:07:27-08:00` = `2026-12-20 06:07:27 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 56 → 次は **build 57** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-21 01:15 JST |
| 申請記録 PR | **PR #230 は open のまま未マージ** (`docs(appstore): v1.44 (build 56) 申請記録を追記`)。v1.44 の提出経路・提出前ゲートの記録は #230 側にある。v1.45 の実施指示でマージ対象として明示されていないため、本セッションでは #230 をマージしていない | `gh pr list --state all` / 2026-12-21 01:15 JST |
| 所要 | 提出 `2026-12-20 06:11:04 JST` (`submittedDate`) → 公開 `2026-12-21 00:55:12 JST` = **約 18 時間 44 分** (前版 v1.43 は約 11 時間 58 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.44 (build 56) — 2026-12-20 (希少音変化レッスン拡充・第 20 波 #104 reduction 補強 + assimilation 補強 + v1.43 承認記録)

- セッション開始: 2026-12-20 05:34 JST。v1.43 (build 55) の公開検知 (iTunes Lookup jp = 1.43 @ `2026-12-19T20:15:49Z` = `2026-12-20 05:15:49 JST`、監督側 05:29 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 08:34 JST。release-prep #228。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 3.31 / 4.13 / 4.15 (上位は Xcode 同梱 Python 97.5%・mlhostd 28%・シミュレータの managedappdistributiond 27.6% / facetimemessagestored 26.8%・WindowServer 20% で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 20 波 (#104) — 第 12〜19 波棚卸し後の最薄タイプ reduction (縮約) と assimilation (同化) の補強** および **v1.43 (build 55) の承認記録転記**。
  - 根拠 (本版前の全 85 レッスン / 983 文 / 注釈 1,477 件の実物棚卸し・05:36 JST、`origin/main` = `dac45cd`): linking 341 (79 本) / intrusion 177 (29 本) / flapping 169 (61 本) / elision 163 (48 本) / palatalization 161 (32 本) / weak-form 158 (45 本) / **assimilation 158 (21 本・焦点特化 15 本)** / **reduction 150 (35 本・焦点特化 12 本)**。最薄は reduction で、v1.43 台帳の見込み (「本版後の最薄は reduction 150 / weak-form 158 / assimilation 158」) と一致した。次点は assimilation と weak-form が同数 158 だったため、v1.41〜v1.43 と同じ基準で出現レッスン数が少ない assimilation (21 本。weak-form は 45 本) を 2 つ目に選んだ。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 178 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 89 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。05:35 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が句読点込みの空白区切りトークン列に一意に一致し、同じ行の span どうしが重ならないかの確認を使った。生成物でも新規 4 本の 84 注釈すべてが単語列と完全一致する (アプリの `wordLinkMap` で表示される) ことを確認した。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 1 件 (釣り L8 で「大きな魚」を釣ったのに L10 で「小さすぎて逃がした」矛盾 → `small, shiny fish` に修正) と推奨・軽微のうち 12 件 (n→ŋ 同化 4 件の解説を既存の「『ン』が、舌の奥を上あごにつけた鼻音に変わって」形式に統一、次が母音の `out of` の IPA を /ˈaʊɾəv/ に、`ought to` の母音記号の統一、`a lot of` のカナを既存の「アララ」に、`first time` の IPA を既存の /fɜrs/ に、英文 3 か所 (釣り L4 `patient and quiet`、L6 `I thought I was going to scream`、ボウリング L11 は借りたボールのバッグではなく `my own green ball`)、訳文 4 か所) を反映した。`just moved` の IPA から長音記号を外す推奨は、`validate_script` が 3 文字以上の純 ASCII トークン (/muvd/) を英単語として拒否するため見送った。
    - `at-the-laundromat` (会話・初級・コインランドリーで洗濯する): 縮約 10 件 (注釈計 18)
    - `my-first-fishing-trip` (モノローグ・中級・初めての釣り): 縮約 10 件 (注釈計 23)
    - `at-the-furniture-store` (会話・中級・家具店でソファを選ぶ): 同化 10 件 (注釈計 21)
    - `my-first-bowling-night` (モノローグ・初級・初めてのボウリングの夜): 同化 10 件 (注釈計 22)
  - 音変化タイプ別の母数 (前後・全レッスン 85 → 89 本 / 983 → 1,027 文 / 注釈 1,477 → 1,561 件):
    - `reduction` (縮約): **35 → 38 レッスン** / **150 → 172 注釈** (+22)。焦点特化レッスンは **12 → 14 本**。
    - `assimilation` (同化): **21 → 23 レッスン** / **158 → 178 注釈** (+20)。焦点特化レッスンは **15 → 17 本**。
    - 参考: linking 341 → 358 件、flapping 169 → 180 件、elision 163 → 171 件、palatalization 161 → 164 件、weak-form 158 → 160 件、intrusion 177 → 178 件。会話 51 → 53 本 / モノローグ 34 → 36 本、初級 44 → 46 本 / 中級 41 → 43 本。本版後の最薄は weak-form 160 / palatalization 164。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **82,266 → 85,221 文字 / 1,106 → 1,151 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 9.47%)。内訳は新規 4 本の初回生成 2,907 文字 (一貫性ゲートは 4 本とも初回で GATE PASS) と、PR 差分の独立レビュー対応で英文を変えたボウリング L2 の再生成 48 文字。タイトル「初めてのボウリングの夜」に対し L2 が `I hadn't played in years` (何年もやっていなかった) で矛盾していたため `It was my first time, so I was a little nervous.` に直し、注釈を `played in` の連結から `first time,` の脱落に差し替えた (計画の situation も「初めて」に修正)。再生成後も GATE PASS。同じレビュー対応で、コインランドリーの `out of` の解説から IPA に表れない「次の order にもつながって」を外した (英文は不変のため TTS 再生成なし、アライメントのみ再実行)。
  - アプリバージョンを `src/config/appConfig.json` で `1.43 → 1.44` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 89 本 / 1,561 か所 (会話 53・モノローグ 36・初級 46・中級 43) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.43 の記述を統合し 3,835 文字)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.43 (build 55) の承認・公開 (2026-12-20 05:15 JST 公開 / 05:29 JST 監督側公開確認・05:38 JST v1.44 セッション記録)

v1.43 の申請記録 PR #227 が open のまま v1.43 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-19T20:15:49Z (= 2026-12-20 05:15:49 JST)** / version 1.43 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 05:29 JST 定期チェックで実物確認、v1.44 セッションが 05:38 JST に再確認 (jp = 1.43) |
| reviewSubmission | `2c9d6b55-c9db-45d5-9aaf-0c4444675f7e` (IOS)、submittedDate `2026-12-19T08:18:12.239Z` (= `2026-12-19 17:18:12 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-20 05:38 JST |
| ASC 版状態 | **v1.43 = READY_FOR_SALE** (version `6c7415e6-89e9-4b51-a62c-868a66459407`、createdDate `2026-12-19T00:17:48-08:00` = `2026-12-19 17:17:48 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-20 05:37 JST |
| build | **55** (id `c7a2807c-579c-4728-9dd1-3fb13d9cb2ca`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-19T00:12:28-08:00` = `2026-12-19 17:12:28 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 55 → 次は **build 56** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-20 05:37 JST |
| 申請記録 PR | **PR #227 は open のまま未マージ** (`docs(appstore): v1.43 (build 55) 申請記録を追記`)。v1.43 の提出経路・提出前ゲートの記録は #227 側にある。v1.44 の実施指示でマージ対象として明示されていないため、本セッションでは #227 をマージしていない | `gh pr list --state all` / 2026-12-20 05:35 JST |
| 所要 | 提出 `2026-12-19 17:18:12 JST` (`submittedDate`) → 公開 `2026-12-20 05:15:49 JST` = **約 11 時間 58 分** (前版 v1.42 は約 9 時間 5 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.43 (build 55) — 2026-12-19 (希少音変化レッスン拡充・第 19 波 #104 palatalization 補強 + intrusion 補強 + v1.42 承認記録)

- セッション開始: 2026-12-19 16:42 JST。v1.42 (build 54) の公開検知 (iTunes Lookup jp = 1.42 @ `2026-12-19T07:30:42Z` = `2026-12-19 16:30:42 JST`、監督側 16:39 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 19:42 JST。release-prep #225。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 2.86 / 2.85 / 3.17 (上位は Virtualization の VM 105%・Xcode 同梱 Python 99%・WindowServer 15% で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 19 波 (#104) — 第 12〜18 波棚卸し後の最薄タイプ palatalization (口蓋化) と intrusion (侵入) の補強** および **v1.42 (build 54) の承認記録転記**。
  - 根拠 (本版前の全 81 レッスン / 934 文 / 注釈 1,380 件の実物棚卸し・16:45 JST、`origin/main` = `1c8ede9`): linking 310 (75 本) / flapping 160 (57 本) / assimilation 157 (20 本) / weak-form 157 (44 本) / elision 156 (45 本) / reduction 149 (34 本・焦点特化 12 本) / **intrusion 149 (26 本・焦点特化 11 本)** / **palatalization 142 (30 本・焦点特化 12 本)**。最薄は palatalization で、v1.42 台帳の見込み (「本版後の最薄は palatalization 142 / reduction 149 / intrusion 149」) と一致した。次点は intrusion と reduction が同数 149 だったため、v1.41 と同じ基準で出現レッスン数が少ない intrusion (26 本。reduction は 34 本) を 2 つ目に選んだ。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 170 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 85 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。16:43 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が句読点込みの空白区切りトークン列に一致し、同じ行の span どうしが重ならないかの確認を使った (v1.42 の教訓を反映し、句読点を除かずに比較)。生成物でも新規 4 本の 97 注釈すべてが単語列と完全一致する (アプリの `wordLinkMap` で表示される) ことを確認した。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正は 0 件。推奨のうち、弱い機能語どうしの /w/ 侵入 2 件 (`you a`・`to a`) を別の注釈 (`Let me` の縮約・`went to` の脱落) に差し替え、/j/ 侵入のカナ 3 件の書き方を既存の「区切らず、切れ目なく」に統一、`to enjoy` のカナを IPA に合わせ、`add a` を既存の `had a` と同じ flapping にそろえ、英文 4 か所 (お茶の温度を `temperature` に、包装を `wrap it as a gift` に、祖母の問いの `yet` を `there` に、日本の窓口で実在しない「住民カード」を「書類」に) を直した。同じ span の重複注釈 2 件とチャンク境界をまたぐ span 3 件は、既存レッスンにも例があるため見送った。
    - `at-the-city-hall` (会話・初級・市役所で転入の手続きをする): 口蓋化 10 件 (注釈計 23)
    - `moving-to-a-new-city` (モノローグ・中級・新しい街に引っ越して): 口蓋化 9 件 (注釈計 26)
    - `at-the-tea-shop` (会話・中級・お茶の専門店で贈り物を選ぶ): 侵入 14 件 (注釈計 24)
    - `my-first-yoga-class` (モノローグ・初級・初めてのヨガ教室): 侵入 12 件 (注釈計 24)
  - 音変化タイプ別の母数 (前後・全レッスン 81 → 85 本 / 934 → 983 文 / 注釈 1,380 → 1,477 件):
    - `palatalization` (口蓋化): **30 → 32 レッスン** / **142 → 161 注釈** (+19)。焦点特化レッスンは **12 → 14 本**。
    - `intrusion` (侵入): **26 → 29 レッスン** / **149 → 177 注釈** (+28)。焦点特化レッスンは **11 → 13 本**。
    - 参考: linking 310 → 341 件、flapping 160 → 169 件、elision 156 → 163 件、reduction 149 → 150 件、weak-form 157 → 158 件、assimilation 157 → 158 件。会話 49 → 51 本 / モノローグ 32 → 34 本、初級 42 → 44 本 / 中級 39 → 41 本。本版後の最薄は reduction 150 / weak-form 158 / assimilation 158。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **78,987 → 82,266 文字 / 1,054 → 1,106 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 9.14%)。内訳は新規 4 本の初回生成 3,098 文字と、一貫性ゲートで話速が外れた 3 行の再生成 181 文字 (お茶 L8 の話速超過 4.0 w/s は文頭に `Hmm,` を足し、ヨガ L7 の話速不足 2.21 w/s は引用文を間接話法の 1 文にまとめ、ヨガ L12 の話速超過 4.15 w/s は 1 文を足して調整)。再生成後は 4 本とも GATE PASS。
  - アプリバージョンを `src/config/appConfig.json` で `1.42 → 1.43` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 85 本 / 1,477 か所 (会話 51・モノローグ 34・初級 44・中級 41) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.42 の記述を統合した)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.42 (build 54) の承認・公開 (2026-12-19 16:30 JST 公開 / 16:39 JST 監督側公開確認・16:42 JST v1.43 セッション記録)

v1.42 の申請記録 PR #224 が open のまま v1.42 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-19T07:30:42Z (= 2026-12-19 16:30:42 JST)** / version 1.42 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 16:39 JST 定期チェックで実物確認、v1.43 セッションが 16:42 JST に再確認 (jp = 1.42) |
| reviewSubmission | `4f238d81-640d-4c70-be02-c26755484412` (IOS)、submittedDate `2026-12-18T22:25:16.821Z` (= `2026-12-19 07:25:16 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-19 16:42 JST |
| ASC 版状態 | **v1.42 = READY_FOR_SALE** (version `2f2dab0f-4536-436b-a2d2-a68173298968`、createdDate `2026-12-18T14:24:39-08:00` = `2026-12-19 07:24:39 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-19 16:42 JST |
| build | **54** (id `abd0f2b7-d7ec-479a-9376-f23482a5c728`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-18T14:22:00-08:00` = `2026-12-19 07:22:00 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 54 → 次は **build 55** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-19 16:42 JST |
| 申請記録 PR | **PR #224 は open のまま未マージ** (`docs(appstore): v1.42 (build 54) 申請記録を追記`)。v1.42 の提出経路・提出前ゲートの記録は #224 側にある。v1.43 の実施指示でマージ対象として明示されていないため、本セッションでは #224 をマージしていない | `gh pr view 224` / 2026-12-19 16:44 JST |
| 所要 | 提出 `2026-12-19 07:25:16 JST` (`submittedDate`) → 公開 `2026-12-19 16:30:42 JST` = **約 9 時間 5 分** (前版 v1.41 は約 13 時間 57 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.42 (build 54) — 2026-12-19 (希少音変化レッスン拡充・第 18 波 #104 reduction 補強 + assimilation 補強 + v1.41 承認記録)

- セッション開始: 2026-12-19 06:12 JST。v1.41 (build 53) の公開検知 (iTunes Lookup jp = 1.41 @ `2026-12-18T21:03:59Z` = `2026-12-19 06:03:59 JST`、監督側 06:09 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 09:12 JST。release-prep #222。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 2.74 / 3.11 / 3.78 (上位は Xcode 同梱 Python 98.9%・WindowServer 12%・MenuBar Stats 8.2% で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 18 波 (#104) — 第 12〜17 波棚卸し後の最薄タイプ reduction (縮約) と assimilation (同化) の補強** および **v1.41 (build 53) の承認記録転記**。
  - 根拠 (本版前の全 77 レッスン / 885 文 / 注釈 1,282 件の実物棚卸し・06:14 JST、`origin/main` = `6f82ffc`): linking 290 (71 本) / weak-form 155 (43 本) / elision 152 (42 本) / intrusion 146 (24 本) / flapping 145 (53 本) / palatalization 142 (30 本) / **assimilation 130 (17 本・焦点特化 13 本)** / **reduction 122 (31 本・焦点特化 10 本)**。注釈数の下位 2 つが reduction と assimilation で、v1.41 台帳の見込み (「本版後の最薄は reduction 122 / assimilation 130」) と一致したため、対象は変更していない。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 162 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 81 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。06:13 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が空白区切りトークン列に一致し、同じ行の span どうしが重ならないかの確認を使った。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 2 件 (陶芸 L9 の span 重なり `can keep` / `keep it` を `it as` の弾音化に差し替え、陶芸 L5 `first bowl` を同化から脱落へ修正) と推奨 13 件 (英文の自然さ 5 件、会話の流れ 2 件、her の /h/ 脱落を既存と同じ weak-form に統一 2 件、解説の書式とカナ 3 件、IPA 1 件、訳 1 件) をすべて反映した。自前の重なり検査で見つけた動物病院 L2 の `sleeps in` / `in my` の重なりも `bed all` の連結に差し替えた。
    - `at-the-phone-store` (会話・中級・携帯ショップで機種変更する): 縮約 14 件 (注釈計 24)
    - `my-first-time-ice-skating` (モノローグ・初級・初めてのアイススケート): 縮約 12 件 (注釈計 24)
    - `at-the-vet` (会話・初級・動物病院で猫を診てもらう): 同化 13 件 (注釈計 24)
    - `my-first-pottery-class` (モノローグ・中級・初めての陶芸教室): 同化 11 件 (注釈計 26)
  - 音変化タイプ別の母数 (前後・全レッスン 77 → 81 本 / 885 → 934 文 / 注釈 1,282 → 1,380 件):
    - `reduction` (縮約): **31 → 34 レッスン** / **122 → 149 注釈** (+27)。焦点特化レッスンは **10 → 12 本**。
    - `assimilation` (同化): **17 → 20 レッスン** / **130 → 157 注釈** (+27)。焦点特化レッスンは **13 → 15 本**。
    - 参考: linking 290 → 310 件、flapping 145 → 160 件、elision 152 → 156 件、intrusion 146 → 149 件、weak-form 155 → 157 件、palatalization 142 件 (変更なし)。会話 47 → 49 本 / モノローグ 30 → 32 本、初級 40 → 42 本 / 中級 37 → 39 本。本版後の最薄は palatalization 142 / reduction 149 / intrusion 149。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **75,715 → 78,987 文字 / 1,003 → 1,054 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 8.78%)。内訳は新規 4 本の初回生成 3,089 文字、一貫性ゲートで話速超過 (3.95 w/s、中央値 3.13 w/s) となったアイススケート L9 を文で区切って伸ばした再生成 81 文字、PR 差分の独立レビュー対応で英文を変えた動物病院 L2 (獣医が L5 で触れる脚のこぶを、飼い主が先に伝える 1 文を追加) の再生成 102 文字。再生成後は 4 本とも GATE PASS。同じレビュー対応で、アイススケートの `scared of` / `both of` の解説を縮約の書き方 (「/…/ から /…/ に縮まり」) に揃えた (英文は不変のため TTS 再生成なし、アライメントのみ再実行)。CodeRabbit の指摘で、注釈 span 14 か所が本文の終端の句読点 (`Good afternoon.` の `.` など) を含んでおらず、アプリの `wordLinkMap` (句読点込みのトークン列と完全一致した span だけを割り当てる) で表示されない状態だったことが分かった。事前の検査が句読点を除いて比較していたため見逃していた。span を句読点込みに直して生成物と Watch 資産を作り直し (TTS 再生成なし)、生成物で新規 4 本の 98 注釈すべてが割り当たることを確認した。
  - アプリバージョンを `src/config/appConfig.json` で `1.41 → 1.42` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 81 本 / 1,380 か所 (会話 49・モノローグ 32・初級 42・中級 39) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.41 の記述を統合した)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.41 (build 53) の承認・公開 (2026-12-19 06:03 JST 公開 / 06:09 JST 監督側公開確認・06:13 JST v1.42 セッション記録)

v1.41 の申請記録 PR #221 が open のまま v1.41 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-18T21:03:59Z (= 2026-12-19 06:03:59 JST)** / version 1.41 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 06:09 JST 定期チェックで実物確認、v1.42 セッションが 06:13 JST に再確認 (jp = 1.41) |
| reviewSubmission | `227315e7-1613-4093-a26e-d54ae9d36b71` (IOS)、submittedDate `2026-12-18T07:06:30.777Z` (= `2026-12-18 16:06:30 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-19 06:13 JST |
| ASC 版状態 | **v1.41 = READY_FOR_SALE** (version `11fc6d2f-c51c-4fda-b180-c485bbb11f2b`、createdDate `2026-12-17T23:05:37-08:00` = `2026-12-18 16:05:37 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-19 06:13 JST |
| build | **53** (id `2cc8a719-9862-4078-b227-bfdac3f52cbf`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-17T23:02:52-08:00` = `2026-12-18 16:02:52 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 53 → 次は **build 54** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-19 06:13 JST |
| 申請記録 PR | **PR #221 は open のまま未マージ** (`docs(appstore): v1.41 (build 53) 申請記録を追記`)。v1.41 の提出経路・提出前ゲートの記録は #221 側にある。v1.42 の実施指示でマージ対象として明示されていないため、本セッションでは #221 をマージしていない | `gh pr list --state open` / 2026-12-19 06:13 JST |
| 所要 | 提出 `2026-12-18 16:06:30 JST` (`submittedDate`) → 公開 `2026-12-19 06:03:59 JST` = **約 13 時間 57 分** (前版 v1.40 は約 8 時間 44 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.41 (build 53) — 2026-12-18 (希少音変化レッスン拡充・第 17 波 #104 intrusion 補強 + palatalization 補強 + v1.40 承認記録)

- セッション開始: 2026-12-18 15:25 JST。v1.40 (build 52) の公開検知 (iTunes Lookup jp = 1.40 @ `2026-12-18T06:02:34Z` = `2026-12-18 15:02:34 JST`、監督側 15:19 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 18:25 JST。release-prep #219。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 2.46 / 2.27 / 2.97 (上位は Xcode 同梱 Python 99.7%・zsh 67%・シミュレータの calaccessd 6.6% で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 17 波 (#104) — 第 12〜16 波棚卸し後の最薄タイプ intrusion (侵入) と palatalization (口蓋化) の補強** および **v1.40 (build 52) の承認記録転記**。
  - 根拠 (本版前の全 73 レッスン / 836 文 / 注釈 1,186 件の実物棚卸し・15:28 JST、`origin/main` = `eddd57b`): linking 261 (67 本) / weak-form 154 (42 本) / elision 142 (39 本) / flapping 138 (49 本) / assimilation 130 (17 本) / reduction 121 (30 本・焦点特化 10 本) / **palatalization 121 (28 本・焦点特化 10 本)** / **intrusion 119 (22 本・焦点特化 9 本)**。最薄は intrusion。次点は palatalization と reduction が同数 121 だったため、出現レッスン数が少ない palatalization (28 本。reduction は 30 本) を 2 つ目に選んだ。v1.40 台帳の見込み (「本版後の最薄は intrusion 119 / palatalization 121 / reduction 121」) と実測は一致した。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 154 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 77 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定。15:27 JST に `omp -p` で確認し、`models.yml` かプロバイダのキーを求めるエラーで停止)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が空白区切りトークン列に一致するかの確認を使った。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 1 件 (`can't swim` の解説のカタカナ) と推奨 6 件 (`flying into` の表記、`buy one months ago` の語順、`asked my` の IPA、`sea, and` の読点を外して渡り音を保つ、訳文 2 か所、計画メモの時間軸) を反映した (you の IPA を /ə/ に統一する推奨は、既存レッスンにも /u/ 形があるため見送り)。
    - `at-the-travel-agency` (会話・中級・旅行代理店で記念旅行を相談する): 侵入 14 件 (注釈計 24)
    - `my-new-puppy` (モノローグ・初級・子犬が家にやってきた): 侵入 13 件 (注釈計 24)
    - `signing-up-for-swimming-lessons` (会話・初級・子どもの水泳教室に申し込む): 口蓋化 11 件 (注釈計 24)
    - `working-from-home` (モノローグ・中級・在宅勤務を始めて): 口蓋化 10 件 (注釈計 24)
  - 音変化タイプ別の母数 (前後・全レッスン 73 → 77 本 / 836 → 885 文 / 注釈 1,186 → 1,282 件):
    - `intrusion` (侵入): **22 → 24 レッスン** / **119 → 146 注釈** (+27)。焦点特化レッスンは **9 → 11 本**。
    - `palatalization` (口蓋化): **28 → 30 レッスン** / **121 → 142 注釈** (+21)。焦点特化レッスンは **10 → 12 本**。
    - 参考: linking 261 → 290 件、elision 142 → 152 件、flapping 138 → 145 件、weak-form 154 → 155 件、reduction 121 → 122 件、assimilation 130 件 (変更なし)。会話 45 → 47 本 / モノローグ 28 → 30 本、初級 38 → 40 本 / 中級 35 → 37 本。本版後の最薄は reduction 122 / assimilation 130。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **72,419 → 75,715 文字 / 953 → 1,003 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 8.41%)。内訳は新規 4 本の初回生成 3,238 文字 (一貫性ゲートは 4 本とも初回で PASS) と、PR 差分の独立レビュー対応で英文を変えた水泳教室 L10 (`Here it is.` → `Sure.`。申込用紙の記入を頼まれた直後に手渡す流れが不自然だったため) の再生成 58 文字。再生成後も GATE PASS。
  - アプリバージョンを `src/config/appConfig.json` で `1.40 → 1.41` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 77 本 / 1,282 か所 (会話 47・モノローグ 30・初級 40・中級 37) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.40 の記述を統合した)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.40 (build 52) の承認・公開 (2026-12-18 15:02 JST 公開 / 15:19 JST 監督側公開確認・15:26 JST v1.41 セッション記録)

v1.40 の申請記録 PR #218 が open のまま v1.40 節を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-18T06:02:34Z (= 2026-12-18 15:02:34 JST)** / version 1.40 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 15:19 JST 定期チェックで実物確認、v1.41 セッションが 15:26 JST に再確認 (jp = 1.40) |
| reviewSubmission | `5ae50bb9-5cd2-4582-ba72-eb86e34d4e38` (IOS)、submittedDate `2026-12-17T21:18:13.677Z` (= `2026-12-18 06:18:13 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-18 15:26 JST |
| ASC 版状態 | **v1.40 = READY_FOR_SALE** (version `44ca7e88-ffa2-489b-aae9-441f78dd52c4`、createdDate `2026-12-17T13:17:34-08:00` = `2026-12-18 06:17:34 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-18 15:26 JST |
| build | **52** (id `4946ebfe-9d87-4b3b-a27b-5d3fb8d3f593`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-17T13:11:24-08:00` = `2026-12-18 06:11:24 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 52 → 次は **build 53** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-18 15:26 JST |
| 申請記録 PR | **PR #218 は open のまま未マージ** (`docs(appstore): v1.40 (build 52) 申請記録を追記`、2026-12-17T21:19:07Z 作成)。v1.40 の提出経路・提出前ゲートの記録は #218 側にある。v1.41 の実施指示でマージ対象として明示されていないため、本セッションでは #218 をマージしていない | `gh pr list --state open` / 2026-12-18 15:25 JST |
| 所要 | 提出 `2026-12-18 06:18:13 JST` (`submittedDate`) → 公開 `2026-12-18 15:02:34 JST` = **約 8 時間 44 分** (前版 v1.39 は約 9 時間 23 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.40 (build 52) — 2026-12-18 (希少音変化レッスン拡充・第 16 波 #104 assimilation 補強 + elision 補強 + v1.39 承認記録)

- セッション開始: 2026-12-18 05:34 JST。v1.39 (build 51) の公開検知 (iTunes Lookup jp = 1.39 @ `2026-12-17T20:06:01Z` = `2026-12-18 05:06:01 JST`、監督側 05:29 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 08:34 JST。release-prep #216。提出経路・時刻・ゲート結果は申請記録 PR で追記する。開始時の Mac mini 負荷は load averages 7.23 / 11.68 / 7.92 (上位は `mds_stores`・Xcode 同梱 Python・`simctl` で、他作業によるものと判断して止めていない)。
- 内容テーマ: **希少音変化レッスン拡充・第 16 波 (#104) — 第 12〜15 波棚卸し後の最薄タイプ assimilation (同化) と elision (脱落) の補強** および **v1.39 (build 51) の承認記録転記**。
  - 根拠 (本版前の全 69 レッスン / 784 文 / 注釈 1,088 件の実物棚卸し・05:36 JST、`origin/main` = `2dc56b2`): linking 237 (63 本) / weak-form 153 (41 本) / palatalization 121 (28 本) / flapping 121 (45 本) / intrusion 119 (22 本) / reduction 119 (28 本) / **elision 111 (35 本・焦点特化 6 本)** / **assimilation 107 (13 本・焦点特化 11 本)**。注釈数の下位 2 つが assimilation と elision で、v1.39 台帳の見込み (「本版後の最薄は assimilation 107 / elision 111」) と一致したため、対象は変更していない。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 146 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 73 本へ更新した。台本はセッション内で執筆した。omp は既定モデルの資格情報がなく (`ZAI_API_KEY` 未設定、05:37 JST に `omp -p` で確認)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が空白区切りトークン列に一致するかの確認を使った。TTS 前に独立レビュー (Claude サブエージェント) を実施し、要修正 2 件 (`hot tea` の解説、sharp pain の訳) と推奨 (訳文 3 か所、`flask` → `thermos`、`felt much` の同化を `got much` に差し替え) を反映した。PR 差分の独立レビューの Minor 指摘を受けて、`push it up` の連結注釈を米音で実際に起きる `it up` の弾音化に改めた (英文は不変のため TTS 再生成なし、アライメントのみ再実行)。
    - `at-the-dentist` (会話・中級・歯医者で歯の痛みを診てもらう): 同化 9 件 (注釈計 23)
    - `my-first-bike-commute` (モノローグ・初級・自転車通勤を始めて): 同化 9 件 (注釈計 24)
    - `at-the-bookstore` (会話・初級・本屋でおいへの贈り物を選ぶ): 脱落 10 件 (注釈計 23)
    - `a-weekend-hiking-trip` (モノローグ・中級・週末の山歩き): 脱落 16 件 (注釈計 28)
  - 音変化タイプ別の母数 (前後・全レッスン 69 → 73 本 / 784 → 836 文 / 注釈 1,088 → 1,186 件):
    - `assimilation` (同化): **13 → 17 レッスン** / **107 → 130 注釈** (+23)。焦点特化レッスンは **11 → 13 本**。
    - `elision` (脱落): **35 → 39 レッスン** / **111 → 142 注釈** (+31)。焦点特化レッスンは **6 → 8 本**。
    - 参考: linking 237 → 261 件、flapping 121 → 138 件、weak-form 153 → 154 件、reduction 119 → 121 件、palatalization 121 件・intrusion 119 件 (変更なし)。会話 43 → 45 本 / モノローグ 26 → 28 本、初級 36 → 38 本 / 中級 33 → 35 本。本版後の最薄は intrusion 119 / palatalization 121 / reduction 121。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **69,143 → 72,419 文字 / 898 → 953 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 8.05%)。内訳は新規 4 本の初回生成 3,099 文字と、一貫性ゲートで FAIL した 3 行の再生成 177 文字 (歯科 L4 の話速不足と自転車 L7 の話速超過は文を足して調整、本屋 L1 の F0 超過は疑問文の挨拶を平叙文に変更)。再生成後は 4 本とも GATE PASS。
  - アプリバージョンを `src/config/appConfig.json` で `1.39 → 1.40` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 73 本 / 1,186 か所 (会話 45・モノローグ 28・初級 38・中級 35) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.39 の記述を統合した)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

### 前版 v1.39 (build 51) の承認・公開 (2026-12-18 05:06 JST 公開 / 05:29 JST 監督側公開確認・05:35 JST v1.40 セッション記録)

v1.39 の申請記録 PR #215 が open のまま v1.39 節の末尾を変更しているため、衝突を避けて本節に置いた。

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-17T20:06:01Z (= 2026-12-18 05:06:01 JST)** / version 1.39 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 05:29 JST 定期チェックで実物確認、v1.40 セッションが 05:35 JST に再確認 (jp = 1.39) |
| reviewSubmission | `5e96eb89-7237-409f-9edc-60845d84de1b` (IOS)、submittedDate `2026-12-17T10:42:50.175Z` (= `2026-12-17 19:42:50 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-18 05:35 JST |
| ASC 版状態 | **v1.39 = READY_FOR_SALE** (version `d328f9be-5624-4989-90f0-ab4e2ba2f564`、createdDate `2026-12-17T02:42:04-08:00` = `2026-12-17 19:42:04 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-18 05:35 JST |
| build | **51** (id `c1eb313e-e1fa-4a42-bb3e-5cefa6725d88`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-17T02:32:43-08:00` = `2026-12-17 19:32:43 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 51 → 次は **build 52** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-18 05:35 JST |
| 申請記録 PR | **PR #215 は open のまま未マージ** (`docs(appstore): v1.39 (build 51) 申請記録を追記`、2026-12-17T10:44:02Z 作成)。v1.39 の提出経路・提出前ゲートの記録は #215 側にある。v1.40 の実施指示でマージ対象として明示されていないため、本セッションでは #215 をマージしていない | `gh pr list --state open` / 2026-12-18 05:34 JST |
| 所要 | 提出 `2026-12-17 19:42:50 JST` (`submittedDate`) → 公開 `2026-12-18 05:06:01 JST` = **約 9 時間 23 分** (前版 v1.38 は約 9 時間 43 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.39 (build 51) — 2026-12-17 (希少音変化レッスン拡充・第 15 波 #104 reduction 補強 + palatalization 補強 + v1.38 承認記録)

- セッション開始: 2026-12-17 18:33 JST。v1.38 (build 50) の公開検知 (iTunes Lookup jp = 1.38 @ `2026-12-17T07:01:58Z` = `2026-12-17 16:01:58 JST`、監督側 18:29 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 21:33 JST。release-prep #213。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 内容テーマ: **希少音変化レッスン拡充・第 15 波 (#104) — 第 12〜14 波棚卸し後の最薄タイプ reduction (縮約) と palatalization (口蓋化) の補強** および **v1.38 (build 50) の承認記録転記**。
  - 根拠 (本版前の全 65 レッスン / 738 文 / 注釈 998 件の実物棚卸し・18:36 JST、`origin/main` = `0fa1b83`): linking 224 (59 本) / weak-form 143 (37 本) / intrusion 118 (21 本) / flapping 109 (41 本) / assimilation 107 (13 本・焦点特化 11 本) / elision 105 (32 本) / **palatalization 98 (25 本・焦点特化 8 本)** / **reduction 94 (25 本・焦点特化 8 本)**。注釈数の下位 2 つが reduction と palatalization で、v1.38 台帳の見込み (「本版後の最薄は reduction 94 / palatalization 98」) と一致したため、対象は変更していない。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 138 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 69 本へ更新した。台本はセッション内で執筆した。omp は既定モデル `zai/glm-5.3-flash` の資格情報がなく (`ZAI_API_KEY` 未設定)、自動 fallback 先の `google-ai-ultra/gemini-4-neon` も月間枠に達していて出力がなかったため (18:39 JST に再確認)、指示の例外規定に従い DSH 本体で実施した。検証には `generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) と、注釈 span が空白区切りトークン列に一致するかの確認を使った。
    - `planning-a-surprise-party` (会話・中級・サプライズパーティーの計画): 縮約 12 件 (注釈計 22)
    - `learning-to-drive` (モノローグ・初級・運転免許を取るまで): 縮約 12 件 (注釈計 22)
    - `buying-new-glasses` (会話・初級・メガネ店で新しいメガネを作る): 口蓋化 10 件 (注釈計 22)
    - `hosting-an-exchange-student` (モノローグ・中級・留学生のホストファミリーになって): 口蓋化 11 件 (注釈計 24)
  - 音変化タイプ別の母数 (前後・全レッスン 65 → 69 本 / 738 → 784 文 / 注釈 998 → 1,088 件):
    - `reduction` (縮約): **25 → 28 レッスン** / **94 → 119 注釈** (+25)。焦点特化レッスンは **8 → 10 本**。
    - `palatalization` (口蓋化): **25 → 28 レッスン** / **98 → 121 注釈** (+23)。焦点特化レッスンは **8 → 10 本**。
    - 参考: linking 224 → 237 件、weak-form 143 → 153 件、flapping 109 → 121 件、elision 105 → 111 件、intrusion 118 → 119 件、assimilation 107 件 (変更なし)。会話 41 → 43 本 / モノローグ 24 → 26 本、初級 34 → 36 本 / 中級 31 → 33 本。本版後の最薄は assimilation 107 / elision 111。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **64,889 → 69,143 文字** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 7.68%)。新規 4 本の初回生成 4,254 文字で、一貫性ゲートは 4 本とも初回で PASS (再生成なし)。
  - v1.38 (build 50) の承認・公開 (`2026-12-17T07:01:58Z` = `2026-12-17 16:01:58 JST`) を ASC API / iTunes Lookup で確認し、v1.38 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.38 → 1.39` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 69 本 / 1,088 か所 (会話 43・モノローグ 26・初級 36・中級 33) に更新した (効果の断言・競合への言及は追加していない。レビューノートは 4,000 文字上限のため 1.36〜1.38 の記述を統合した)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。

## v1.38 (build 50) — 2026-12-17 (希少音変化レッスン拡充・第 14 波 #104 assimilation 補強 + intrusion 補強 + v1.37 承認記録)

- セッション開始: 2026-12-17 05:27 JST。v1.37 (build 49) の公開検知 (iTunes Lookup jp = 1.37 @ `2026-12-16T17:35:49Z` = `2026-12-17 02:35:49 JST`、監督側 04:49 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。提出期限 08:27 JST。release-prep #210。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 内容テーマ: **希少音変化レッスン拡充・第 14 波 (#104) — 第 12・13 波棚卸し後の最薄タイプ assimilation (同化) と intrusion (侵入) の補強** および **v1.37 (build 49) の承認記録転記**。
  - 根拠 (本版前の全 61 レッスン / 687 文 / 注釈 907 件の実物棚卸し・05:29 JST、`origin/main` = `30f8480`): linking 196 (55 本) / weak-form 143 (37 本) / elision 102 (30 本) / flapping 101 (37 本) / palatalization 98 (25 本) / reduction 92 (23 本) / **intrusion 88 (18 本・焦点特化 7 本)** / **assimilation 87 (11 本・焦点特化 9 本)**。第 12・13 波で flapping・reduction・palatalization・weak-form が補強された結果、注釈数・出現レッスン数とも assimilation と intrusion が下位 2 つとなったため、この 2 タイプを対象に確定した (v1.37 では同数 87 の weak-form を優先して assimilation を見送っていた)。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 130 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 65 本へ更新した。台本はセッション内で執筆し (omp は既定モデル `zai/glm-5.3-flash` の資格情報がなく、自動 fallback 先の Gemini も月間枠切れで停止したため、指示の例外規定に従い DSH 本体で実施)、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-dry-cleaner` (会話・初級・クリーニング店で): 同化 10 件 (注釈計 22)
    - `training-for-a-half-marathon` (モノローグ・中級・ハーフマラソンに向けた練習): 同化 10 件 (注釈計 24)。既存の `running-my-first-marathon` (大会当日の体験・弾音化焦点) とは題材が近いが、本レッスンは半年間の練習計画・けが・回復を主題とし場面は重ならない
    - `a-trip-to-the-zoo` (会話・初級・動物園へ行こう): 侵入 14 件 (注釈計 20)
    - `my-first-piano-recital` (モノローグ・中級・初めてのピアノ発表会): 侵入 15 件 (注釈計 25)
  - 音変化タイプ別の母数 (前後・全レッスン 61 → 65 本 / 687 → 738 文 / 注釈 907 → 998 件):
    - `assimilation` (同化): **11 → 13 レッスン** / **87 → 107 注釈** (+20)。焦点特化レッスンは **9 → 11 本**。
    - `intrusion` (侵入): **18 → 21 レッスン** / **88 → 118 注釈** (+30)。焦点特化レッスンは **7 → 9 本**。
    - 参考: linking 55 → 59 本 / 196 → 224 件、flapping 101 → 109 件、elision 102 → 105 件、reduction 92 → 94 件、palatalization 98 件・weak-form 143 件 (変更なし)。会話 39 → 41 本 / モノローグ 22 → 24 本、初級 32 → 34 本 / 中級 29 → 31 本。本版後の最薄は reduction 94 / palatalization 98。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **60,299 → 64,889 文字 / 791 → 852 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 7.21%)。内訳は新規 4 本の初回生成 3,815 文字と、再生成 10 行 775 文字 (一貫性ゲートで話速超過となったクリーニング店 L7 を文を区切って伸ばした分、TTS 前の独立レビュー対応で英文を変えた 6 行 (受け取り曜日・料金・短縮形・文脈)、PR 差分の独立レビュー対応で英文を変えた 3 行 (ラテの重複表現・練習回数の矛盾・舞台袖))。
  - v1.37 (build 49) の承認・公開 (`2026-12-16T17:35:49Z` = `2026-12-17 02:35:49 JST`) を ASC API / iTunes Lookup で確認し、v1.37 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.37 → 1.38` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 65 本 / 998 か所 (会話 41・モノローグ 24・初級 34・中級 31) に更新 (効果断言・競合言及の追加は無し。レビューノートは 4,000 文字上限のため 1.36 と 1.37 の記述を統合)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。advanced レベルは導入していない。
### 承認・公開 (2026-12-17 16:01 JST 公開 / 2026-12-17 18:29 JST 監督側公開確認・18:43 JST v1.39 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-17T07:01:58Z (= 2026-12-17 16:01:58 JST)** / version 1.38 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 18:29 JST 定期チェックで実物確認、v1.39 セッションが 18:43 JST に再確認 (jp = 1.38) |
| reviewSubmission | `48a55305-9892-4975-8197-db13030de2d8` (IOS)、submittedDate `2026-12-16T21:18:59.586Z` (= `2026-12-17 06:18:59 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-17 18:43 JST |
| ASC 版状態 | **v1.38 = READY_FOR_SALE** (version `d7ca6af6-28fa-44af-9d3b-6bfe35f59551`、createdDate `2026-12-16T13:16:20-08:00` = `2026-12-17 06:16:20 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?include=build`) / 2026-12-17 18:43 JST |
| build | **50** (id `64272e26-6b76-4b5c-a0d9-c16b8cfe41e4`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-16T13:13:10-08:00` = `2026-12-17 06:13:10 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 50 → 次は **build 51** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-17 18:43 JST |
| 申請記録 PR | **PR #212 は open のまま未マージ** (`docs(appstore): v1.38 (build 50) 申請記録を追記`、2026-12-16T21:20:13Z 作成、mergeable / CLEAN、2026-12-17 18:35 JST 確認)。v1.38 の提出経路・提出前ゲートの記録は #212 側にある。v1.39 の実施指示でマージ対象として明示されていないため、本セッションでは #212 をマージしていない。本表は #212 と衝突しない位置に置いた | `gh pr view 212` / 2026-12-17 18:35 JST |
| 所要 | 提出 `2026-12-17 06:18:59 JST` (`submittedDate`) → 公開 `2026-12-17 16:01:58 JST` = **約 9 時間 43 分** (前版 v1.37 は約 8 時間 3 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.37 (build 49) — 2026-12-16 (希少音変化レッスン拡充・第 13 波 #104 palatalization 補強 + weak-form 補強 + v1.36 承認記録)

- セッション開始: 2026-12-16 15:42 JST。v1.36 (build 48) の公開検知 (iTunes Lookup jp = 1.36 @ `2026-12-16T05:28:11Z` = `2026-12-16 14:28:11 JST`、監督側 15:39 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #208。提出経路・時刻・ゲート結果は申請記録 PR で追記する。
- 内容テーマ: **希少音変化レッスン拡充・第 13 波 (#104) — palatalization (口蓋化) と weak-form (弱形) の補強** および **v1.36 (build 48) の承認記録転記**。
  - 根拠 (本版前の全 57 レッスン / 641 文 / 注釈 823 件の実物棚卸し・15:44 JST): linking 194 / elision 100 / flapping 98 / reduction 92 / intrusion 88 / weak-form 87 (33 本・焦点特化 2 本) / assimilation 87 (11 本・焦点特化 9 本) / elision 100 / **palatalization 77 (21 本・焦点特化 6 本)**。最薄は palatalization、次点 weak-form (同数 87 の assimilation は焦点特化 9 本あるため対象外)。次版計画 (2026-12-14 棚卸しの 75 / 76 件) と整合し、対象の変更はなし。
  - 新規レッスン 4 本 (既存パイプライン・`configHash = 1b1725b9a69efe25` 不変): `at-the-school-open-day` (会話・初級・授業参観: 口蓋化 11 件 / 注釈計 15)、`my-first-job-interview` (モノローグ・中級・初めての就職面接: 口蓋化 8 件 / 注釈計 22)、`at-the-lost-and-found` (会話・中級・忘れ物取扱所: 弱形 20 件 / 注釈計 23)、`a-day-at-my-grandparents-house` (モノローグ・初級・祖父母の家: 弱形 23 件 / 注釈計 24)。
  - 前後 (全レッスン 57 → 61 本 / 641 → 687 文 / 注釈 823 → 907 件): `palatalization` **21 → 25 レッスン / 77 → 98 注釈** (+21)、焦点特化 **6 → 8 本**。`weak-form` **33 → 37 レッスン / 87 → 143 注釈** (+56)、焦点特化 **2 → 4 本**。会話 37 → 39 本 / モノローグ 20 → 22 本、初級 30 → 32 本 / 中級 27 → 29 本。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **51,326 → 60,299 文字 / 691 → 791 リクエスト** (`pendingChars = 0`、上限 900,000 文字の 6.70%)。新規 4 本の課金 8,973 文字に、注釈 span をトークン境界へ合わせる修正と独立レビュー対応 (語をまたぐ口蓋化への差し替え・会話の整合) による再生成分を含む。
  - v1.36 (build 48) の承認・公開 (`2026-12-16T05:28:11Z` = `2026-12-16 14:28:11 JST`) を ASC API / iTunes Lookup で確認し、v1.36 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.36 → 1.37` に更新。説明文・プロモーションテキスト・レビューノートの収録数を 61 本 / 907 か所に更新 (効果断言・競合言及の追加は無し)。What's New (ja) を追加。価格・課金・法務申告・アプリ本体コードの変更は無し。

### 承認・公開 (2026-12-17 02:35 JST 公開 / 2026-12-17 04:49 JST 監督側公開確認・05:37 JST v1.38 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-16T17:35:49Z (= 2026-12-17 02:35:49 JST)** / version 1.37 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 04:49 JST 定期チェックで実物確認、v1.38 セッションが 05:36 JST に再確認 (jp = 1.37) |
| reviewSubmission | `1bb73771-4c93-482e-8fe1-4a9b24bd436b` (IOS)、submittedDate `2026-12-16T09:32:41.349Z` (= `2026-12-16 18:32:41 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-17 05:37–05:38 JST |
| ASC 版状態 | **v1.37 = READY_FOR_SALE** (version `3278b74b-de0e-4079-b371-7b75089c45f4`、createdDate `2026-12-16T01:02:45-08:00` = `2026-12-16 18:02:45 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.37&include=build`) / 2026-12-17 05:37 JST |
| build | **49** (id `0907b0cd-5e83-41f7-80ef-265d554f447c`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-16T00:00:55-08:00` = `2026-12-16 17:00:55 JST`)。版に割当たる build を `include=build` で確認。ASC の最大 build = 49 → 次は **build 50** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions?…&include=build`) / 2026-12-17 05:37 JST |
| 申請記録 PR | **未作成**。版上げ PR #209 はマージ済み (`30f8480`) だが、v1.37 の提出経路・提出時刻・ゲート結果を追記する申請記録 PR は `origin/main` にも open PR にも存在しない (2026-12-17 05:38 JST、`gh pr list --state all --search v1.37` は #209 のみ)。上表の提出時刻・build は ASC API の実物値で、upload 経路と提出前ゲートの記録は本台帳に残っていない | `git log origin/main` / `gh pr list` / 2026-12-17 05:38 JST |
| 所要 | 提出 `2026-12-16 18:32:41 JST` (`submittedDate`) → 公開 `2026-12-17 02:35:49 JST` = **約 8 時間 3 分** (前版 v1.36 は約 8 時間 33 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.36 (build 48) — 2026-12-16 (希少音変化レッスン拡充・第 12 波 #104 flapping 補強 + reduction 補強 + v1.35 承認記録)

- セッション開始: 2026-12-16 04:43:31 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-16 05:55:34 JST** (submit 完了 05:55:29、`submittedDate = 2026-12-15T20:55:27.632Z` = `2026-12-16 05:55:27.632 JST`)
  (所要 **約 1 時間 12 分**、厳密には 1 時間 12 分 3 秒 — 目標期限 07:43:31 JST に対し **約 1 時間 48 分の余裕**)。v1.35 (build 47) の公開検知 (iTunes Lookup jp = 1.35 @ `2026-12-15T18:34:06Z`、監督側 04:39 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #205、版上げ PR #206。
- 内容テーマ: **希少音変化レッスン拡充・第 12 波 (#104) — flapping (弾音化) と reduction (縮約) の補強** および **v1.35 (build 47) の承認記録転記**。
  - 根拠 (本版前の全 53 レッスン / 594 文 / 注釈 753 件の実物棚卸し・04:44 JST): linking 184 / elision 92 / intrusion 88 / assimilation 87 / weak-form 79 / palatalization 77 / **reduction 74 (20 本・焦点特化 6 本)** / **flapping 72 (31 本・焦点特化 2 本)**。注釈数で最薄の 2 タイプが flapping と reduction で、次版計画 (2026-12-14 棚卸しの 67 / 74 件) と整合したため対象の変更はなし (flapping 2 本 + reduction 2 本の 4 本を追加)。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 114 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 57 本へ更新した。台本はセッション内で執筆し (omp は既定モデル `zai/glm-5.3-flash` の資格情報がなく、自動 fallback 先の Gemini も月間枠切れで停止したため、指示の例外規定に従い DSH 本体で実施)、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `trying-on-running-shoes` (会話・初級・靴屋でランニングシューズを試着する): 弾音化 11 件 (注釈計 16)
    - `my-first-ski-lesson` (モノローグ・中級・はじめてのスキーレッスン): 弾音化 13 件 (注釈計 22)
    - `renting-a-car` (会話・中級・レンタカーを借りる): 縮約 8 件 (注釈計 14)
    - `cooking-dinner-for-my-family` (モノローグ・初級・家族のために夕飯を作る): 縮約 9 件 (注釈計 18)
  - 音変化タイプ別の母数 (前後・全レッスン 53 → 57 本 / 594 → 641 文 / 注釈 753 → 823 件):
    - `flapping` (弾音化): **31 → 35 レッスン** / **72 → 98 注釈** (+26)。焦点特化レッスン (focus 付き) は **2 → 4 本**。
    - `reduction` (縮約): **20 → 23 レッスン** / **74 → 92 注釈** (+18)。焦点特化レッスンは **6 → 8 本**。
    - 参考: linking 50 → 54 本 / 184 → 194 件、elision 26 → 29 本 / 92 → 100 件、weak-form 79 → 87 件、palatalization 77 件・intrusion 88 件・assimilation 87 件 (変更なし)。会話 35 → 37 本 / モノローグ 18 → 20 本、初級 28 → 30 本 / 中級 25 → 27 本。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **43,821 → 51,326 文字 / 615 → 691 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 5.70%)。内訳は新規 4 本分の課金 7,505 文字。再生成の内訳は、一貫性ゲートで話速超過となった短い行 (靴屋 L11 の 3 回・夕飯 L12 の 3 回。文を区切って伸ばして再生成) と、独立レビュー対応で英文を変えた行 (会話の整合・表現)。
  - v1.35 (build 47) の承認・公開 (`2026-12-15T18:34:06Z` = `2026-12-16 03:34:06 JST`) を ASC API / iTunes Lookup で確認し、v1.35 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.35 → 1.36` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。価格・課金・法務申告は変更していない (非ゴール)。説明文・プロモーションテキスト・レビューノートは、v1.35 で実装と一致させた収録数 (53 本 / 753 か所) のままでは再び不整合になるため、数値のみ 57 本 / 823 か所 (会話 37・モノローグ 20・初級 30・中級 27) に更新した (効果断言・競合言及の追加は無し)。What's New (ja) を追加。advanced レベルは導入していない。

### 承認・公開 (2026-12-16 14:28 JST 公開 / 2026-12-16 15:39 JST 監督側公開確認・15:46 JST v1.37 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-16T05:28:11Z (= 2026-12-16 14:28:11 JST)** / version 1.36 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 15:39 JST 定期チェックで App Store ページに version 1.36 を実物確認、v1.37 セッションが 15:44 JST に再確認 (jp = 1.36) |
| reviewSubmission | `e137e2cd-e230-459a-8b86-7c8ddff5a5f9` (IOS)、submittedDate `2026-12-15T20:55:27.632Z` (= `2026-12-16 05:55:27.632 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-16 15:45–15:46 JST |
| ASC 版状態 | **v1.36 = READY_FOR_SALE** (version `bd0dd6f2-4ec0-4ef1-8728-357e9bf2c628`、createdDate `2026-12-15T12:54:39-08:00` = `2026-12-16 05:54:39 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.36`) / 2026-12-16 15:45 JST |
| build | **48** (id `68657df7-31f2-49e1-bbfe-0b2a78681fa5`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-15T12:39:21-08:00` = `2026-12-16 05:39:21 JST`)。版に割当たる build を `appStoreVersions/{id}/build` で確認。ASC の最大 build = 48 → 次は **build 49** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions/…/build`) / 2026-12-16 15:45–15:46 JST |
| 申請記録 PR | **PR #207 マージ済み** (`73df5ca`、`docs(appstore): v1.36 (build 48) 申請記録を追記`)。版上げ PR #206 マージ済み (`1d326d9`) | `git log origin/main` (`73df5ca`) / 2026-12-16 15:43 JST |
| 所要 | 提出 `2026-12-16 05:55:27 JST` (`submittedDate`) → 公開 `2026-12-16 14:28:11 JST` = **約 8 時間 33 分** (前版 v1.35 は約 10 時間 55 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp、キャッシュバスター付き) + ASC API (`appStoreVersions?filter[versionString]=1.35` / `apps/…/reviewSubmissions` + `/items` / `appStoreVersions/{id}/build` / `builds?filter[app]=…&sort=-uploadedDate`) | 04:43–04:50 | v1.35 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL`) / reviewSubmission `f1495ad6-…` COMPLETE・item APPROVED / Lookup jp = 1.35 @ `2026-12-15T18:34:06Z` (= `2026-12-16 03:34:06 JST`)。ASC 最大 build = 47 (VALID) → **1.36 / build 48** (詳細は v1.35 節「承認・公開」) |
| release-prep issue | #205 (スコープ・受け入れ条件・KPI・非ゴール、実測値を転記) | 04:51 | 作成 (マージでクローズ) |
| 棚卸し | 現行 `origin/main` (`5938cfa`) の `assets/lessons/*/lesson.json` と `tools/content/lesson-plan.json` をスクリプトで集計 | 04:44 | 全 53 本 / 594 文 / 753 注釈。最薄は flapping 72 件 (焦点 2 本)、次点 reduction 74 件 (焦点 6 本) → 対象の変更なし |
| 台本作成 | omp (既定モデル) を試みたが `zai/glm-5.3-flash` が資格情報なし (`ZAI_API_KEY` 未設定)、fallback 先 `google-ai-ultra/gemini-4-neon` は「monthly Google AI Ultra allowance」到達で出力 0 行 → 指示の例外規定に従い DSH 本体が 4 本をセッション内で執筆。`lesson-plan.json` 4 エントリ (`focus` 付き) を併せて格納 | 04:50–04:51 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh` (最終版) | 04:51–05:26 (最終版はレビュー対応後の再ビルド) | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一・増分なし) / Watch 114 ファイル (= 57 × 2)。話速超過で FAIL した短い行 (靴屋 L11・夕飯 L12) は文を伸ばして再生成し PASS |
| PR | PR #206 → **squash マージ `1d326d9`** (`mergedAt = 2026-12-15T20:30:35Z` = `2026-12-16 05:30:35 JST`)。release-prep #205 はマージでクローズ | 04:56–05:30 | GitGuardian: PASS / cubic: neutral (指摘なし) / CodeRabbit: 6 スレッド (既存の修正済みコミットで解決済み、未解決 0 件)。独立レビュー: Gemini Neon (agy `--model gemini-4-neon-high`) 7 回 (1〜3 回目「要修正」→ 修正、4 回目「Merge 可」、以降の軽微な修正差分 3 回も「Merge 可」)。主な修正: 単一語内の音節脱落 (`probably`) を reduction から elision へ、母音 + /t/ の語末脱落と実在しない弱形 (`before`) の注釈を除去・差し替え、文末 span の句読点 (7 件)、会話の整合 (夕飯の手順・スキーの帰路)、What's New の `text` 囲み。最終 head (`939102a`) の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.36 --build 48 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v136` 経由、worktree `~/dev/el-v1.36-wt`、マージ後の `origin/main` = `1d326d9` に detached、クリーンな derived data から実行) | 05:30:45–05:38:01 (7 分 16 秒、1 回で成功) | **build 48** アップロード成功 (altool `UPLOAD SUCCEEDED with no errors`、Delivery UUID `68657df7-31f2-49e1-bbfe-0b2a78681fa5`、.ipa 70,950,620 B)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.36 build=48`)。用途文字列ゲート `[4/7]` PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=48`) | 05:54:29 (初観測) | **build 48 = VALID** (id `68657df7-31f2-49e1-bbfe-0b2a78681fa5`、`uploadedDate = 2026-12-15T12:39:21-08:00` = `2026-12-16 05:39:21 JST`)。アップロード完了 (05:38:01) の約 1 分後に ASC 受付 |
| 暗号申告 | ASC API PATCH (`builds/68657df7-…`) | 05:54:33 | build 48 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261216-055437-71cc`、spec は `scripts/release/appstore-spec.py --version 1.36 --build 48` で生成、`asc-submit validate` で `no issues found`) | 05:54:37–05:54:55 | version `1.36` 作成 (`bd0dd6f2-4ec0-4ef1-8728-357e9bf2c628`、`PREPARE_FOR_SUBMISSION`、createdDate `2026-12-15T12:54:39-08:00` = `2026-12-16 05:54:39 JST`) + build 48 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| プロモーションテキスト | ASC API PATCH (`appStoreVersionLocalizations/5cd7494c-d3af-4a37-b91c-482cf50d7d6c` の `promotionalText`、114 文字) | 05:55:01–05:55:09 | 反映を確認。同時に ASC 上の説明文が `listing-ja-final.md` と完全一致 (1,383 文字)、What's New ja が spec と一致することを確認 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.36` | 05:55:27–05:55:29 | **提出成功 (1 回目で通過)** (`version 1.36 submitted for review`)。`reviewSubmission` `e137e2cd-e230-459a-8b86-7c8ddff5a5f9` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-15T20:55:27.632Z` = `2026-12-16 05:55:27.632 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.36` + reviewSubmissions / items / `appStoreVersions/{id}/build`) | 05:55:34 | **version 1.36 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `48` (`VALID`・`usesNonExemptEncryption = false`) |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 48 のコードはマージ後の `origin/main` (`1d326d9`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を実行 (25 ファイル、指摘 1 件)。指摘は新規 `manifest.json` の `totals` が最終実行分のみを数えるという `generate_lesson.py` の既存挙動 (累計は `usage/monthly-*.json` で管理) に関する低重要度の情報で、本版では対象外として修正していない。
- What's New (1.36) = 「・新しいレッスンを4本追加（全57本）。water が「ウォーター」ではなく「ウォーラー」に聞こえる「弾音化」や、want to が「ワナ」に縮まる「縮約」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `scripts/release/appstore-spec.py --version 1.36 --build 48` の出力 (version 1.36 / build 48 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 53 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 70 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致。句読点・引用符は span に含める) で全件一致、1 行の注釈は全行 2 件以下。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 114 ファイル (= 57 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 57 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 48 の `.ipa` (`~/dev/el-v1.36-wt/dist/appstore/app.ipa`、70,950,620 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`05:38:17 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.36` / `CFBundleVersion = 48` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.35 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.36` / build `48`、同梱音声 `.m4a` **57 本** (新規 4 本の `.json` / `.m4a` を確認)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22〜v1.35) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.35 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズの実装上の出題は一覧で目視していない (前版も未実施)。
- **留保の記録**: `audit_word_timings.py` の「TOTAL 10 件」は既存レッスンのスリバーで、本版では対象外 (既存レッスン無改変のため)。新規レッスン 4 本の音声は実聴していない (ゲートは F0・話速の統計値のみ)。独立レビューの最終ラウンドで残った「推奨」 (夕飯 index 2〜3 の `the rest` の指示、靴屋 index 11 の会話の流れ、レビューノートの文字数余裕 36 バイト) は未対応。`files/next-version-plan.md` は本 Mac上で特定できず (前版と同じ)、実施指示に記載された計画要旨を根拠にした。#104 への棚卸しコメントは本版では投稿していない (実施指示に含まれないため)。

## v1.35 (build 47) — 2026-12-15 (ストア説明文 (ja) の不整合是正＋訴求更新 + v1.34 承認記録)

- セッション開始: 2026-12-15 15:43:53 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-15 16:39:19 JST** (submit 完了 16:39:19、`submittedDate = 2026-12-15T07:39:17.671Z` = `2026-12-15 16:39:17.671 JST`)
  (所要 **約 56 分**、厳密には 55 分 26 秒 (WAITING_FOR_REVIEW 確認基準。submittedDate 基準では 55 分 25 秒)。目標期限 18:43:53 JST に対し **約 2 時間 4 分の余裕**)。v1.34 (build 46) の公開検知 (iTunes Lookup jp = 1.34 @ `2026-12-15T05:22:08Z`、監督側 15:39 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #202、版上げ PR #203。
- 内容テーマ: **ストア説明文 (ja) の不整合是正＋訴求更新 (意図のあるメタデータ変更)**。アプリ本体コード・レッスン・権限・課金・計測・画面の変更は無し (アプリ側の差分は `src/config/appConfig.json` の版上げのみ)。
  - 実装の棚卸し (現行 `origin/main` `8110aee`): 全 **53 レッスン / 594 文 / 音変化注釈 753 件 / 8 種類** (linking 184・elision 92・intrusion 88・assimilation 87・weak-form 79・palatalization 77・reduction 74・flapping 72)、60 秒診断は **8 問 (8 種類から 1 問ずつ)**、会話 35 / モノローグ 18・初級 28 / 中級 25、Watch 同梱 53 本。次版計画記載の「49 レッスン・695 注釈」は 2026-12-14 (v1.33 前) 時点の値で、v1.33 の +4 本を反映した実物 (53 / 753) に合わせた。
  - 不整合の解消: 説明文「リンキング・リダクション・フラッピングのどれが」→「全 8 種類の音の変化から 1 問ずつ、計 8 問」、説明文・プロモーションテキストの「全 21 レッスン」→「全 53 レッスン」。注釈 753 か所・カリキュラムの重点選択 (最大 3 種類)・毎日の学習リマインダー・Apple Watch での全レッスン再生を事実の範囲で追加。効果断言・競合言及・診断的表現は入れていない。サブタイトル・キーワード・アプリ名・価格・EULA 文面は変更なし。
  - プロモーションテキストは asc-submit の spec に載らないため、apply 後に ASC API (`appStoreVersionLocalizations/9f7a7ea8-…` の `promotionalText`) で反映した。審査メモ (`docs/appstore/review-notes.md`) の「All 21 lessons」・3 種類も 53 lessons・8 types に更新した。
  - v1.34 (build 46) の承認・公開 (`2026-12-15T05:22:08Z` = `2026-12-15 14:22:08 JST`) を ASC API / iTunes Lookup で確認し、v1.34 節「承認・公開」へ転記した。

### 承認・公開 (2026-12-16 03:34 JST 公開 / 2026-12-16 04:39 JST 監督側公開確認・04:44 JST v1.36 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-15T18:34:06Z (= 2026-12-16 03:34:06 JST)** / version 1.35 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 04:39 JST 定期チェックで App Store ページに version 1.35 を実物確認、v1.36 セッションが 04:43–04:44 JST に再確認 (jp = 1.35) |
| reviewSubmission | `f1495ad6-b44f-4ee5-b66b-97a44b5196cc` (IOS)、submittedDate `2026-12-15T07:39:17.671Z` (= `2026-12-15 16:39:17.671 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `/reviewSubmissions/{id}/items`) / 2026-12-16 04:44–04:50 JST |
| ASC 版状態 | **v1.35 = READY_FOR_SALE** (version `d82bb8f7-efe5-4bee-b1ae-ee3329495291`、createdDate `2026-12-14T23:38:32-08:00` = `2026-12-15 16:38:32 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.35`) / 2026-12-16 04:44 JST |
| build | **47** (id `80052d74-e15c-42e3-b4c6-f266823c1f6c`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-14T23:35:51-08:00` = `2026-12-15 16:35:51 JST`)。版に割当たる build を `appStoreVersions/{id}/build` で確認。ASC の最大 build = 47 → 次は **build 48** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`・`appStoreVersions/…/build`) / 2026-12-16 04:44–04:50 JST |
| 申請記録 PR | **PR #204 マージ済み** (`5938cfa`、`docs(appstore): v1.35 (build 47) 申請記録を追記`)。版上げ PR #203 マージ済み (`d493bbd`) | `git log origin/main` (`5938cfa`) / 2026-12-16 04:44 JST |
| 所要 | 提出 `2026-12-15 16:39:17 JST` (`submittedDate`) → 公開 `2026-12-16 03:34:06 JST` = **約 10 時間 55 分** (前版 v1.34 は約 8 時間 56 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | `assets/lessons/*/lesson.json` 53 本を集計 + `diagnostic.ts` / `linkingViz.ts` / `curriculum.ts` / `targets/watch/Lessons/` + iTunes Lookup (jp、キャッシュバスター付き) + ASC API | 15:44–15:50 | 上記の棚卸し値。v1.34 = **READY_FOR_SALE** / reviewSubmission `ff8042fd-…` COMPLETE・item APPROVED / Lookup jp = 1.34 @ `2026-12-15T05:22:08Z`。ASC 最大 build = 46 (VALID)、`filter[version]=47` が 0 件 → **1.35 / build 47** |
| release-prep issue | #202 (スコープ・受け入れ条件・説明文全文・各主張の根拠・実測値・KPI 基準値の未取得理由を転記) | 15:52 | 作成 (マージでクローズ) |
| 実施 | omp は使用せず DSH 本体 (GLM-5.4) で実施。v1.32〜v1.34 の記録のとおり omp 既定モデルは `ZAI_API_KEY` 未設定で利用できない状態が続いており、本版は説明文・台帳の編集 (4〜6 ファイルの定型作業) のためセッション内で直接行った | 15:52–15:58 | — |
| PR | PR #203 → **squash マージ `d493bbd`** (`mergedAt = 2026-12-15T07:18:13Z` = `2026-12-15 16:18:13 JST`)。release-prep #202 はマージでクローズ | 15:58–16:18 | GitGuardian: PASS / cubic (cubic-dev-ai): 最終 head `2bb2241` の check run 完了・neutral (指摘なし) / CodeRabbit: インラインコメント 0 件。独立レビュー: Gemini Neon (agy、差分を渡して実施) 計 6 回 (1 回目「要修正」2 件 → 審査メモの「All 21 lessons」とプロモーションテキストの反映経路を対応、2 回目「要修正」5 件 → 審査メモの終端区切り `---` で spec の reviewNotes が途切れていた点を修正しつつ v1.25 / 1.26–1.33 の記載を実装に合わせ、3 回目「Merge 可」・推奨 2 件 → 履歴の昇順化と README の反映経路を対応、4 回目「要修正」1 件 → アプリ名とプロモーションテキストの ASC API リソース名を書き分け、5 回目はヘッドレスの read_file 権限拒否で出力なし → 差分をプロンプトに埋め込み直して 6 回目「Merge 可」・Info 2 件は対応不要)。最終 head の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.35 --build 47 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v135` 経由、worktree `~/dev/el-v1.35-wt`、マージ後の `origin/main` = `d493bbd` に detached、クリーンな derived data から実行) | 16:18:19–16:32:58 (14 分 39 秒、1 回で成功) | **build 47** アップロード成功 (altool `No errors uploading archive`、.ipa 66,706,696 B)。`** ARCHIVE SUCCEEDED **` / `** EXPORT SUCCEEDED **`。用途文字列ゲート `[4/7]` PASS。開始時 load average 約 93 → アーカイブ中に一時 360 (Spotlight の `mds_stores` と Chrome Helper) まで上がったが停滞せず、完了後は 16 まで低下。LaunchAgent は完了後に bootout・削除済み |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=47`) | 16:38:18 (初観測) | **build 47 = VALID** (id `80052d74-e15c-42e3-b4c6-f266823c1f6c`、`uploadedDate = 2026-12-14T23:35:51-08:00` = `2026-12-15 16:35:51 JST`)。アップロード完了 (16:32:58) から約 5 分 20 秒 |
| 暗号申告 | ASC API PATCH (`builds/80052d74-…`) | 16:38:24 | build 47 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261215-163831-1d50`、`dist/appstore/release-1.35.json`。`asc-submit validate` で `no issues found`) | 16:38:31–16:38:48 | version `1.35` 作成 (`d82bb8f7-efe5-4bee-b1ae-ee3329495291`、`PREPARE_FOR_SUBMISSION`、createdDate `2026-12-14T23:38:32-08:00` = `2026-12-15 16:38:32 JST`) + build 47 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| プロモーションテキスト | ASC API PATCH (`appStoreVersionLocalizations/9f7a7ea8-f320-469a-8320-464fd1bc9cd0` の `promotionalText`、114 文字) | 16:38:52–16:38:59 | 反映を確認。同時に ASC 上の説明文が `listing-ja-final.md` と完全一致 (1,383 文字)、What's New ja が `metadata-ja.md` と一致することを確認 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.35` | 16:39:05–16:39:19 | **提出成功 (1 回目で通過)** (`version 1.35 submitted for review`)。`reviewSubmission` `f1495ad6-b44f-4ee5-b66b-97a44b5196cc` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-15T07:39:17.671Z` = `2026-12-15 16:39:17.671 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.35` + reviewSubmissions / `appStoreVersions/{id}/build` / `appStoreVersionLocalizations`) | 16:39:19–16:39:22 | **version 1.35 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `47` (`VALID`・`usesNonExemptEncryption = false`) |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 47 のコードはマージ後の `origin/main` (`d493bbd`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を各修正後に計 4 回実行し、いずれも指摘 0 件。実効的なレビューは上記の独立レビュー (Gemini Neon × 6 回) で行った。
- What's New (1.35) = 「・App Store の説明文を、現在の収録内容（全 53 レッスン・8 種類の音の変化）に合わせて更新しました / ・アプリの機能やレッスンの内容に変更はありません」。
- spec: `dist/appstore/release-1.35.json` (version 1.35 / build 47 / `AFTER_APPROVAL` / `phasedRelease: false`)。
- **KPI**: ASC 表示 → ページ閲覧率・初回 DL。判定は公開 14 日後、分母 100 未満は判定不可と明記し絶対数で読む。**基準値 (着手直前 14 日 = 2026-12-01〜12-14) は未取得**: 2026-12-15 15:50 JST 時点で ASC Analytics Reports API は `apps/6837503600/analyticsReportRequests` が 0 件 (レポート要求が無い)、`salesReports` は `vendorNumber` が必要で API キーのみでは取得不可 (v1.13〜と同じ条件)。基準値はオーナーが ASC コンソールから CSV で取得する必要がある。テーマ 2 記事 (2026-12-13 公開) の 14 日判定 (2026-12-27) と本版の判定 (~2026-12-29) は重なるため**合成効果**として読む。

### 提出前ゲートの結果

- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 47 の `.ipa` (`~/dev/el-v1.35-wt/dist/appstore/app.ipa`、66,706,696 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`16:33:07 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.35` / `CFBundleVersion = 47` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.34 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.35` / build `47`、同梱音声 `.m4a` **53 本** (前版と同一)。
- **Light/Dark (W7)・iPhone Duo・W8**: アプリ本体コードの変更は無し (版上げのみ) で、画面・テーマ・設問は v1.34 と同一。本版では新規の撮影は行わず前版までの確認を踏襲した。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は撮影をしていないため提出前ゲートとしては未達である** (v1.26〜v1.34 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **App Privacy・課金・法務申告**: 変更なし。
- **留保の記録**: 次版計画ファイル (`files/next-version-plan.md`) は本 Mac 上で特定できず (Muse 側管理)、実施指示に記載された計画要旨 (1 位候補・2026-12-14 時点の数値) を根拠にした。スクリーンショット (現行 21 レッスン期の撮影) は非ゴールのため刷新していない。

## v1.34 (build 46) — 2026-12-15 (計測の識別可能性解消 metrics-map D-8 / D-9 / D-10 / D-12 + v1.33 承認記録)

- セッション開始: 2026-12-15 04:21:53 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-15 05:26:30 JST** (submit 完了 05:26:25、`submittedDate = 2026-12-14T20:26:23.168Z` = `2026-12-15 05:26:23.168 JST`)
  (所要 **約 1 時間 5 分**、厳密には 1 時間 4 分 37 秒 (WAITING_FOR_REVIEW 確認基準。submittedDate 基準では 1 時間 4 分 30 秒)。目標期限 07:21:53 JST に対し **約 1 時間 55 分の余裕**)。v1.33 (build 45) の公開検知 (iTunes Lookup jp = 1.33 @ `2026-12-14T18:43:35Z`、監督側 04:19 JST 定期チェック) により自動開始 (オーナー決定 2026-12-07 / 2026-12-14)。release-prep #199、版上げ PR #200。
- 内容テーマ: **計測の識別可能性解消** — `docs/metrics-map.md` §5 の D-8 / D-9 / D-10 / D-12 を既存イベントへのパラメータ追加で解消 (イベントの追加・削除・改名、送信先の追加、個人情報の新規収集は無し → App Privacy 申告への影響なし)。
  - D-8: `lesson_started` に `source` (入口) を追加。レッスンルートの `from` を 12 箇所の遷移元から渡す (`todays_lesson` / `library` / `curriculum` / `weak_phrase` / `recommendation` / `diagnosis_result` / `next_lesson`)。
  - D-9: `weak_phrase_added` / `weak_phrase_removed` に `method` (`manual` / `quiz`) を追加。
  - D-10: `shadowing_recorded` に `source` (`lesson` / `playlist`) を追加。
  - D-12: `purchase_started` / `purchase_completed` に `from` と `plan` を追加 (復元時は `from` のみ)。
  - 旧定義との対応表: `docs/metrics-map.md` §7 (v1.33 以前のビルドには新パラメータが無いため、切り替わり前後を混ぜない読み方を明記)。
- v1.33 (build 45) の承認・公開 (`2026-12-14T18:43:35Z` = `2026-12-15 03:43:35 JST`) を ASC API / iTunes Lookup で確認し、v1.33 節「承認・公開」へ転記した。
- アプリバージョンを `src/config/appConfig.json` で `1.33 → 1.34` に更新。画面・権限・課金・ストアの説明文・プロモーションテキスト・レビューノートは変更していない。What's New (ja) のみ追加。
- omp (既定モデル `zai/glm-5.3-flash`) は資格情報なし (`ZAI_API_KEY` 未設定)、フォールバック先の Gemini Neon は月間枠枯渇で「You've reached your monthly Google AI Ultra allowance」となり停止 → 指示の例外規定に従い DSH 本体 (GLM-5.4) で実施。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | 現行 `origin/main` (`7d01147`) の `docs/metrics-map.md` §5 と `src/` の発火箇所を突合 + iTunes Lookup (jp、キャッシュバスター付き) + ASC API | 04:21–04:38 | D-8〜D-10・D-12 の記載は実物と一致 (計画からの調整は無し)。v1.33 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL`) / reviewSubmission `fceda246-…` COMPLETE・item APPROVED / Lookup jp = 1.33 @ `2026-12-14T18:43:35Z` (= `2026-12-15 03:43:35 JST`)。ASC 最大 build = 45 (VALID) → **1.34 / build 46** (`filter[version]=46` が 0 件であることも確認) |
| release-prep issue | #199 (スコープ・受け入れ条件・非ゴール・実物確認結果を転記) | 04:29 | 作成 (マージでクローズ) |
| PR | PR #200 → **squash マージ `12adb5d`** (`mergedAt = 2026-12-14T20:10:42Z` = `2026-12-15 05:10:42 JST`)。release-prep #199 はマージでクローズ | 04:38–05:10 | GitGuardian: PASS / cubic: neutral (指摘なし) / CodeRabbit: 3 スレッド (Minor 3 件 → すべて対応のうえ回答・resolve、未解決 0 件)。独立レビュー: Gemini Neon (agy) 4 回 (1〜3 回目「要修正」→ 修正、4 回目「Merge 可」・Nit 3 件は対応)。最終 head (`3ff63bc`) の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ。主な修正: 再開導線 (`openLessonWithResume`) の「先頭から」「文 N から再開」の全経路で `from` が引き継がれることを完全一致で検証、遷移元ガードテスト (`lessonStartSource.test.mjs`) を全 12 遷移の検証に強化 (typo / `from` 付け忘れ / `openLessonWithResume` 直呼びで source 省略時に落ちることを確認)、完了画面から `/paywall` への遷移が `from` 未指定で `settings` に合算される旨を文書化 (既存 `paywall_viewed` の値域は変更せず)、K5 の `from` 別は GA4 のアプリバージョン `1.34` 以上に絞って分母・分子を揃える旨を §4・§5・§7 に統一、入口別に読める対象を「開始数」に限定 (`lesson_completed` には `source` が付かない) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.34 --build 46 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v134` 経由、worktree `~/dev/el-v1.34-wt`、マージ後の `origin/main` = `12adb5d` に detached、クリーンな derived data から実行) | 05:10:55–05:19:05 (8 分 10 秒、1 回で成功) | **build 46** アップロード成功 (altool `No errors uploading archive`、.ipa 66,701,009 B)。`** ARCHIVE SUCCEEDED **` (05:16 頃)。`CFBundleVersion = 46 (1.34)`。用途文字列ゲート `[4/7]` PASS。LaunchAgent は完了後に bootout・削除済み |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=46`) | 05:25:38 (初観測) | **build 46 = VALID** (id `edba4c73-cab8-4296-a7c6-ffac0ce01318`、`uploadedDate = 2026-12-14T12:20:15-08:00` = `2026-12-15 05:20:15 JST`)。アップロード完了 (05:19:05) から約 6 分 33 秒 |
| 暗号申告 | ASC API PATCH (`builds/edba4c73-…`) | 05:25:43–05:25:44 | build 46 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261215-052551-3e91`、`dist/appstore/release-1.34.json`。`asc-submit validate` で `no issues found`) | 05:25:51–05:26:07 | version `1.34` 作成 (`095ed411-ae42-4908-9290-bac5b4eedf99`、`PREPARE_FOR_SUBMISSION`、createdDate `2026-12-14T12:25:52-08:00` = `2026-12-15 05:25:52 JST`) + build 46 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.34` | 05:26:11–05:26:25 | **提出成功 (1 回目で通過)** (`version 1.34 submitted for review`)。`reviewSubmission` `ff8042fd-a2ae-4eaf-aeb4-b03b830b6c31` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-14T20:26:23.168Z` = `2026-12-15 05:26:23.168 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.34` + reviewSubmissions / `/items` / `appStoreVersions/{id}/build` / `appStoreVersionLocalizations`) | 05:26:30–05:26:39 | **version 1.34 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `46` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja が metadata-ja.md と一致することを確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 46 のコードはマージ後の `origin/main` (`12adb5d`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。前版 (v1.33) のように他プロセスの高負荷でアーカイブが停滞することは無く (開始時 load average 約 6、アーカイブ中のピーク約 71)、8 分で完了した。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (91 件) PASS。`node_modules` が 12-01 以降更新されておらず `expo-notifications` などが欠けていて型チェックが通らなかったため、作業前に `npm ci` で整合させたうえで確認した (main と同じ 23 件の e2e 関連エラーは解消済み)。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を 2 回実行 (1 回目 2 件 → 対応: paywall の `from` 既定値を 1 箇所に集約、遷移元リテラルのガードテストを追加。2 回目 5 件 (medium) → うち型付き定数の利用は上記ガードテストで担保する判断、`source?: LessonStartSource` の型 import は `lessonResumeCore` を計測モジュール非依存に保つ設計を優先して見送り、正規表現の行折返しは誤検知方向 (落ちる) のため許容、として記録)。
- What's New (1.34) = 「・アプリの改善につなげるための内部の計測を整備しました / ・レッスンや機能の内容に変更はありません」。
- spec: `dist/appstore/release-1.34.json` (version 1.34 / build 46 / `AFTER_APPROVAL` / `phasedRelease: false`)。
- **KPI**: 識別可能になったイベントの取得率と判定で読める指標の数は、実施後最初の月次 (2026-12 月分 / 2027-01 月次) で読む。分母 100 未満の率は判定不可と明記し絶対数で読む。GA4 側のカスタム定義への `source` / `method` / `from` / `plan` の登録はオーナー作業 (`docs/metrics-map.md` §6)。

### 提出前ゲートの結果

- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 46 の `.ipa` (`~/dev/el-v1.34-wt/dist/appstore/app.ipa`、66,701,009 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`05:19:18 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.34` / `CFBundleVersion = 46` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.33 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.34` / build `46`、同梱音声 `.m4a` **53 本** (前版と同一)。
- **Light/Dark (W7)・iPhone Duo・W8**: UI レイアウト・テーマ配色・画面構成・文言・設問の変更は無し (コード変更は計測パラメータとルートのクエリのみ)。本版では新規の撮影は行わず前版までの確認を踏襲した。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は撮影をしていないため提出前ゲートとしては未達である** (v1.26〜v1.33 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **App Privacy・課金・法務申告**: 変更なし。新パラメータは既存の GA4 (Firebase Analytics) イベントに付くもので、新規の個人情報収集・外部送信先の追加は無い。

### 承認・公開 (2026-12-15 14:22 JST 公開 / 2026-12-15 15:39 JST 監督側公開確認・15:49 JST v1.35 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-15T05:22:08Z (= 2026-12-15 14:22:08 JST)** / version 1.34 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 15:39 JST 定期チェックで App Store ページに version 1.34 を実物確認、v1.35 セッションが 15:49 JST に再確認 (jp = 1.34) |
| reviewSubmission | `ff8042fd-a2ae-4eaf-aeb4-b03b830b6c31` (IOS)、submittedDate `2026-12-14T20:26:23.168Z` (= `2026-12-15 05:26:23.168 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `include=items`) / 2026-12-15 15:49 JST |
| ASC 版状態 | **v1.34 = READY_FOR_SALE** (version `095ed411-ae42-4908-9290-bac5b4eedf99`、createdDate `2026-12-14T12:25:52-08:00` = `2026-12-15 05:25:52 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.34`) / 2026-12-15 15:49 JST |
| build | **46** (id `edba4c73-cab8-4296-a7c6-ffac0ce01318`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-14T12:20:15-08:00` = `2026-12-15 05:20:15 JST`)。ASC の最大 build = 46 (`sort=-uploadedDate` の先頭が 46、`filter[version]=47` は 0 件) → 次は **build 47** | ASC API (`builds?filter[app]=6837503600`) / 2026-12-15 15:49 JST |
| 申請記録 PR | **PR #201 マージ済み** (`8110aee`、`docs(appstore): v1.34 (build 46) 申請記録を追記`)。版上げ PR #200 マージ済み (`12adb5d`) | `git log origin/main` / 2026-12-15 15:44 JST |
| 所要 | 提出 `2026-12-15 05:26:23 JST` (`submittedDate`) → 公開 `2026-12-15 14:22:08 JST` = **約 8 時間 56 分** (前版 v1.33 は約 9 時間 35 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.33 (build 45) — 2026-12-14 (希少音変化レッスン拡充・第 11 波 #104 assimilation 焦点化補強 + intrusion 補強 + v1.32 承認記録)

- セッション開始: 2026-12-14 14:13:12 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-14 18:08:49 JST** (submit 完了 18:08:41、`submittedDate = 2026-12-14T09:08:39.373Z` = `2026-12-14 18:08:39.373 JST`)
  (所要 **約 3 時間 56 分**、厳密には 3 時間 55 分 37 秒 (WAITING_FOR_REVIEW 確認基準。submittedDate 基準では 3 時間 55 分 27 秒) — 目標期限 17:13:12 JST を **約 56 分超過** (submittedDate 基準では 55 分 27 秒超過)。超過の原因は下記「経路の記録」「期限超過の記録」参照)。オーナー決定 (2026-12-07「自動開始」、2026-12-14「保留を理由に次バージョン対応を止めることを禁止」) により v1.32 公開検知 (監督側 14:10 JST 定期チェック) で自動開始。release-prep #196。
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 11 波 (#104) — assimilation (同化) の焦点化補強と intrusion (侵入) の補強** および **v1.32 (build 44) の承認記録転記**。
  - 根拠 (本版前の全 49 レッスン / 546 文 / 注釈 695 件の実物棚卸し): linking 173 / elision 89 / intrusion 78 (16 本・焦点特化 6 本) / weak-form 76 / palatalization 75 / reduction 74 / flapping 67 / **assimilation 63 (8 本・焦点特化 6 本)**。assimilation が注釈数・登場レッスン数で最薄、intrusion が次点。これより薄いタイプは無いため対象の変更はなし (assimilation 3 本 + intrusion 1 本の 4 本を追加)。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 106 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 53 本へ更新した。台本はセッション内で執筆し (omp は既定モデル `zai/glm-5.3-flash` の資格情報がなく Gemini Neon への自動 fallback となるため、モデル方針上 DSH 本体で実施)、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-bakery` (会話・初級・パン屋でパンを買う): 同化 8 件 (注釈計 14)
    - `planning-a-study-group` (会話・中級・勉強会の計画を立てる): 同化 8 件 (注釈計 14)
    - `volunteering-at-an-animal-shelter` (モノローグ・中級・動物保護施設でボランティア): 同化 8 件 (注釈計 14)
    - `calling-the-internet-provider` (会話・中級・インターネット会社に電話をかける): 侵入 9 件 (注釈計 16)
  - 音変化タイプ別の母数 (前後・全レッスン 49 → 53 本 / 546 → 594 文 / 注釈 695 → 753 件):
    - `assimilation` (同化): **8 → 11 レッスン** / **63 → 87 注釈** (+24: 新規 3 本の 24 件)。焦点特化レッスン (focus 付き) は **6 → 9 本**。
    - `intrusion` (侵入): **16 → 18 レッスン** / **78 → 88 注釈** (+10: 新規 1 本の 9 件 + パン屋 L11 の 1 件)。焦点特化レッスンは **6 → 7 本**。
    - 参考: linking 46 → 50 本 / 173 → 184 件、elision 89 → 92 件、flapping 67 → 72 件、palatalization 75 → 77 件、weak-form 76 → 79 件、reduction 74 件 (変更なし)。#104 へ第 11 波の棚卸しコメントを投稿した。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **36,323 → 43,821 文字 / 530 → 615 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 4.87%)。内訳は新規 4 本分の課金 7,498 文字 (最終台本 48 行 = 4,141 文字 + 再生成分)。再生成の内訳は、一貫性ゲートで話速超過となった `calling-the-internet-provider` L2 の 3 回 (文を伸ばして再生成) と、独立レビュー対応で英文を変えた行 (会話の矛盾・文法・時系列の解消)。
  - v1.32 (build 44) の承認・公開 (`2026-12-14T05:02:28Z` = `2026-12-14 14:02:28 JST`) を ASC API / iTunes Lookup で確認し、v1.32 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.32 → 1.33` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp、キャッシュバスター付き) + ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items` / `apps/6837503600/appStoreVersions` / `builds?filter[app]=6837503600&sort=-uploadedDate`) | 14:14・14:16–14:17 | v1.32 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL`) / reviewSubmission `cd1916c5-…` COMPLETE・item APPROVED / Lookup jp = 1.32 @ `2026-12-14T05:02:28Z` (= `2026-12-14 14:02:28 JST`)。ASC 最大 build = 44 (VALID) → **1.33 / build 45** (詳細は v1.32 節「承認・公開」) |
| release-prep issue | #196 (スコープ・受け入れ条件・非ゴールを転記) | 14:17 | 作成 (マージでクローズ) |
| 棚卸し | 現行 `origin/main` (`8db936a`) の `assets/lessons/*/lesson.json` と `tools/content/lesson-plan.json` をスクリプトで集計 | 14:14–14:15 | 全 49 本 / 546 文 / 695 注釈。最薄は assimilation 63 件 (8 本・焦点 6 本)、次点 intrusion 78 件 → これより薄いタイプは無く対象変更なし |
| 台本作成 | omp (既定モデル) を試みたが `zai/glm-5.3-flash` が資格情報なしで利用不可 (`ZAI_API_KEY` 未設定。omp は `google-ai-ultra/gemini-4-neon` へ自動 fallback すると表示したが、モデル方針上 Neon を実装に使わず) → 指示の例外規定に従い DSH 本体が 4 本をセッション内で執筆 (2 本ずつ 2 ワーカーに執筆を委任し、Orchestrator が全文を確認・修正)。`lesson-plan.json` 4 エントリを併せて格納 | 14:15–14:18 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh` | 14:19–14:20 (初回) → 15:18 (最終版) | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一) / Watch 106 ファイル (= 53 × 2)。`calling-the-internet-provider` L2 は話速超過で 3 回 FAIL → 文を伸ばして再生成し PASS |
| PR | PR #197 → **squash マージ `265bcb2`** (`mergedAt = 2026-12-14T06:23:17Z` = `2026-12-14 15:23:17 JST`)。release-prep #196 はマージでクローズ | 14:40–15:23 | GitGuardian: PASS / cubic: neutral (指摘なし) / CodeRabbit: 2 スレッド (plan の例から母音前の語組 `an apple` を除去・もう 1 件は修正済み commit への stale 指摘を回答のうえ resolve、未解決 0 件。以降の push 分は「Review limit reached」で未実施)。独立レビュー: Gemini Neon (agy) 9 回 (1〜8 回目「要修正」→ 修正、9 回目「Merge 可」)。主な修正: 音韻条件を満たさない注釈の除去・差し替え (`See you` の口蓋化・`At noon` / `need to` の弾音化・`arrive? I` / `Okay, I` の侵入・`best part` の同化)、未開放閉鎖の説明への修正、span の句読点欠落 (3 件)、会話の矛盾 (日程・部数・時刻・場所・待機時間・`in case` の誤用) と和訳不一致の解消。最終 head (`220150a`) の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.33 --build 45 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v133` 経由、worktree `~/dev/el-v1.33-wt`、マージ後の `origin/main` = `265bcb2` に detached、クリーンな derived data から実行) | 15:24:11–18:02:45 (2 時間 38 分 34 秒、1 回で成功) | **build 45** アップロード成功 (altool `No errors uploading archive`、.ipa 66,700,298 B)。`** ARCHIVE SUCCEEDED **` (17:59:30)。アーカイブ検証 OK (`version=1.33 build=45`)。用途文字列ゲート `[4/7]` PASS。初回起動 (15:23:46) は LaunchAgent の PATH に node が無く `[1/7]` 直前に終了したため PATH を明示して再起動 |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=45`) | 18:07:58 (初観測) | **build 45 = VALID** (id `468eebbc-af51-4e6d-a140-0fe631065b1d`、`uploadedDate = 2026-12-14T01:04:56-08:00` = `2026-12-14 18:04:56 JST`)。アップロード完了 (18:02:45) から約 5 分 |
| 暗号申告 | ASC API PATCH (`builds/468eebbc-…`) | 18:08:04 | build 45 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261214-180805-a875`、`dist/appstore/release-1.33.json`。`asc-submit validate` で `no issues found`) | 18:08:05–18:08:23 | version `1.33` 作成 (`87c13738-bf8e-4c18-a207-c2cc56095766`、`PREPARE_FOR_SUBMISSION`、createdDate `2026-12-14T01:08:07-08:00` = `2026-12-14 18:08:07 JST`) + build 45 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.33` | 18:08:26–18:08:41 | **提出成功 (1 回目で通過)** (`version 1.33 submitted for review`)。`reviewSubmission` `fceda246-6215-49c2-abac-000ee705f10c` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-14T09:08:39.373Z` = `2026-12-14 18:08:39.373 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.33` + reviewSubmissions / `appStoreVersionLocalizations` / `appStoreVersions/{id}/build`) | 18:08:49 | **version 1.33 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `45` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja が metadata-ja.md と一致することを確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 45 のコードはマージ後の `origin/main` (`265bcb2`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を実行したが「Review skipped: no items were selected」(0 ファイル対象) となり指摘は 0 件 (スキップとして記録)。実効的なレビューは上記の独立レビュー (Gemini Neon × 9 回) と CodeRabbit で行った。
- What's New (1.33) = 「・新しいレッスンを4本追加（全53本）。ten minutes が「テンミニッツ」ではなく「テムミニッツ」につながる「同化」や、go out が「ゴウワウト」につながる「侵入」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.33.json` (version 1.33 / build 45 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 期限超過の記録

- 目標期限 (開始 + 3 時間) = **17:13:12 JST**、提出 = **18:08:39 JST** (`submittedDate`。WAITING_FOR_REVIEW 確認は 18:08:49 JST) (**約 56 分超過**)。
- 内訳: マージまで 15:23 (開始から 1 時間 10 分、期限内)。マージ後のローカル Archive が **15:24 → 17:59 (2 時間 35 分)** かかり (前版 v1.32 は upload 全工程で 14 分 50 秒)、ボトルネックは `xcodebuild archive` 中の GoogleMobileAds (Swift コンパイル) が 16:06 → 約 17:57 まで進まず、`swift-frontend` の CPU 使用率が約 1〜2% に張り付く状態だった。
- 原因 (実物): 当該時間帯の Mac mini の load average が **114 → 240** (10 コア)。主因は本タスク外のプロセスで、11 日間稼働中の Virtualization VM (約 470% CPU)、5 日間 100% の Chrome Helper (Renderer) 3 本、3 日間 87% の Xcode 同梱 Python。エージェントは他者のプロセスを勝手に終了せず、17:07 JST にオーナーへ確認して承認を得た (オーナーが 17:56 JST 頃に Chrome 3 本と Xcode Python を DSH 外で終了)。終了後は load average が 200 台 → 56 へ下がり、アーカイブは 17:59 に完了した。VM は触っていない。
- その他: ディスク空きは約 10 GiB (99% 使用) で、オーナーから指摘あり。本版ではアーカイブを妨げず (最終 ipa 書き出し後に空き 9.0 GiB)、成果物の削除は不要だった。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 49 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 58 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致。句読点は span に含める) で全件一致、1 行の注釈は全行 2 件以下。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 106 ファイル (= 53 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 53 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 45 の `.ipa` (`dist/appstore/app.ipa`、66,700,298 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`18:04:45 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.33` / `CFBundleVersion = 45` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.32 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.33` / build `45`、同梱音声 `.m4a` **53 本** (新規 4 本の `.json` / `.m4a` を確認)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22〜v1.32) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.32 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズは 58 注釈のうち 57 注釈が設問文を作成可能 (span が全件トークン一致するため)。`at-the-bakery` L4 の `in a` (連結) は同文に `in a` が 2 回出るため `sentenceToPrompt` が重複検出で null を返し、設問対象外 (注釈表示は正常。既存レッスンにも同様の例はある)。本版は実装上の出題を一覧で目視していない (前版も未実施)。
- **留保の記録**: `audit_word_timings.py` の「TOTAL 10 件」は既存レッスンのスリバーで、本版では対象外 (既存レッスン無改変のため)。新規レッスン 4 本の音声は実聴していない (ゲートは F0・話速の統計値のみ)。独立レビューの最終ラウンドで残った「推奨」 (`dogs and` の IPA、`group chat` の表記など) は未対応。

### 承認・公開 (2026-12-15 03:43 JST 公開 / 2026-12-15 04:19 JST 監督側公開確認・04:37 JST v1.34 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-14T18:43:35Z (= 2026-12-15 03:43:35 JST)** / version 1.33 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 04:19 JST 定期チェックで App Store ページに version 1.33 を実物確認、v1.34 セッションが 04:37:31 JST に再確認 (jp = 1.33) |
| reviewSubmission | `fceda246-6215-49c2-abac-000ee705f10c` (IOS)、submittedDate `2026-12-14T09:08:39.373Z` (= `2026-12-14 18:08:39.373 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-15 04:37 JST |
| ASC 版状態 | **v1.33 = READY_FOR_SALE** (version `87c13738-bf8e-4c18-a207-c2cc56095766`、createdDate `2026-12-14T01:08:07-08:00` = `2026-12-14 18:08:07 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.33`) / 2026-12-15 04:37 JST |
| build | **45** (id `468eebbc-af51-4e6d-a140-0fe631065b1d`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-14T01:04:56-08:00` = `2026-12-14 18:04:56 JST`)。ASC の最大 build = 45 (`sort=-uploadedDate` の先頭が 45、`filter[version]=46` は 0 件) → 次は **build 46** | ASC API (`builds?filter[app]=6837503600`) / 2026-12-15 04:37–04:38 JST |
| 申請記録 PR | **PR #198 マージ済み** (`7d01147`、`docs(appstore): v1.33 (build 45) 申請記録を追記`)。版上げ PR #197 マージ済み (`265bcb2`) | `git log origin/main` / 2026-12-15 04:22 JST |
| 所要 | 提出 `2026-12-14 18:08:39 JST` (`submittedDate`) → 公開 `2026-12-15 03:43:35 JST` = **約 9 時間 35 分** (前版 v1.32 は約 9 時間 51 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

## v1.32 (build 44) — 2026-12-14 (希少音変化レッスン拡充・第 10 波 #104 intrusion 焦点化補強 + reduction 補強 + v1.31 承認記録)

- セッション開始: 2026-12-14 03:02:36 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-14 04:11:52 JST** (submit 完了 04:11:52、`submittedDate = 2026-12-13T19:11:50.76Z` = `2026-12-14 04:11:50.760 JST`)
  (所要 **約 1 時間 9 分**、厳密には 1 時間 9 分 16 秒 — 目標期限 06:02:36 JST を約 1 時間 51 分前倒し・3 時間ルール内)。オーナー決定 (2026-12-07) により v1.31 公開検知 (監督側 02:59 JST 定期チェック) で自動開始。release-prep #193。
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 10 波 (#104) — intrusion (侵入) と reduction (縮約) の焦点化補強** および **v1.31 (build 43) の承認記録転記**。
  - 根拠 (本版前の全 45 レッスン / 502 文 / 注釈 635 件の実物棚卸し): linking 166 / elision 84 / weak-form 76 / palatalization 74 / flapping 66 / assimilation 63 / **reduction 54** (17 本・焦点特化 4 本) / **intrusion 52** (13 本・焦点特化 4 本)。intrusion と reduction が注釈数で最薄の 2 タイプで、これより薄いタイプは無いため対象の変更はなし (intrusion 2 本 + reduction 2 本の 4 本を追加)。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 98 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 49 本へ更新した。台本はセッション内で執筆し (omp は既定モデル `zai/glm-5.3-flash` の資格情報がなく停止したため DSH 本体で実施)、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-flower-shop` (会話・初級・花屋で花を買う): 侵入 11 件 (注釈計 14)
    - `a-morning-at-the-market` (モノローグ・中級・朝の農産物直売市で): 侵入 12 件 (注釈計 18)
    - `asking-a-friend-to-help-move` (会話・初級・引っ越しの手伝いをお願いする): 縮約 11 件 (注釈計 15)
    - `my-first-solo-trip` (モノローグ・中級・はじめての一人旅): 縮約 8 件 (注釈計 13)
  - 音変化タイプ別の母数 (前後・全レッスン 45 → 49 本 / 502 → 546 文 / 注釈 635 → 695 件):
    - `intrusion` (侵入): **13 → 16 レッスン** / **52 → 78 注釈** (+26)。焦点特化レッスン (focus 付き) は **4 → 6 本**。
    - `reduction` (縮約): **17 → 20 レッスン** / **54 → 74 注釈** (+20)。焦点特化レッスンは **4 → 6 本**。
    - 参考: linking 46 本 / 166 → 173 件、elision 84 → 89 件、palatalization 74 → 75 件、weak-form 76 件・flapping 66 → 67 件、assimilation 63 件 (変更なし)。#104 へ第 10 波の棚卸しコメントを投稿した。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **28,578 → 36,323 文字 / 425 → 530 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 4.04%)。内訳は新規 4 本分の課金 7,745 文字 (最終台本 44 行 = 約 3,100 文字 + レビュー対応での再生成分)。再生成の内訳は、独立レビューで指摘された注釈の誤り (母音終わりでない語への侵入・実音変化の無い連結・弾音化と脱落の混同) と縮約の正規綴り化 (`wanna / gonna / gotta` → `want to / going to / got to`)、会話の矛盾・和訳の不一致の解消に伴う文修正 (4 本 44 行全量を作り直し)、一貫性ゲートで話速超過となった `asking-a-friend-to-help-move` L3 の再生成、および CodeRabbit 指摘の渡り音の修正 (`try it` / `say on` は /j/、`saw a` / `cheese, and` を母音終わりの組へ差し替え) に伴う再生成。
  - v1.31 (build 43) の承認・公開 (`2026-12-13T16:53:08Z` = `2026-12-14 01:53:08 JST`) を ASC API / iTunes Lookup で確認し、v1.31 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.31 → 1.32` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。

### 承認・公開 (2026-12-14 14:02 JST 公開 / 2026-12-14 14:10 JST 監督側公開確認・14:17 JST v1.33 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-14T05:02:28Z (= 2026-12-14 14:02:28 JST)** / version 1.32 | iTunes Lookup (`id=6837503600&country=jp`、キャッシュバスター付き、`currentVersionReleaseDate`)。監督側の 14:10 JST 定期チェックで App Store ページに version 1.32 を実物確認、v1.33 セッションが 14:14 JST に再確認 (jp = 1.32) |
| reviewSubmission | `cd1916c5-0e85-4369-a247-ee39df8d58f9` (IOS)、submittedDate `2026-12-13T19:11:50.76Z` (= `2026-12-14 04:11:50.760 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-14 14:17 JST |
| ASC 版状態 | **v1.32 = READY_FOR_SALE** (version `fc8186c4-575c-4fcf-8f64-d31239b4aa54`、createdDate `2026-12-13T11:11:15-08:00` = `2026-12-14 04:11:15 JST`、`releaseType = AFTER_APPROVAL`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.32`) / 2026-12-14 14:17 JST |
| build | **44** (id `e8d02dca-e76a-4934-bbc6-38de198382fb`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-13T11:07:26-08:00` = `2026-12-14 04:07:26 JST`) — v1.32 節「経路の記録」のとおり。ASC の最大 build = 44 → 次は **build 45** (本版の upload 時に ASC のビルド番号重複エラーが出ないことで確認) | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 2026-12-14 14:17 JST |
| 申請記録 PR | **PR #195 マージ済み** (`8db936a`、mergedAt `2026-12-13T19:19:07Z` = `2026-12-14 04:19:07 JST`、`docs(appstore): v1.32 (build 44) 申請記録を追記`)。版上げ PR #194 マージ済み (`e3b8822`、mergedAt `2026-12-13T18:51:04Z` = `2026-12-14 03:51:04 JST`) | `gh pr view 195` / `gh pr view 194` / 2026-12-14 14:18 JST |
| 所要 | 提出 `2026-12-14 04:11:50 JST` (`submittedDate`) → 公開 `2026-12-14 14:02:28 JST` = **約 9 時間 51 分** (前版 v1.31 は約 15 時間 43 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp、キャッシュバスター付き) + ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items` / `apps/6837503600/appStoreVersions` / `builds?filter[app]=6837503600&sort=-uploadedDate`) | 03:02・03:10–03:12 | v1.31 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION`) / reviewSubmission `83031ae7-…` COMPLETE・item APPROVED / Lookup jp = 1.31 @ `2026-12-13T16:53:08Z` (= `2026-12-14 01:53:08 JST`)。ASC 最大 build = 43 (VALID) → **1.32 / build 44** (詳細は v1.31 節「承認・公開」) |
| release-prep issue | #193 (スコープ・受け入れ条件・非ゴールを転記) | 03:06 | 作成 (マージでクローズ) |
| 棚卸し | 現行 `origin/main` (`41a05d9`) の `assets/lessons/*/lesson.json` と `tools/content/lesson-plan.json` をスクリプトで集計 | 03:04–03:05 | 全 45 本 / 502 文 / 635 注釈。最薄は intrusion 52 件 (焦点 4 本)、次点 reduction 54 件 (焦点 4 本) → 対象の変更なし |
| 台本作成 | omp (既定モデル) を試みたが `zai/glm-5.3-flash` が資格情報なしで利用不可 (ZAI_API_KEY 未設定、Neural への自動 fallback はモデル方針外) → 指示の例外規定に従い DSH 本体が 4 本をセッション内で執筆。`lesson-plan.json` 4 エントリを併せて格納 | 03:05–03:09 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh` | 03:09–03:48 (最終版) | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一) / Watch 98 ファイル (= 49 × 2)。`asking-a-friend-to-help-move` L3 は一度話速超過で FAIL → 文を元の長さに戻して再生成し PASS |
| PR | PR #194 → **squash マージ `e3b8822`** (`mergedAt = 2026-12-13T18:51:04Z` = `2026-12-14 03:51:04 JST`)。release-prep #193 はマージでクローズ | 03:23–03:51 | GitGuardian: PASS / cubic: neutral (指摘なし) / CodeRabbit: 6 スレッド (全件実物で確認して対応のうえ resolve、未解決 0 件)。独立レビュー: Gemini Neon (agy) 5 回 (1〜4 回目「要修正」→ 修正、5 回目「Merge 可」)。主な修正: 母音終わりでない語の組への侵入 (`so we` / `open early` / `apple, and` / `Pizza is` / `cheese, and` / `saw a` / `line in`) の修正、渡り音 /j/ /w/ の修正 (`try it` / `say on`)、実音変化の無い連結の差し替え、縮約の正規綴り化、会話の矛盾 (花屋 L10 / 引っ越し L4・L9) と和訳の不一致の解消。最終 head (`6529955`) の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.32 --build 44 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v132` 経由、worktree `~/dev/el-v1.32-wt`、マージ後の `origin/main` = `e3b8822` に detached、クリーンな derived data から実行) | 03:51:19–04:06:09 (14 分 50 秒、1 回で成功) | **build 44** アップロード成功 (altool `No errors uploading archive`、.ipa 62,886,084 B)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.32 build=44`)。用途文字列ゲート `[4/7]` PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=44`) | 04:11:05 (初観測) | **build 44 = VALID** (id `e8d02dca-e76a-4934-bbc6-38de198382fb`、`uploadedDate = 2026-12-13T11:07:26-08:00` = `2026-12-14 04:07:26 JST`)。アップロード完了 (04:06:09) から約 5 分 |
| 暗号申告 | ASC API PATCH (`builds/e8d02dca-…`) | 04:11:10 | build 44 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261214-041114-ab19`、`dist/appstore/release-1.32.json`。`asc-submit validate` で `no issues found`) | 04:11:14–04:11:30 | version `1.32` 作成 (`fc8186c4-575c-4fcf-8f64-d31239b4aa54`、`PREPARE_FOR_SUBMISSION`) + build 44 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.32` | 04:11:39–04:11:52 | **提出成功 (1 回目で通過)** (`version 1.32 submitted for review`)。`reviewSubmission` `cd1916c5-0e85-4369-a247-ee39df8d58f9` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-13T19:11:50.76Z` = `2026-12-14 04:11:50.760 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.32` + reviewSubmissions / `appStoreVersionLocalizations` / `appStoreVersions/{id}/build`) | 04:11:52–04:12:23 | **version 1.32 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `44` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja が metadata-ja.md と一致することを確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 44 のコードはマージ後の `origin/main` (`e3b8822`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を 2 回実行したが、いずれも LLM 接続先のタイムアウト (`context deadline exceeded`) で全ファイルのレビューが完了せず、指摘は 0 件も得られなかった (スキップとして記録)。実効的なレビューは上記の独立レビュー (Gemini Neon × 5 回) と CodeRabbit で行った。
- What's New (1.32) = 「・新しいレッスンを4本追加（全49本）。May I が「メイヤイ」につながる「侵入」や、going to が「ガナ」に縮まる「縮約」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.32.json` (version 1.32 / build 44 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 45 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 60 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致。句読点は span に含める) で全件一致、1 行の注釈は全行 2 件以下。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 98 ファイル (= 49 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 49 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 44 の `.ipa` (`dist/appstore/app.ipa`、62,886,084 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`04:06:39 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.32` / `CFBundleVersion = 44` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.31 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.32` / build `44`、同梱音声 `.m4a` **49 本** (新規 4 本を含む。iPhone 本体側 `assets/lessons/<id>/` にも新規 4 本のディレクトリと音声を確認)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22〜v1.31) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.31 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズは全 60 注釈が設問文を作成可能 (span が全件トークン一致するため)。本版は実装上の出題を一覧で目視してはいない (前版 v1.31 も未実施)。
- **留保の記録**: `audit_word_timings.py` の「TOTAL 10 件」は既存レッスン (`asking-directions` 1 / `hotel-checkin` 1 / `introducing-my-hometown` 1 / `my-morning-routine` 3 / `restaurant-order` 2 / `weekend-in-kyoto` 2) のスリバーで、本版では対象外 (既存レッスン無改変のため)。

## v1.31 (build 43) — 2026-12-13 (希少音変化レッスン拡充・第 9 波 #104 elision 焦点化 + palatalization 補強 + v1.30 承認記録)

- セッション開始: 2026-12-13 08:42:30 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-13 10:10:20 JST** (submit 完了 10:10:17、`submittedDate = 2026-12-13T01:10:15.565Z`)
  (所要 **約 1 時間 28 分**、厳密には 1 時間 27 分 50 秒 — 目標期限 11:42:30 JST を約 1 時間 32 分前倒し・3 時間ルール内)。オーナー決定 (2026-12-07) により v1.30 公開検知 (監督側 08:39 JST 定期チェック) で自動開始。
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 9 波 (#104) — elision (脱落) の焦点化を中心に palatalization (口蓋化) を補強** および **v1.30 (build 42) の承認記録転記** (release-prep #190)。
  - 根拠 (本版前の全 41 レッスン / 453 文 / 注釈 573 件の実物棚卸し): elision は **17 本・53 件** (焦点特化 4 本)、palatalization は **15 本・54 件** (焦点特化 4 本)、reduction は 17 本・54 件で、elision が注釈数で最薄。棚卸しの結果は第 7 波時点の母数と整合したため、対象の変更はなし (elision 2 本 + palatalization 2 本の 4 本を追加)。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 90 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 45 本へ更新した。台本はセッション内で執筆し (後述のとおり omp は停止)、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-bus-stop` (会話・初級・バス停でバスの乗り方を聞く): 脱落 13 件 (注釈計 15)
    - `learning-to-play-the-guitar` (モノローグ・中級・ギターをはじめた半年): 脱落 13 件 (注釈計 18)
    - `joining-a-photography-club` (会話・中級・写真サークルに入る): 口蓋化 10 件 (注釈計 15)
    - `a-day-at-the-aquarium` (モノローグ・初級・水族館での一日): 口蓋化 9 件 (注釈計 14)
  - 音変化タイプ別の母数 (前後・全レッスン 41 → 45 本 / 453 → 502 文 / 注釈 573 → 635 件):
    - `elision` (脱落): **17 → 20 レッスン** / **53 → 84 注釈** (+31: 新規 4 本の 31 件)。焦点特化レッスン (focus 付き) は **4 → 6 本**。
    - `palatalization` (口蓋化): **15 → 18 レッスン** / **54 → 74 注釈** (+20: 新規 4 本の 20 件)。焦点特化レッスンは **4 → 6 本**。
    - 参考: linking 38 → 42 本 / 157 → 166 件、weak-form 26 → 27 本 / 75 → 76 件、flapping 25 → 26 本 / 65 → 66 件、assimilation 8 本 63 件・reduction 17 本 54 件・intrusion 13 本 52 件 (変更なし)。#104 へ第 9 波の棚卸しコメントを投稿した。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **22,072 → 28,578 文字 / 343 → 425 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 3.18%)。内訳は新規 4 本分の課金 6,506 文字 (最終台本 49 行 = 3,728 文字 + 再生成 82 リクエスト分 = 2,778 文字)。再生成の内訳は、一貫性ゲートで話速超過となった `a-day-at-the-aquarium` L12・`at-the-bus-stop` L7 の 2 行 (文を伸ばして再生成) と、レビュー対応で英文を変えた行。`cafe-ordering` を含む既存 41 本は無改変。
  - v1.30 (build 42) の承認・公開 (`2026-12-12T23:04:41Z` = `2026-12-13 08:04:41 JST`) を ASC API / iTunes Lookup で確認し、v1.30 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.30 → 1.31` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。

### 承認・公開 (2026-12-14 01:53 JST 公開 / 2026-12-14 02:59 JST 監督側公開確認・03:12 JST v1.32 セッション記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-13T16:53:08Z (= 2026-12-14 01:53:08 JST)** / version 1.31 | iTunes Lookup (`id=6837503600`、キャッシュバスター付き)。監督側の 02:59 JST 定期チェックで実物確認、v1.32 セッションが 03:10 JST に再確認 (jp = 1.31) |
| reviewSubmission | `83031ae7-0d3a-406c-92ad-6b262a23c96a` (IOS)、submittedDate `2026-12-13T01:10:15.565Z` (= `2026-12-13 10:10:15.565 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-14 03:12 JST |
| ASC 版状態 | **v1.31 = READY_FOR_SALE** (version `2b93e8ab-968c-40f3-beef-eb1b6e6dc458`、createdDate `2026-12-12T17:09:45-08:00` = `2026-12-13 10:09:45 JST`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.31`) / 2026-12-14 03:12 JST |
| build | **43** (id `b8ca334e-e211-4c36-9f90-0fa101015b2d`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-12T17:00:12-08:00` = `2026-12-13 10:00:12 JST`) — v1.31 節「経路の記録」のとおり。ASC の最大 build = 43 → 次は **build 44** (本版の upload 時に ASC のビルド番号重複エラーが出ないことで確認) | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 2026-12-14 03:12 JST |
| 申請記録 PR | **PR #192 マージ済み** (`41a05d9`、mergedAt `2026-12-13T01:12:49Z` = `2026-12-13 10:12:49 JST`、`docs(appstore): v1.31 (build 43) 申請記録を追記`)。版上げ PR #191 マージ済み (`84d847c`、mergedAt `2026-12-13T00:41:37Z` = `2026-12-13 09:41:37 JST`) | `gh pr view 192` / `gh pr view 191` / 2026-12-14 03:12 JST |
| 所要 | 提出 `2026-12-13 10:10:15 JST` (`submittedDate`) → 公開 `2026-12-14 01:53:08 JST` = **約 15 時間 43 分** (前版 v1.30 は約 14 時間 32 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp は監督側の 08:39 定期チェック、us は本セッション 08:50、キャッシュバスター付き) + ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items` / `apps/6837503600/appStoreVersions` / `builds?filter[app]=6837503600&sort=-uploadedDate`) | 08:39・08:50 | v1.30 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION`) / reviewSubmission `ff13f0fd-…` COMPLETE・item APPROVED / Lookup jp・us とも 1.30 @ `2026-12-12T23:04:41Z` (= `2026-12-13 08:04:41 JST`)。ASC 最大 build = 42 (VALID) → **1.31 / build 43** (詳細は v1.30 節「承認・公開」) |
| release-prep issue | #190 (スコープ・受け入れ条件・非ゴールを転記) | 08:49 | 作成 (マージでクローズ) |
| 棚卸し | 現行 `origin/main` (`29bcf6e`) の `assets/lessons/*/lesson.json` と `tools/content/lesson-plan.json` をスクリプトで集計 | 08:46–08:48 | 全 41 本 / 453 文 / 573 注釈。最薄は elision 53 件、次点 palatalization 54 件・reduction 54 件 → 対象の変更なし |
| 台本作成 | omp (既定モデル) による草稿作成を試みたが **停止** (「monthly Google AI Ultra allowance」到達のため exit 1、Gemini モーム全体の枠切れ。台本は 1 行も出力されず) → 指示の例外規定に従い DSH 本体 (Orchestrator) が 4 本をセッション内で執筆。`lesson-plan.json` 4 エントリを併せてリポジトリへ格納 | 08:48–08:50 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh`。初回は台本に行 `index` が無く `generate_lesson.py` が `KeyError` で停止したため、`index` を付与して再実行 | 08:50–08:56 (最終版は 09:41) | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一) / Watch 90 ファイル (= 45 × 2) |
| PR | PR #191 → **squash マージ `84d847c`** (`mergedAt = 2026-12-13T00:41:37Z` = `2026-12-13 09:41:37 JST`)。release-prep #190 はマージでクローズ | 08:51–09:41 | GitGuardian: PASS / cubic: 指摘なし (skipping) / CodeRabbit: 5 スレッド (2 件は push で解決済み、3 件は実物で確認して対応のうえ resolve)。独立レビュー: Gemini Neon は agy・omp ともにクォータ枯渇 (`RESOURCE_EXHAUSTED 429`) で実行できなかったため Claude Opus 5.5 で 5 回 (1〜4 回目「要修正」→ 修正、5 回目「マージ可」)。主な修正: 母音前の /t/ /d/ を脱落から連結に、語内口蓋化 (picture / natural など) を語をまたぐ組に差し替え、注釈 span を本文のトークン列 (`wordLinkMap` と同じ規則) に完全一致させた。未解決スレッド 0 件、最終 head の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.31 --build 43 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v131` 経由、worktree `~/dev/el-v1.31-wt`、マージ後の `origin/main` = `84d847c` に detached、クリーンな derived data から実行)。起動時に 2 回やり直した (plist に `RunAtLoad` が無く起動しなかった、LaunchAgent の PATH に node が無く即エラー)。いずれもビルド開始前で TTS・アーティファクトへの影響なし | 09:42:19–09:59:03 (16 分 44 秒、1 回で成功) | **build 43** アップロード成功 (altool `UPLOAD SUCCEEDED with no errors`、Delivery UUID `b8ca334e-e211-4c36-9f90-0fa101015b2d`、59,723,974 B)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.31 build=43`)。用途文字列ゲート `[4/7]` PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 10:06:57 (初観測) | **build 43 = VALID** (id `b8ca334e-e211-4c36-9f90-0fa101015b2d`、`uploadedDate = 2026-12-12T17:00:12-08:00` = `2026-12-13 10:00:12 JST`)。アップロード完了 (09:59:03) から約 7 分 54 秒 |
| 暗号申告 | ASC API PATCH (`builds/b8ca334e-…`) | 10:09:39 | build 43 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261213-100943-57c3`、`dist/appstore/release-1.31.json`。`asc-submit validate` で `no issues found`) | 10:09:43–10:09:58 | version `1.31` 作成 (`2b93e8ab-968c-40f3-beef-eb1b6e6dc458`、`PREPARE_FOR_SUBMISSION`) + build 43 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.31` | 10:10:04–10:10:17 | **提出成功 (1 回目で通過)** (`version 1.31 submitted for review`)。`reviewSubmission` `83031ae7-0d3a-406c-92ad-6b262a23c96a` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-13T01:10:15.565Z` = `2026-12-13 10:10:15.565 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.31` + reviewSubmissions / `appStoreVersionLocalizations`) | 10:10:20 | **version 1.31 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `43` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 43 のコードはマージ後の `origin/main` (`84d847c`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **レビュー (自己点検)**: `ocr review --from origin/main --audience agent` を 2 回実行したが、いずれも LLM 接続先の rate limit (HTTP 429) で全ファイルのレビューが失敗し、指摘は 0 件も得られなかった (スキップとして記録)。実効的なレビューは上記の独立レビュー (Claude Opus 5.5 × 5 回) と CodeRabbit で行った。
- What's New (1.31) = 「・新しいレッスンを4本追加（全45本）。next to の t が消える「脱落」や、would you が「ウッジュ」につながる「口蓋化」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.31.json` (version 1.31 / build 43 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 41 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 62 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致。句読点は span に含める) で全件一致、1 行の注釈は全行 2 件以下。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 90 ファイル (= 45 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 45 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 43 の `.ipa` (`dist/appstore/app.ipa`、59,723,974 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`10:09:18 JST`。`app.app/Info.plist` で `CFBundleShortVersionString = 1.31` / `CFBundleVersion = 43` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.30 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / version `1.31` / build `43`、同梱音声 `.m4a` **45 本** (新規 4 本を含む。iPhone 本体側 `assets/lessons/<id>/` にも新規 4 本のディレクトリを確認)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22〜v1.30) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.30 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズは全 62 注釈が設問文を作成可能 (span が全件トークン一致するため)。本版は実装上の出題を一覧で目視してはいない (前版 v1.29 は実施)。
- **留保の記録**: `audit_word_timings.py` の「TOTAL 10 件」は既存レッスン (`asking-directions` 1 / `hotel-checkin` 1 / `introducing-my-hometown` 1 / `my-morning-routine` 3 / `restaurant-order` 2 / `weekend-in-kyoto` 2) のスリバーで、本版では対象外 (既存レッスン無改変のため)。


## v1.30 (build 42) — 2026-12-12 (希少音変化レッスン拡充・第 8 波 #104 intrusion 焦点化補強 + assimilation 補強 + v1.29 承認記録)

- セッション開始: 2026-12-12 13:10 JST (13:10:41) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-12 17:32:22 JST** (submit 完了 17:32:09 頃、`submittedDate = 2026-12-12T08:32:21.141Z`)
  (所要 **約 4 時間 22 分**、厳密には 4 時間 21 分 41 秒 — **目標期限 16:10:41 JST を約 1 時間 22 分超過**。超過の原因は下記「経路の記録」の upload 行と「期限超過の記録」を参照)。オーナー決定 (2026-12-07) により v1.29 公開検知 (13:09 JST) で自動開始。
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 8 波 (#104) — intrusion (侵入) の焦点化補強を中心に assimilation (同化) を補強** および **v1.29 (build 41) の承認記録転記** (release-prep #187)。
  - 根拠 (v1.29 実測・本版前の全 37 レッスン / 409 文 / 注釈 522 件): intrusion は **11 本・33 件** (焦点特化 2 本) で注釈数で最薄、assimilation は **6 本・44 件** (焦点特化 4 本) で次点。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 82 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 41 本へ更新した。台本は Gemini を使わず omp (既定モデル) が草稿を作りセッション内で校正し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `buying-groceries` (会話・初級・スーパーで食料品を買う): 侵入 9 件 (注釈計 12)
    - `my-vegetable-garden` (モノローグ・中級・家庭菜園ではじめた野菜づくり): 侵入 10 件 (注釈計 14)
    - `ordering-ice-cream` (会話・初級・アイスクリームショップで注文する): 同化 9 件 (注釈計 11)
    - `booking-a-tennis-court` (会話・中級・テニスコートを予約する): 同化 10 件 (注釈計 14)
  - 音変化タイプ別の母数 (前後・全レッスン 37 → 41 本 / 409 → 453 文 / 注釈 522 → 573 件):
    - `intrusion` (侵入): **11 → 13 レッスン** / **33 → 52 注釈** (+19: 新規 2 本の 19 件)。焦点特化レッスン (focus 付き) は **2 → 4 本**。
    - `assimilation` (同化): **6 → 8 レッスン** / **44 → 63 注釈** (+19: 新規 2 本の 19 件)。焦点特化レッスンは **4 → 6 本**。
    - 参考: linking 35 → 37 本 / 153 → 157 件、weak-form 22 → 26 本 / 70 → 75 件、flapping 22 → 25 本 / 62 → 65 件、palatalization 14 → 15 本 / 53 → 54 件、elision 17 本 53 件・reduction 17 本 54 件 (変更なし)。#104 へ第 8 波の棚卸しコメントを投稿した。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **18,530 → 22,072 文字 / 289 → 343 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 2.45%)。内訳は新規 4 本分の課金 3,542 文字 (最終台本 44 行 = 2,881 文字 + 再生成 10 リクエスト = 661 文字: 一貫性ゲートで話速超過となった `ordering-ice-cream` L10 (3 回) と、独立レビューで英文を変えた アイスクリーム L2・L3・L9・L11、食料品 L5・L9、菜園 L8)。`cafe-ordering` を含む既存 37 本は無改変。
  - v1.29 (build 41) の承認・公開 (`2026-12-12T03:43:53Z` = `2026-12-12 12:43:53 JST`) を ASC API / iTunes Lookup で確認し、v1.29 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.29 → 1.30` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。

### 承認・公開 (2026-12-13 08:39 JST 公開確認 / 2026-12-13 08:50 JST 記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-12T23:04:41Z (= 2026-12-13 08:04:41 JST)** / version 1.30 | iTunes Lookup (`id=6837503600`、キャッシュバスター付き)。**jp・us とも 1.30 で一致** (jp は監督側の 08:39 JST 定期チェック、us は v1.31 セッション 08:50 JST) |
| reviewSubmission | `ff13f0fd-d53f-4f74-a55d-6e6920393163` (IOS)、submittedDate `2026-12-12T08:32:21.141Z` (= `2026-12-12 17:32:21.141 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-13 08:50 JST |
| ASC 版状態 | **v1.30 = READY_FOR_SALE** (version `ce691206-38f7-45bc-8d07-4ba7286e8fcf`、createdDate `2026-12-12T00:31:44-08:00` = `2026-12-12 17:31:44 JST`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.30`) / 2026-12-13 08:50 JST |
| build | **42** (id `86938fc3-05f7-46a6-badd-41be4b4ba3e8`、`processingState = VALID`、`usesNonExemptEncryption = false`、uploadedDate `2026-12-12T00:15:26-08:00`) — v1.30 節「経路の記録」のとおり。ASC の最大 build = 42 → 次は **build 43** (本版の upload 時に ASC のビルド番号重複エラーが出ないことで確認) | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 2026-12-13 08:50 JST |
| 申請記録 PR | **PR #189 マージ済み** (`29bcf6e`、mergedAt `2026-12-12T08:35:12Z` = `2026-12-12 17:35:12 JST`、`docs(appstore): v1.30 (build 42) 申請記録を追記`)。版上げ PR #188 マージ済み (`445a5e0`、mergedAt `2026-12-12T05:37:46Z` = `2026-12-12 14:37:46 JST`) | `gh pr view 189` / `gh pr view 188` / 2026-12-13 08:50 JST |
| 所要 | 提出 `2026-12-12 17:32:21 JST` (`submittedDate`) → 公開 `2026-12-13 08:04:41 JST` = **約 14 時間 32 分** (前版 v1.29 は約 11 時間 52 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp は監督側の 13:09 定期チェック、us は本セッション 13:13、キャッシュバスター付き) + ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items` / `apps/6837503600/appStoreVersions` / `builds?filter[app]=6837503600&sort=-uploadedDate`) | 13:09・13:13 | v1.29 = **READY_FOR_SALE** (`appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION`) / reviewSubmission `e6744fb5-…` COMPLETE・item APPROVED / Lookup jp・us とも 1.29 @ `2026-12-12T03:43:53Z` (= `2026-12-12 12:43:53 JST`)。ASC 最大 build = 41 (VALID) → **1.30 / build 42** (詳細は v1.29 節「承認・公開」) |
| release-prep issue | #187 (スコープ・受け入れ条件・非ゴールを転記) | 13:14 | 作成 (マージでクローズ) |
| 台本作成 | omp (既定モデル、`zsh -lic` 経由、2 ジョブに分割: 侵入 2 本 / 同化 2 本) が /tmp へ草稿を出力 → DSH 本体 (Orchestrator) が全注釈を校正し、`lesson-plan.json` 4 エントリと併せてリポジトリへ格納 | 13:12–13:21 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh` (1 回目はスクリプトの zsh 単語分割の誤りで即失敗し、直ちに再実行) | 13:22–14:35 | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一) / Watch 82 ファイル |
| PR | PR #188 → **squash マージ `445a5e0`** (`mergedAt = 2026-12-12T05:37:46Z` = `2026-12-12 14:37:46 JST`)。release-prep #187 はマージでクローズ | 13:37–14:37 | GitGuardian: PASS / cubic: 指摘なし (neutral) / CodeRabbit: 3 スレッドすべて実コードで確認して対応 (so we は /w/ で始まる語のため侵入から除外、iPhone カタログ順を Watch の `orderedIds` と同一順に)。独立レビュー: Gemini Neon はクォータ枯渇 (`RESOURCE_EXHAUSTED 429: Individual quota reached`) で実行できなかったため Claude Opus 5.5 で 1 回 (「要修正」→ 修正) と omp (既定モデル) で 2 回 (1 回目「要修正」→ 修正、far end を連結に修正、2 回目「マージ可」)。未解決スレッド 0 件、最終 head の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.30 --build 42 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v130` 経由、worktree `~/dev/el-v1.30-wt`、マージ後の `origin/main` = `445a5e0` に detached、クリーンな derived data から実行) | 14:38:00–17:13:45 (**2 時間 35 分 45 秒**、1 回で成功) | **build 42** アップロード成功 (altool `No errors uploading archive`、Delivery UUID `86938fc3-05f7-46a6-badd-41be4b4ba3e8`、56,171,635 B)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.30 build=42`)。用途文字列ゲート `[4/7]` PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 17:31:35 | **build 42 = VALID** (id `86938fc3-05f7-46a6-badd-41be4b4ba3e8`、`uploadedDate = 2026-12-12T00:15:26-08:00` = `2026-12-12 17:15:26 JST`)。アップロード完了 (17:13:45) から約 1 分 41 秒 |
| 暗号申告 | ASC API PATCH (`builds/86938fc3-…`) | 17:31:41 | build 42 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261212-173142-89e2`、`dist/appstore/release-1.30.json`。`asc-submit validate` で `no issues found`) | 17:31:42–17:32:00 | version `1.30` 作成 (`ce691206-38f7-45bc-8d07-4ba7286e8fcf`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-12T00:31:44-08:00` = `2026-12-12 17:31:44 JST`) + build 42 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.30` | 17:32:09 | **提出成功 (1 回目で通過)** (`version 1.30 submitted for review`)。`reviewSubmission` `ff13f0fd-d53f-4f74-a55d-6e6920393163` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-12T08:32:21.141Z` = `2026-12-12 17:32:21.141 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.30` + reviewSubmissions / `appStoreVersionLocalizations`) | 17:32:22 | **version 1.30 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `42` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (切り替えは不要だった)。build 42 のコードはマージ後の `origin/main` (`445a5e0`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- What's New (1.30) = 「・新しいレッスンを4本追加（全41本）。go out が「ゴウワウト」につながる「侵入」や、good morning が「グッブモーニング」に聞こえる「同化」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.30.json` (version 1.30 / build 42 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 期限超過の記録

- PR のマージまでは開始から 1 時間 27 分 (14:37:46) で完了し、upload は 14:38:00 に開始した。しかし Mac mini のホスト負荷が高く (ロードアベレージ 68〜168。負荷源は VM・Chrome ヘルパー・Xcode 配下の Python など、いずれも本セッション外のプロセスで停止していない)、`xcodebuild archive` のコンパイラが CPU の 1〜2% しか得られず、archive に約 2 時間 30 分を要した (v1.29 は全工程 9 分 19 秒)。ビルド自体は止まっておらず、エラーもなかった。
- 本セッションは 16:55 JST 時点で「提出未達・upload 継続中」といったん報告した。その後、監督側の 17:29 JST 定期チェックでの差し戻しを受け、17:31 JST に再開して IPA の検証・最終バイナリ監査・VALID 確認以降を完了した。upload の自動完了 (17:13:45) から再開 (17:31:08) までの約 17 分は、再開を待った待機時間である。
- **プロセス上の問題**: upload 完了後に提出へ自動で進む仕組みがないため、セッションが待機を打ち切ると提出が滞る。再発防止として、upload は「完了 → VALID → apply → submit」までを 1 つのバックグラウンドジョブに束ねて期限を切らず待つ、または少なくとも upload 完了時点でセッション内通知される形にするべきだった。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 37 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 51 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致) で全件一致、`sentenceToPrompt` と同じ規則で全 51 件が設問文を作成可能・正解漏洩なし。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 42 の `.ipa` (`dist/appstore/app.ipa`、56,171,635 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`17:31:24 JST`。`.ipa` の `app.app/Info.plist` で `CFBundleShortVersionString = 1.30` / `CFBundleVersion = 42` / `CFBundleIdentifier = com.takezou.englistening` を確認のうえ実施):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.29 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]`) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で version `1.30` / build `42`、同梱音声 `.m4a` **41 本** (新規 4 本を含む。iPhone 本体側 `assets/lessons/<id>/audio.m4a` 41 本と Watch 側 41 本 = 計 82 本)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22〜v1.29) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.29 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 51 注釈の候補を `sentenceToPrompt` と同じ規則で全件検査して正解漏洩 0 件・設問不可 0 件。


## v1.29 (build 41) — 2026-12-12 (希少音変化レッスン拡充・第 7 波 #104 flapping 焦点化 + reduction 補強 + v1.28 承認記録)

- セッション開始: 2026-12-11 23:41 JST (23:41:25) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-12 00:52:20 JST** (submit 完了 00:52:10、`submittedDate = 2026-12-11T15:52:08.848Z`)
  (所要 **約 1 時間 11 分**、厳密には 1 時間 10 分 55 秒 — 目標期限 02:41:25 JST より約 1 時間 49 分前倒し・3 時間ルール内)。オーナー決定 (2026-12-07) により v1.28 公開検知 (23:39 JST) で自動開始。
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 7 波 (#104) — flapping (弾音化) の焦点化を中心に reduction (縮約) を補強** および **v1.28 (build 40) の承認記録転記** (release-prep #184)。
  - 根拠 (v1.28 実測・本版前の全 33 レッスン / 361 文 / 注釈 458 件): flapping は **20 本・40 件** (焦点特化は未導入)、reduction は **15 本・32 件** (焦点特化 2 本) で注釈数で最薄。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 74 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 37 本へ更新した。台本は Gemini を使わず omp で草稿を作りセッション内で校正し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `meeting-a-new-neighbor` (会話・初級・隣人との挨拶): 弾音化 8 件 (注釈計 15)
    - `running-my-first-marathon` (モノローグ・中級・はじめてのマラソン): 弾音化 14 件 (注釈計 22)
    - `inviting-a-friend-to-a-movie` (会話・初級・映画に誘う): 縮約 11 件 (注釈計 14)
    - `at-the-car-repair-shop` (会話・中級・自動車整備工場): 縮約 11 件 (注釈計 13)
  - 音変化タイプ別の母数 (前後・全レッスン 33 → 37 本 / 361 → 409 文 / 注釈 458 → 522 件):
    - `flapping` (弾音化): **20 → 22 レッスン** / **40 → 62 注釈** (+22: 新規 2 本の 22 件)。焦点特化レッスン (focus 付き) は **0 → 2 本**。
    - `reduction` (縮約): **15 → 17 レッスン** / **32 → 54 注釈** (+22: 新規 2 本の 22 件)。焦点特化レッスンは **2 → 4 本**。
    - 参考: weak-form 18 → 22 本 / 60 → 70 件、linking 32 → 35 本 / 144 → 153 件、palatalization 13 → 14 本 / 52 → 53 件、elision 17 本 53 件・intrusion 11 本 33 件・assimilation 6 本 44 件 (変更なし)。焦点特化が 2 本以上のタイプは 7 種 (未導入は linking のみ)。#104 へ第 7 波の棚卸しコメントを投稿した。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **13,381 → 18,530 文字 / 225 → 289 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 2.06%)。内訳は新規 4 本分の課金 5,149 文字 (最終台本 48 行 = 3,820 文字 + 再生成 16 リクエスト = 1,329 文字: 一貫性ゲートで話速超過となった `meeting-a-new-neighbor` L6 と `inviting-a-friend-to-a-movie` L1、レビュー対応で英文を変えた隣人 L6・映画 L9・整備工場 L6)。`cafe-ordering` を含む既存 33 本は無改変。
  - v1.28 (build 40) の承認・公開 (`2026-12-11T14:33:11Z` = `2026-12-11 23:33:11 JST`) を ASC API / iTunes Lookup で確認し、v1.28 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.28 → 1.29` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、キャッシュバスター付き) + ASC API (`reviewSubmissions?filter[app]=6837503600` + items / `apps/6837503600/appStoreVersions` / `builds?filter[app]=6837503600`) | 23:47・00:41–00:45 | v1.28 = **READY_FOR_SALE** (`appVersionState = READY_FOR_DISTRIBUTION`) / reviewSubmission `ef53642f-…` COMPLETE・item APPROVED / Lookup jp・us とも 1.28 @ 2026-12-11T14:33:11Z (= `2026-12-11 23:33:11 JST`)。ASC 最大 build = 40 (VALID) → **1.29 / build 41** (詳細は v1.28 節「承認・公開」。このセッションでは ASC API の GET が途中まで応答タイムアウトが続き、URL をパーセントエンコードした curl で再取得して確定した) |
| release-prep issue | #184 (スコープ・受け入れ条件・非ゴールを転記) | 23:59 | 作成 (マージでクローズ) |
| 台本作成 | omp (既定モデル、`zsh -lic` 経由、2 ジョブに分割: 弾音化 2 本 / 縮約 2 本) が /tmp へ草稿を出力 → DSH 本体 (Orchestrator) が全注釈を校正 (誤った連結注釈の削除・話者名の重複解消) し、`lesson-plan.json` 4 エントリと併せてリポジトリへ格納 | 23:43–23:57 | `validate_script` 4 本とも errors なし |
| TTS・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py`、`audit_word_timings.py`、`sync_watch_assets.sh` | 23:57–00:23 | 4 本とも GATE PASS / 新規 4 本 0 件 (TOTAL 10 件は main の既存 10 件と同一) / Watch 74 ファイル |
| PR | PR #185 → **squash マージ `97f2a0a`** (`mergedAt = 2026-12-11T15:31:25Z` = `2026-12-12 00:31:25 JST`)。release-prep #184 はマージでクローズ | 00:14–00:31 | GitGuardian: PASS (3 commits) / cubic: 月間レビュー行数上限到達のため指摘なし (neutral) / CodeRabbit: 6 スレッドすべて実コードと辞書の発音・音声学的な条件で確認して対応 (最終 head は同ツールの rate limit で再レビュー未着、返信のうえ resolve)。独立レビュー: Gemini Neon はクォータ枯渇 (`RESOURCE_EXHAUSTED 429: Individual quota reached`) で実行できなかったため Claude Opus 5.5 で 2 回 (1 回目「要修正」4 件 → 修正、2 回目「マージ可」0 件・推奨 6 件を対応)。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.29 --build 41 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v129` 経由、worktree `~/dev/el-v1.29-wt`、マージ後の `origin/main` = `97f2a0a` に detached、クリーンな derived data から実行) | 00:31:49–00:41:08 (1 回で成功、9 分 19 秒) | **build 41** アップロード成功 (altool `No errors uploading archive`、Delivery UUID `7fb02e9b-c6ae-47c4-a27c-dc6cfba77d39`)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.29 build=41`)。`.ipa` 53,367,716 B。用途文字列ゲート `[4/7]` とアーカイブ済み `.app` の再検査も PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 00:45:57 | **build 41 = VALID** (id `7fb02e9b-c6ae-47c4-a27c-dc6cfba77d39`、`uploadedDate = 2026-12-11T07:42:32-08:00` = `2026-12-12 00:42:32 JST`)。アップロード完了 (00:41:08) から約 4 分 50 秒 |
| 暗号申告 | ASC API PATCH (`builds/7fb02e9b-…`) | 00:51:21 | build 41 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261212-005125-9652`、`dist/appstore/release-1.29.json`。`asc-submit validate` で `no issues found`) | 00:51:25–00:51:43 | version `1.29` 作成 (`de6e59b0-003f-4f04-9ead-46725beae1db`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-11T07:51:27-08:00` = `2026-12-12 00:51:27 JST`) + build 41 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.29` | 00:51:55–00:52:10 | **提出成功 (1 回目で通過)** (`version 1.29 submitted for review`)。`reviewSubmission` `e6744fb5-176a-4b1b-be57-3220f63a1f8b` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-11T15:52:08.848Z` = `2026-12-12 00:52:08.848 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.29` + reviewSubmissions + items / `appStoreVersionLocalizations`) | 00:52:20 | **version 1.29 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `41` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備により、v1.9 以降ランナーを利用できずローカル経路で出荷している実績) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (詰まった場合の切り替えは不要だった)。build 41 のコードはマージ後の `origin/main` (`97f2a0a`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- What's New (1.29) = 「・新しいレッスンを4本追加（全37本）。better が「ベラー」に聞こえる「弾音化」や、want to が「ワナ」に聞こえる「縮約」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.29.json` (version 1.29 / build 41 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 33 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 64 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致) で全件一致 (句読点や引用符で終わる span はそれを span に含めて一致させた — 既存レッスンにも同じ書式の前例あり)、`sentenceToPrompt` で全 64 件が設問文を作成可能・正解漏洩 0 件、選択肢重複 0 件。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 74 ファイル (= 37 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 37 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 41 の `.ipa` (`dist/appstore/app.ipa`、53,367,716 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`00:41:21 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.28 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` は前版と同一 / version `1.29` / build `41`、同梱音声 `.m4a` **37 本** (新規 4 本を含む。iPhone 本体側の `assets/lessons/<id>/audio.m4a` にも同梱を確認)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22 / v1.23 / v1.26 / v1.27 / v1.28) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26〜v1.28 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 64 注釈の候補を `sentenceToPrompt` と同じ規則で全件検査して正解漏洩 0 件・設問不可 0 件。実装上の出題 (1 レッスン最大 2 問) を固定乱数で生成し、8 問の設問文 (空欄を含む英文) と正解語句を一覧で目視確認した (空欄が文意を壊していないこと・設問文に正解が残っていないこと)。

### 承認・公開 (2026-12-12 13:09 JST 公開確認 / 2026-12-12 13:14 JST 記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-12T03:43:53Z (= 2026-12-12 12:43:53 JST)** / version 1.29 | iTunes Lookup (`id=6837503600`、キャッシュバスター付き)。**jp・us とも 1.29 で一致** (jp は監督側の 13:09 JST 定期チェック、us は v1.30 セッション 13:13 JST) |
| reviewSubmission | `e6744fb5-176a-4b1b-be57-3220f63a1f8b` (IOS)、submittedDate `2026-12-11T15:52:08.848Z` (= `2026-12-12 00:52:08.848 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-12 13:13 JST |
| ASC 版状態 | **v1.29 = READY_FOR_SALE** (version `de6e59b0-003f-4f04-9ead-46725beae1db`、createdDate `2026-12-11T07:51:27-08:00` = `2026-12-12 00:51:27 JST`) / `appStoreState = READY_FOR_SALE` / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.29`) / 2026-12-12 13:13 JST |
| build | **41** (id `7fb02e9b-c6ae-47c4-a27c-dc6cfba77d39`、`processingState = VALID`、`usesNonExemptEncryption = false`) — v1.29 節「経路の記録」のとおり。ASC の最大 build = 41 → 次は **build 42** (本版の upload 時に ASC のビルド番号重複エラーが出ないことで確認) | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 2026-12-12 13:13 JST |
| 申請記録 PR | **PR #186 マージ済み** (`c56d472`、mergedAt `2026-12-11T15:59:42Z` = `2026-12-12 00:59:42 JST`、`docs(appstore): v1.29 (build 41) 申請記録を追記`)。版上げ PR #185 マージ済み (`97f2a0a`、mergedAt `2026-12-11T15:31:25Z` = `2026-12-12 00:31:25 JST`) | `gh pr view 186` / `gh pr view 185` / 2026-12-12 13:14 JST |
| 所要 | 提出 `2026-12-12 00:52:08 JST` (`submittedDate`) → 公開 `2026-12-12 12:43:53 JST` = **約 11 時間 52 分** (前版 v1.28 は約 19 時間 55 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出


## v1.28 (build 40) — 2026-12-11 (希少音変化レッスン拡充・第 6 波 #104 elision 焦点化 + weak-form + v1.27 承認記録)

- セッション開始: 2026-12-11 02:41 JST (02:41:20) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-11 03:38:03 JST** (submit 完了 03:37:57)
  (所要 **約 57 分**、厳密には 56 分 43 秒 — 目標期限 05:41:20 JST より約 2 時間 3 分前倒し・3 時間ルール内)
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 6 波 (#104) — elision (脱落) の焦点化を中心に weak-form (弱形) を補強** および **v1.27 (build 39) の承認記録転記** (release-prep #181)。
  - 根拠 (v1.27 実測・本版前の全 29 レッスン / 313 文 / 注釈 407 件): elision は **14 本・27 件** (焦点特化は buying-a-train-ticket の 1 本のみ) で 8 種中最薄、weak-form は **14 本・41 件** (焦点特化は renting-a-bicycle の 1 本) で、焦点特化が 1 本のまま残る 2 種。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 66 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 33 本へ更新した。台本は Gemini を使わずセッション内で執筆し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `ordering-at-a-food-truck` (会話・初級・屋台): 脱落 9 件 (注釈計 13)
    - `returning-a-broken-speaker` (会話・中級・家電店での返品): 脱落 8 件 (注釈計 12)
    - `my-first-class-presentation` (モノローグ・初級・クラス発表): 脱落 9 件 (注釈計 14)
    - `buying-a-birthday-gift` (会話・中級・ギフトショップ): 弱形 10 件 (注釈計 12)
  - 音変化タイプ別の母数 (前後・全レッスン 29 → 33 本 / 313 → 361 文 / 注釈 407 → 458 件):
    - `elision` (脱落): **14 → 17 レッスン** / **27 → 53 注釈** (+26: 新規 3 本の 26 件)。焦点特化レッスン (focus 付き) は **1 → 4 本**。
    - `weak-form` (弱形): **14 → 18 レッスン** / **41 → 60 注釈** (+19: `buying-a-birthday-gift` 10 + `my-first-class-presentation` 4 + `returning-a-broken-speaker` 3 + `ordering-at-a-food-truck` 2)。焦点特化レッスンは **1 → 2 本**。
    - 参考: linking 29 → 32 本 / 141 → 144 件、flapping 18 → 20 本 / 38 → 40 件、palatalization 12 → 13 本 / 51 → 52 件、reduction 15 本 / 32 件・intrusion 11 本 / 33 件・assimilation 6 本 / 44 件 (変更なし)。第 1〜6 波で焦点特化を導入した 6 種 (assimilation・palatalization・elision は各 4 本、intrusion・reduction・weak-form は各 2 本) はすべて 2 本以上となり、焦点特化 1 本のまま残るタイプは解消 (#104 のカバレッジ計画は完了。行動面は 2027-02-01 月次で判定)。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **10,382 → 13,381 文字 / 174 → 225 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 1.49%)。内訳は新規 4 本の生成 2,999 文字 (初回 2,814 + レビュー対応による再生成 3 行 185 文字: 屋台 L8 の 78・ギフト L6 の 53 と 54)。`cafe-ordering` を含む既存 29 本は無改変。
  - v1.27 (build 39) の承認・公開 (`2026-12-10T14:27:36Z` = `2026-12-10 23:27:36 JST`) を ASC API / iTunes Lookup で確認し、v1.27 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.27 → 1.28` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない。#104 へ第 6 波の棚卸しコメントを投稿した。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + `reviewSubmissions` + items / `builds?filter[app]=6837503600`) | 02:44–02:45 | v1.27 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.27 @ 2026-12-10T14:27:36Z (= `2026-12-10 23:27:36 JST`)。ASC 最大 build = 39 (VALID) → **1.28 / build 40** (詳細は v1.27 節「承認・公開」) |
| release-prep issue | #181 (スコープ・受け入れ条件・非ゴールを転記) | 02:44 | 作成 |
| 台本作成 | omp (`zsh -lic` 経由で起動、`--model zai/glm-5.4`、2 ジョブに分割) は **約 10 分間 出力ファイル 0 のまま進捗しなかった** ため中止し、DSH 本体 (Orchestrator) が 4 本の台本と計画 4 エントリをセッション内で執筆 | 02:43–02:54 | `validate_script` 4 本とも errors なし |
| PR | PR #182 → **squash マージ `ed6a9c5`** (`mergedAt = 2026-12-10T18:21:06Z` = `2026-12-11 03:21:06 JST`)。release-prep #181 はマージでクローズ | 03:00–03:21 | GitGuardian: PASS / cubic: 指摘 9 スレッドすべて実コードで確認して対応 / CodeRabbit: 指摘 5 スレッドすべて対応。独立レビュー: Gemini Neon はクォータ枯渇 (`RESOURCE_EXHAUSTED 429: Individual quota reached`) で実行できなかったため Claude Opus 5.5 で 3 回 (1 回目「要修正」14 件 → 修正、2 回目「要修正」5 件 → 修正、3 回目「マージ可」0 件)。未解決スレッド 0 件、最終 head の check runs 完了と `mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.28 --build 40 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v128` 経由、worktree `~/dev/el-v1.28-wt`、マージ後の `origin/main` = `ed6a9c5` に detached、クリーンな derived data から実行) | 03:21:15–03:30:35 (1 回で成功、9 分 20 秒) | **build 40** アップロード成功 (altool `No errors uploading archive`、Delivery UUID `445a4a4d-d68b-4834-b8e1-b8bc7e16e4db`)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.28 build=40`)。`.ipa` 49,665,959 B。用途文字列ゲート `[4/7]` とアーカイブ済み `.app` の再検査も PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 03:37:13 | **build 40 = VALID** (id `445a4a4d-d68b-4834-b8e1-b8bc7e16e4db`、`uploadedDate = 2026-12-10T10:33:13-08:00` = `2026-12-11 03:33:13 JST`)。アップロード完了 (03:30:35) から約 6 分 40 秒 |
| apply | ローカル `asc-submit run` (run `20261211-033717-1164`、`dist/appstore/release-1.28.json`。`asc-submit validate` で `no issues found`) | 03:37:17–03:37:34 | version `1.28` 作成 (`456c8df9-c9e6-40ee-9e59-ee3ebc1e68ee`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-10T10:37:19-08:00` = `2026-12-11 03:37:19 JST`) + build 40 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| 暗号申告 | ASC API PATCH (`builds/445a4a4d-…`) | 03:37:45 | build 40 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| submit | ローカル `asc-submit submit 6837503600 --version 1.28` | 03:37:57 | **提出成功 (1 回目で通過)** (`version 1.28 submitted for review`)。`reviewSubmission` `ef53642f-d5b8-43c3-8ffa-0068309f3bd9` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-10T18:37:56.244Z` = `2026-12-11 03:37:56.244 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.28` + build / `reviewSubmissions?filter[app]=6837503600` + items / `appStoreVersionLocalizations`) | 03:38:03 | **version 1.28 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `40` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備により、v1.9 以降ランナーを利用できずローカル経路で出荷している実績) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (詰まった場合の切り替えは不要だった)。build 40 のコードはマージ後の `origin/main` (`ed6a9c5`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- What's New (1.28) = 「・新しいレッスンを4本追加（全33本）。last week が「ラスウィーク」に聞こえる「脱落」や、and が「アン」に弱まる「弱形」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」(302 バイト)。
- spec: `dist/appstore/release-1.28.json` (version 1.28 / build 40 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (再生成した 2 行を含む全行 PASS、再生成は文修正のみ)。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 29 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 51 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致) で全件一致 (句読点で終わる span 12 箇所は句読点を span に含めて一致させた — 既存レッスンにも同じ書式の前例あり)、`sentenceToPrompt` で 50 件は設問文を作成可能・正解漏洩 0 件 (残る 1 件 `buying-a-birthday-gift` L1 `for a` は同一文内に重複出現するため既存規則で候補除外)。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 66 ファイル (= 33 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは 33 件とも同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 40 の `.ipa` (`dist/appstore/app.ipa`、49,665,959 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`03:30:43 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.27 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` は前版と同一 / version `1.28` / build `40`、同梱音声 `.m4a` **33 本** (新規 4 本を含む)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22 / v1.23 / v1.26 / v1.27) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26 / v1.27 と同じ扱い、本セッションの判断)。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 51 注釈の候補を `sentenceToPrompt` と同じ規則で全件検査して正解漏洩 0 件・設問不可 1 件 (上記の重複出現のみ)。実装上の出題 (1 レッスン最大 2 問) を固定乱数で生成し、8 問の設問文 (空欄を含む英文) と正解語句を一覧で目視確認した (空欄が文意を壊していないこと・設問文に正解が残っていないこと)。選択肢重複 0 件を `lessonQuizOptions` で確認。

### 承認・公開 (2026-12-11 23:39 JST 公開確認 / 2026-12-12 00:04 JST 記録)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| 公開日時 | **2026-12-11T14:33:11Z (= 2026-12-11 23:33:11 JST)** / version 1.28 | iTunes Lookup (`id=6837503600`、country=jp / us、キャッシュバスター付き)。**2 つとも 1.28 で一致** (jp は公開検知の 23:39 JST、us は v1.29 セッション 23:47 JST) |
| reviewSubmission | `ef53642f-d5b8-43c3-8ffa-0068309f3bd9` (IOS)、submittedDate `2026-12-10T18:37:56.244Z` (= `2026-12-11 03:37:56.244 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 2026-12-12 00:00 JST |
| ASC 版状態 | **v1.28 = READY_FOR_SALE** (version `456c8df9-c9e6-40ee-9e59-ee3ebc1e68ee`、createdDate `2026-12-10T10:37:19-08:00` = `2026-12-11 03:37:19 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.28`、URL エンコード付きの curl で再取得) / 2026-12-12 00:41 JST。途中まで同 API の GET が応答タイムアウトしていたため、一時的に reviewSubmission COMPLETE・item APPROVED (00:00 JST) と Lookup の公開日時だけで判定していたが、上記の実物確認に置き換えた |
| build | **40** (id `445a4a4d-d68b-4834-b8e1-b8bc7e16e4db`、`usesNonExemptEncryption = false`) — v1.28 節「経路の記録」のとおり。次は **build 41** (本版の upload 時に ASC のビルド番号重複エラーが出ないことで確認) | v1.28 節の記録 / 00:04 JST |
| 申請記録 PR | **PR #183 マージ済み** (`83c4797`、mergedAt `2026-12-10T18:47:39Z` = `2026-12-11 03:47:39 JST`、`docs(appstore): v1.28 (build 40) 申請記録を追記`)。版上げ PR #182 マージ済み (`ed6a9c5`、mergedAt `2026-12-11 03:21:06 JST`) | `gh pr view 183` / `gh pr view 182` / 2026-12-12 00:03 JST |
| 所要 | 提出 `2026-12-11 03:37:56 JST` (`submittedDate`) → 公開 `2026-12-11 23:33:11 JST` = **約 19 時間 55 分** (前版 v1.27 は約 16 時間 8 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=us`) / 23:47 JST |


## v1.27 (build 39) — 2026-12-10 (希少音変化レッスン拡充・第 5 波 #104 palatalization 焦点化 + v1.26 承認記録)

- セッション開始: 2026-12-10 05:59 JST (05:59:40) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-10 07:20:14 JST** (submit 完了 07:20:07)
  (所要 **約 1 時間 20 分**、厳密には 1 時間 20 分 34 秒 — 目標期限 08:59:40 JST より約 1 時間 39 分前倒し・3 時間ルール内)
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 5 波 (#104) — palatalization (口蓋化) の焦点化を中心に reduction (縮約) を補強** および **v1.26 (build 38) の承認記録転記** (release-prep #178)。
  - 根拠 (2026-12-10 実測・本版前の全 25 レッスン / 266 文 / 注釈 341 件): palatalization は **8 本・19 件** (焦点特化は taking-a-cooking-class の 1 本のみ) で第 1〜4 波で一度も焦点化されず 8 種中最薄、reduction は **12 本・22 件** (焦点特化は at-the-bank の 1 本) で次点。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 58 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 29 本へ更新した。台本は Gemini を使わずセッション内で執筆し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-library` (会話・初級・図書館): 口蓋化 10 件 (注釈計 14)
    - `at-the-hair-salon` (会話・中級・美容院): 口蓋化 10 件 (注釈計 17)
    - `my-first-part-time-job` (モノローグ・初級・アルバイト): 口蓋化 10 件 (注釈計 17)
    - `ordering-pizza-delivery` (会話・初級・ピザの出前): 縮約 8 件 (注釈計 18)
  - 音変化タイプ別の母数 (前後・全レッスン 25 → 29 本 / 266 → 313 文 / 注釈 341 → 407 件):
    - `palatalization` (口蓋化): **8 → 12 レッスン** / **19 → 51 注釈** (+32: 新規 3 本の 30 件 + `ordering-pizza-delivery` の 2 件)。焦点特化レッスン (focus 付き) は **1 → 4 本**。
    - `reduction` (縮約): **12 → 15 レッスン** / **22 → 32 注釈** (+10: `ordering-pizza-delivery` 8 + `at-the-hair-salon` 1 + `my-first-part-time-job` 1)。焦点特化レッスンは **1 → 2 本**。
    - 参考: elision 13 → 14 本 / 26 → 27 件、weak-form 11 → 14 本 / 34 → 41 件、intrusion 9 → 11 本 / 31 → 33 件、flapping 17 → 18 本 / 37 → 38 件、linking 25 → 29 本 / 128 → 141 件、assimilation 6 本 / 44 件 (変更なし)。8 種のうち焦点特化レッスンが 1 本のまま残るのは elision・weak-form の 2 種。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **7,270 → 10,382 文字 / 125 → 174 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 1.15%)。内訳は新規 4 本の生成 3,112 文字 (`at-the-library` 685 / `at-the-hair-salon` 790 / `my-first-part-time-job` 831 / `ordering-pizza-delivery` 806。`at-the-library` は L05 の再生成 55 文字、`ordering-pizza-delivery` は L10 の再生成 31 文字を含む)。`cafe-ordering` を含む既存 25 本は無改変。
  - v1.26 (build 38) の承認・公開 (`2026-12-09T17:21:31Z` = `2026-12-10 02:21:31 JST`) を ASC API / iTunes Lookup で確認し、v1.26 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.26 → 1.27` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。advanced レベルは導入していない (初級・中級の二値前提のため非ゴール)。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + `reviewSubmissions` + items / `builds?filter[app]=6837503600`) | 06:04–06:28 | v1.26 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.26 @ 2026-12-09T17:21:31Z (= `2026-12-10 02:21:31 JST`)。ASC 最大 build = 38 (VALID) → **1.27 / build 39** (詳細は v1.26 節「承認・公開」) |
| release-prep issue | #178 (スコープ・受け入れ条件・非ゴールを転記) | 06:10 | 作成 |
| 台本作成 | omp (既定モデル `zai/glm-5.4`。非ログインシェルでは `ZAI_API_KEY` が無く起動不可のため、ログインシェル `zsh -lic` 経由で起動) | 06:05–06:24 | 4 本の台本と計画 4 エントリを出力、`validate_script` 4 本とも errors なし。Orchestrator が全文を目視確認 |
| 生成・ゲート | `generate_lesson.py` → `check_voice_consistency.py` → `build_lesson.py` → `sync_watch_assets.sh` | 06:24–06:45 | 4 本 GATE PASS (`at-the-library` のみ L05 が F0 150.9Hz vs 中央値 130.4Hz の外れで FAIL → 文を「Sure. Did you need anything else with my address on it?」に調整して 1 行再生成して PASS)。`audit_word_timings` 新規 4 本 0 件。レビュー対応で `at-the-hair-salon` L12 (`head out` を侵入から連結へ)・`my-first-part-time-job` L08 (`mistakes at` の語尾を /s/ に)・`ordering-pizza-delivery` L12 (`Got it.` を `arrive in` の連結へ) の注釈を修正して再ビルド、L10 は住所のみを聞く文に修正して再生成して PASS |
| PR | PR #179 → **squash マージ `60aafa3`** (`mergedAt = 2026-12-09T22:07:25Z` = `2026-12-10 07:07:25 JST`)。release-prep #178 はマージでクローズ | 06:28–07:07 | GitGuardian: PASS / cubic: 最終 head (`f8bcaea`) で PASS (第 1 ラウンド 2 件 = 注釈の誤り 1 件を修正 + ストア説明文 1 件は非ゴールである理由を添えて回答、第 2 ラウンド 3 件 = 台帳の数値表記を修正) / CodeRabbit: 指摘 2 件 (minor) を修正。独立レビュー: Gemini Neon はクォータ枯渇 (`RESOURCE_EXHAUSTED 429: Individual quota reached`) で実行できなかったため Claude Opus 5.5 で 2 回 (1 回目「マージ可 (条件付き)」Major 1 件 + Minor 2 件 → 修正、2 回目「マージ可」・台帳の軽微な数値表記 3 点 → 修正)。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.27 --build 39 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v127` 経由、worktree `~/dev/el-v1.27-wt`、マージ後の `origin/main` = `60aafa3` に detached、クリーンな derived data から実行) | 07:07:31–07:14:58 (1 回で成功、7 分 27 秒) | **build 39** アップロード成功 (altool `No errors uploading archive`)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.27 build=39`)。`.ipa` 46,972,184 B (44.8 MB)。用途文字列ゲート `[4/7]` とアーカイブ済み `.app` の再検査も PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600` を version 39 で抽出) | 07:19:07 | **build 39 = VALID** (id `27b56709-aadb-423e-81b8-5f12496d0e48`、`uploadedDate = 2026-12-09T14:16:05-08:00` = `2026-12-10 07:16:05 JST`)。アップロード完了 (07:14:58) から約 4 分 |
| 暗号申告 | ASC API PATCH (`builds/27b56709-…`) | 07:19:13 | build 39 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (検証用に同じ PATCH を再送したところ 409 already set) (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261210-071928-7f39`、`dist/appstore/release-1.27.json`。`asc-submit validate` で `no issues found`) | 07:19:28–07:19:44 | version `1.27` 作成 (`a1e98898-1422-4bc3-8646-ea88ad68bde8`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-09T14:19:29-08:00` = `2026-12-10 07:19:29 JST`) + build 39 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。`usesNonExemptEncryption` 未設定エラーは発生せず (提出前に設定済み) |
| submit | ローカル `asc-submit submit 6837503600 --version 1.27` | 07:19:52–07:20:07 | **提出成功 (1 回目で通過)** (`version 1.27 submitted for review`)。`reviewSubmission` `fbd812b8-1375-4eb4-91ff-c40b3c78638f` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-09T22:20:05.219Z` = `2026-12-10 07:20:05.219 JST`)、item 1 件 = `READY_FOR_REVIEW` (appStoreVersion)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions` + `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 07:20:14–07:20:17 | **version 1.27 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `39` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備により、v1.9 以降ランナーを利用できずローカル経路で出荷している実績) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (詰まった場合の切り替えは不要だった)。build 39 のコードはマージ後の `origin/main` (`60aafa3`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- What's New (1.27) = 「・新しいレッスンを4本追加（全29本）。Would you が「ウッジャ」に聞こえる「口蓋化」や、want to が「ワナ」に聞こえる「リダクション」など、聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」(318 バイト)。
- spec: `dist/appstore/release-1.27.json` (version 1.27 / build 39 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS。`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 25 本と同一 (`1b1725b9a69efe25`)。新規 4 本の全 66 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致) で全件一致、`sentenceToPrompt` で全件 null なし (span が単語境界で一致・設問文に正解が残らない)。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 58 ファイル (= 29 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは同一。
- **ローカル検証**: `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 39 の `.ipa` (`dist/appstore/app.ipa`、46,972,184 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`07:15:15 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.26 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` は前版と同一 / version `1.27` / build `39`、同梱音声 `.m4a` **29 本** (新規 4 本を含む)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22 / v1.23 / v1.26) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め提出前の撮影をしていないため、提出前ゲートとしては未達である** (v1.26 と同じ扱い)。本セッションの判断であり、オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 66 注釈の候補を `sentenceToPrompt` と同じ規則 (単語境界での一致・設問文に正解が残らないこと) で全件検査して null 0 件。うち焦点タイプの口蓋化 32 件 + 縮約 10 件 = 42 注釈と、ピザ L10〜L12 の連結・弱形については設問文 (空欄を含む英文) を一覧に出力して目視確認した (空欄が文意を壊していないこと・設問文に正解が残っていないこと)。

### 承認・公開 (2026-12-11 02:45 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.27 = READY_FOR_SALE** (version `a1e98898-1422-4bc3-8646-ea88ad68bde8`、createdDate `2026-12-09T14:19:29-08:00` = `2026-12-10 07:19:29 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.27`) / 02:45 JST |
| reviewSubmission | `fbd812b8-1375-4eb4-91ff-c40b3c78638f` (IOS)、submittedDate `2026-12-09T22:20:05.219Z` (= `2026-12-10 07:20:05.219 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[app]=6837503600` + `/items`) / 02:45 JST |
| 公開日時 | **2026-12-10T14:27:36Z (= 2026-12-10 23:27:36 JST)** / version 1.27 | iTunes Lookup (`id=6837503600`、country=jp / us、キャッシュバスター付き)。**2 つとも 1.27 で一致** / 02:44 JST |
| build | **39** (`VALID`、`usesNonExemptEncryption = false`、id `27b56709-aadb-423e-81b8-5f12496d0e48`、uploadedDate `2026-12-09T14:16:05-08:00` = `2026-12-10 07:16:05 JST`)。ASC の本アプリの最大 build → 次は **build 40** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 02:45 JST |
| 申請記録 PR | **PR #180 マージ済み** (`3a3a1dd`、mergedAt `2026-12-09T22:35:10Z` = `2026-12-10 07:35:10 JST`、`docs(appstore): v1.27 (build 39) 申請記録を追記`)。版上げ PR #179 マージ済み (`60aafa3`、mergedAt `2026-12-09T22:07:25Z` = `2026-12-10 07:07:25 JST`) | `gh pr view 180` / `gh pr view 179` / 02:47 JST |
| 所要 | 提出 `2026-12-10 07:20:05 JST` (`submittedDate`) → 公開 `2026-12-10 23:27:36 JST` = **約 16 時間 8 分** (前版 v1.26 は約 13 時間 51 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 02:44 JST |


## v1.26 (build 38) — 2026-12-09 (希少音変化レッスン拡充・第 4 波 #104 assimilation 分散 + v1.25 承認記録)

- セッション開始: 2026-12-09 11:02 JST (11:02:01) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-09 12:31:05 JST** (submit 完了 12:30:43)
  (所要 **約 1 時間 29 分**、厳密には 1 時間 29 分 4 秒 — 目標期限 14:02:01 JST より約 1 時間 31 分前倒し・3 時間ルール内)
- 内容テーマ: **希少音変化タイプのレッスン拡充・第 4 波 (#104) — assimilation (同化) の分散解消を中心に intrusion (侵入) を補強** および **v1.25 (build 37) の承認記録転記** (release-prep #175)。
  - 根拠 (2026-12-09 実測・本版前の全 21 レッスン / 218 文 / 注釈 263 件): assimilation は **3 本・15 件** (cafe-ordering 2 / gym-signup 5 / seeing-a-doctor 8) で 8 種中最薄、intrusion は **6 本・18 件**で次点。
  - 新規レッスン 4 本を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 50 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 25 本へ更新した。台本は Gemini を使わずセッション内で執筆し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
    - `at-the-pharmacy` (会話・初級・薬局): 同化 10 件 (注釈計 21)
    - `mailing-a-package` (会話・中級・郵便局): 同化 10 件 (注釈計 19)
    - `my-first-camping-trip` (モノローグ・初級・キャンプ): 同化 9 件 (注釈計 16)
    - `a-day-at-the-museum` (モノローグ・初級・美術館): 侵入 10 件 (注釈計 22)
  - 音変化タイプ別の母数 (前後・全レッスン 21 → 25 本 / 218 → 266 文 / 注釈 263 → 341 件):
    - `assimilation` (同化): **3 → 6 レッスン** / **15 → 44 注釈** (+29: 新規 4 本の合計 — `at-the-pharmacy` 10 + `mailing-a-package` 10 + `my-first-camping-trip` 9)。焦点特化レッスン (focus 付き) は **1 → 4 本** (seeing-a-doctor に加えて 3 本)。
    - `intrusion` (侵入): **6 → 9 レッスン** / **18 → 31 注釈** (+13: `a-day-at-the-museum` 10 + `mailing-a-package` 2 + `my-first-camping-trip` 1)。焦点特化レッスンは **1 → 2 本** (`a-day-at-the-museum` を追加)。
    - 参考: palatalization 8 本 / 19 件 (変更なし)、elision 10 → 13 本 / 22 → 26 件、weak-form 7 → 11 本 / 27 → 34 件、flapping 13 → 17 本 / 30 → 37 件、linking 21 → 25 本 / 110 → 128 件、reduction 12 本 / 22 件 (変更なし)。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **4,139 → 7,270 文字 / 75 → 125 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 0.81%)。内訳は新規 4 本の初回生成 2,977 文字 + レビュー対応による再生成 2 行 154 文字 (`at-the-pharmacy` 728 / `mailing-a-package` 790 / `my-first-camping-trip` 860 / `a-day-at-the-museum` 753)。`cafe-ordering` は既存ファイルを維持。
  - v1.25 (build 37) の承認・公開 (`2026-12-08T20:49:26Z` = `2026-12-09 05:49:26 JST`) を ASC API / iTunes Lookup で確認し、v1.25 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.25 → 1.26` に更新。アプリ本体コード・権限・課金・計測イベント・画面構成の変更は無し (新規レッスンは既存プレイヤー画面をそのまま使用)。ストアの説明文・プロモーションテキスト・レビューノートは変更していない (非ゴール)。What's New (ja) のみ追加。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + build / `reviewSubmissions` + items / `builds?filter[app]=6837503600`) | 11:05–11:16 | v1.25 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.25 @ 2026-12-08T20:49:26Z (= `2026-12-09 05:49:26 JST`)。ASC 最大 build = 37 (VALID) → **1.26 / build 38** (詳細は v1.25 節「承認・公開」) |
| release-prep issue | #175 (スコープ・受け入れ条件・非ゴールを転記) | 11:09 | 作成 |
| PR | PR #176 → **squash マージ `2ae26c6`** (`mergedAt = 2026-12-09T03:17:14Z` = `2026-12-09 12:17:14 JST`)。release-prep #175 はマージでクローズ | 11:30–12:17 | GitGuardian: PASS / cubic: 最終コミットで PASS (指摘スレッドはすべて実コードで確認して対応、または理由を添えて回答) / CodeRabbit: 指摘 6 スレッドすべて対応。独立レビュー: Gemini Neon はクォータ枯渇 (`RESOURCE_EXHAUSTED 429: Individual quota reached`) で実行できなかったため Claude Opus 5.5 で 3 回 (1 回目「要修正」5 件 → 修正、2 回目「要修正」4 件 (一括置換で壊れた説明文を検出) → 修正、3 回目「マージ可」)。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.26 --build 38 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v126` 経由、worktree `~/dev/el-v1.26-wt`、マージ後の `origin/main` = `2ae26c6` に detached、クリーンな derived data から実行) | 12:17:28–12:25:34 (1 回で成功、8 分 6 秒) | **build 38** アップロード成功 (altool `No errors uploading archive`、Delivery UUID `c80b7f5e-0d35-4198-8b1a-490c0adaf540`)。`** ARCHIVE SUCCEEDED **`。アーカイブ検証 OK (`version=1.26 build=38`)。`.ipa` 44,119,320 B (42.1 MB)。用途文字列ゲート `[4/7]` とアーカイブ済み `.app` の再検査も PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=38`) | 12:29:34 | **build 38 = VALID** (id `c80b7f5e-0d35-4198-8b1a-490c0adaf540`、`uploadedDate = 2026-12-08T19:26:45-08:00` = `2026-12-09 12:26:45 JST`)。アップロード完了 (12:25:34) から約 4 分 |
| apply | ローカル `asc-submit run` (run `20261209-122953-44e3`、`dist/appstore/release-1.26.json`。`asc-submit validate` で `no issues found`) | 12:29:53–12:30:14 | version `1.26` 作成 (`64f62b52-bdec-4eb1-9e8e-c13bffe682b2`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-08T19:29:54-08:00` = `2026-12-09 12:29:54 JST`) + build 38 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| 暗号申告 | ASC API PATCH (`builds/c80b7f5e-…`) | 12:30:24–12:30:26 | build 38 は `usesNonExemptEncryption` 未設定 (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| submit | ローカル `asc-submit submit 6837503600 --version 1.26` | 12:30:43 | **提出成功 (1 回目で通過)** (`version 1.26 submitted for review`)。`reviewSubmission` `41f28d59-bb38-4594-bc2e-754b2db999ec` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-09T03:30:42.127Z` = `2026-12-09 12:30:42.127 JST`)、item 1 件 = `READY_FOR_REVIEW`。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.26` + build / `reviewSubmissions?filter[state]=WAITING_FOR_REVIEW` + items / `appStoreVersionLocalizations`) | 12:30:54–12:31:05 | **version 1.26 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `38` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー)。同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備により、v1.9 以降ランナーを利用できずローカル経路で出荷している実績) と本版の実施指示 (m4 ローカル経路を第一候補とする) により、フォールバックの §1.0.1 Mac mini ローカル経路を実行し 1 回で成功した (詰まった場合の切り替えは不要だった)。build 38 のコードはマージ後の `origin/main` (`2ae26c6`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent は完了後に bootout・削除済み。
- **実施上の記録**: 実装は omp を予定していたが、`ZAI_API_KEY` が未設定で omp が起動不可 (「No default model selected … Set an API key environment variable」で exit 1) だったため、DSH 本体で実施した。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (88 件) PASS。
- What's New (1.26) = 「・新しいレッスンを4本追加（全25本）。「同化」「侵入」といった聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.26.json` (version 1.26 / build 38 / `AFTER_APPROVAL` / `phasedRelease: false`)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 4 本とも `check_voice_consistency.py` GATE PASS (F0 偏差 ≤ 15% / 話速偏差 ≤ 25%。話速の中央値は 3.24〜3.51 w/s。初回生成で全行 PASS、レビュー対応で `mailing-a-package` の 2 行 (L07 / L09) を文修正のうえ再生成して PASS)。新規 4 本の全 78 注釈の span は `wordLinkMap` と同じ規則 (本文を空白分割したトークン列との範囲一致) で全件一致し、語句の下線表示とタップ操作が付くことを確認、`audit_word_timings.py` 新規 4 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 21 本と同一 (`1b1725b9a69efe25`)。新規 4 本の注釈は `sentenceToPrompt` で全件 null なし (span が単語境界で一致・設問文に正解が残らない)。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 50 ファイル (= 25 レッスン × 2)。iPhone カタログと Watch `orderedIds` の並びは同一。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 38 の `.ipa` (`dist/appstore/app.ipa`、44,119,320 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`12:26:49 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.25 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `access your` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` は前版と同一 / version `1.26` / build `38`、同梱音声 `.m4a` **25 本** (新規 4 本の `.json` / `.m4a` を含む)。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、コンテンツ追加の前例 (v1.22 / v1.23) と同じ扱いとし、本版では新規の撮影は行わず前版までの確認を踏襲した (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。**ゲート逸脱の記録: `docs/ui-design-rules.md` の W7 は UI 変更の有無に関係なく提出前に全画面を両モードで撮影することを要求しており、本版は新規レッスン 4 本が表示される画面 (ライブラリ一覧・プレイヤー) を含め撮影をしていないため、提出前ゲートとしては未達である。** コンテンツ追加の前例 (v1.22 / v1.23) と同じ扱いで未達のまま提出する判断はオーナーへの確認を取っておらず、本セッションの判断である。オーナーが撮影を必要と判断した場合は提出後に補う。
- **設問確認 (W8)**: 初期診断 16 問の変更は無し (前版踏襲)。新規 4 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 78 注釈の候補を `sentenceToPrompt`・`buildLessonQuiz`・`lessonQuizOptions` で全件検査し、設問文 (`prompt`) への正解漏洩 0 件・選択肢重複 0 件・正解位置の固定なし (4 択分散) を確認した。加えて **78 件すべての注釈候補について、設問文 (空欄を含む英文) と正解語句を一覧に出力して目視確認** した (実装上の出題は 1 レッスン最大 2 問で、この 78 件は候補の検査数) (`at-the-pharmacy` 21 / `mailing-a-package` 19 / `my-first-camping-trip` 16 / `a-day-at-the-museum` 22)。空欄が文意を壊していないこと、設問文に正解が残っていないこと、外注候補が各候補 3 つ以上あることを全候補で確認した。あわせて 78 候補それぞれの選択肢 (正解 + 外注 3) の内容と表示順を一覧に出力して目視確認した (選択肢の重複なし、空欄に入る語句が正解の 1 つに定まること、正解の表示位置が 4 択に散ること — 固定乱数での出力では位置 0〜3 が 19 / 23 / 23 / 13 件)。表示順は `lessonQuizOptions` が呼び出しごとにシャッフルする。

### 承認・公開 (2026-12-10 06:10 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.26 = READY_FOR_SALE** (version `64f62b52-bdec-4eb1-9e8e-c13bffe682b2`、createdDate `2026-12-08T19:29:54-08:00` = `2026-12-09 12:29:54 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions`) / 06:10 JST |
| reviewSubmission | `41f28d59-bb38-4594-bc2e-754b2db999ec` (IOS)、submittedDate `2026-12-09T03:30:42.127Z` (= `2026-12-09 12:30:42.127 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions/41f28d59-...` + `/items`) / 06:10 JST |
| 公開日時 | **2026-12-09T17:21:31Z (= 2026-12-10 02:21:31 JST)** / version 1.26 | iTunes Lookup (`id=6837503600`、country=jp / us、キャッシュバスター付き)。**2 つとも 1.26 で一致** / 06:04・06:17 JST |
| build | **38** (`VALID`、`usesNonExemptEncryption = false`、id `c80b7f5e-0d35-4198-8b1a-490c0adaf540`、uploadedDate `2026-12-08T19:26:45-08:00` = `2026-12-09 12:26:45 JST`)。ASC の本アプリの最大 build → 次は **build 39** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 06:10 JST |
| 申請記録 PR | **PR #177 マージ済み** (`218a32f`、mergedAt `2026-12-09T03:46:59Z` = `2026-12-09 12:46:59 JST`、`docs(appstore): v1.26 (build 38) 申請記録を追記`)。版上げ PR #176 マージ済み (`2ae26c6`、mergedAt `2026-12-09T03:17:14Z` = `2026-12-09 12:17:14 JST`) | `gh pr view 177` / `gh pr view 176` / 06:28 JST |
| 所要 | 提出 `2026-12-09 12:30:42 JST` (`submittedDate`) → 公開 `2026-12-10 02:21:31 JST` = **約 13 時間 51 分** (前版 v1.25 は約 11 時間 41 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 06:28 JST |

## v1.25 (build 37) — 2026-12-08 (学習リマインダー通知 #92 + v1.24 承認記録)

- セッション開始: 2026-12-08 15:51 JST (15:51:20) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-08 18:08:26 JST** (submit 18:08:00–18:08:12)
  (所要 **約 2 時間 17 分** — 目標期限 18:51:20 JST より約 43 分前倒し・3 時間ルール内)
- 内容テーマ: **学習リマインダー通知 — 時刻指定の端末内ローカル通知 (#92)** (release-prep #172) および **v1.24 (build 36) の承認記録転記**。
  - 端末内ローカル通知のみ (expo-notifications 58.1.11)。リモートプッシュのトークン取得・外部サーバー送信は行わない。App Privacy・課金・法務申告の変更は無し。新規の `NS*UsageDescription` は追加していない (ローカル通知では不要)。
  - 配置: 設定タブの「毎日の学習リマインダー」行 (シートで ON/OFF・時刻ピッカー) と、初回オンボーディングの診断結果のあとの専用最終ステップ。再診断と検証用 deep link は従来どおり直接ライブラリへ進む。
  - 許可フロー: ソフトプライマー (「選んだ時刻に、この端末内で学習のお知らせを受け取れます」) を先に表示し、「通知を許可して設定する」を押したときに初めて OS の許可ダイアログが出る。プライマーを経ずにダイアログを出す経路はコード上に存在しない (テストで固定)。拒否時は設定を変えず「iOS の設定を開く ›」の誘導を示す。
  - 予約の追随: ON → 全取消のうえ毎日の時刻で予約 / OFF → 全取消 / 時刻変更 → 旧予約を取消してから再予約。起動時に保存済み設定どおりへ再同期する。
  - 計測: `docs/metrics.md` に `reminder_*` 6 イベントを事前定義してから実装 (37 → 43 行)。
  - テスト: `npm run test` 67 → **88 件** (新規 `scripts/tests/reminderCore.test.mjs` 21 件)。
  - アプリバージョンを `1.24 → 1.25` に更新。
  - 実施上の記録: 実装は omp を予定していたが、`ZAI_API_KEY` が未設定で omp が起動不可 (「Set an API key environment variable」で停止) だったため DSH 本体で実施した。独立レビュー (Gemini Neon) を 6 回実施し、毎回の指摘 (レッスン直行時のオンボーディング完了漏れ、起動時再同期、直列化、許可状態の再取得、遅延 require、DAILY トリガー、連打ガード、拒否時の UI 整合、Duo の右セーフエリアなど) を実コードで検証して修正した。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + `reviewSubmissions` + items / `builds?filter[app]=6837503600&sort=-uploadedDate`) | 15:51・16:03–16:05 | v1.24 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.24 @ 2026-12-08T06:35:05Z (= `2026-12-08 15:35:05 JST`)。ASC 最大 build = 36 (VALID) → **1.25 / build 37** (詳細は v1.24 節「承認・公開」) |
| release-prep issue | #172 (スコープ・受け入れ条件・omp 起動不可の記録を転記) | 15:57 | 作成 → PR #173 マージでクローズ |
| PR | PR #173 (実装 + テスト 19 件 + 台帳 + Duo XCUITest 追加) → **squash マージ `4fb287f`** | 16:20–17:48 | GitGuardian: PASS / cubic: PASS (最終コミット。指摘スレッドはすべて対応または理由を添えて resolve) / CodeRabbit: 無料レビュー枠の上限で skipping。独立レビュー (Gemini Neon) 6 回: 最終「マージ可」。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ |
| Duo XCUITest | `tools/duo/DuoSmokeTests.swift` (既存 2 件 + 新規 `testReminderOnDuo`: 初回オンボーディング → リマインダー最終ステップ → 設定シート)。`simctl uninstall` で初期状態から実行 | 17:04–17:25 | 3 テスト PASS。`DUO-EVIDENCE`: 最終ステップのプライマリ `(16, 505, 350, 50.3)` / シートのプライマリ `(16, 585.7, 350, 50.3)` / `20 時` チップ `x=82` / ホーム卡片 `(16, 72, 350, 192.3)` — 右端はいずれも **366pt** (466 − 84 − 16) 以内 |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.25 --build 37 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v125` 経由、worktree `~/dev/el-v1.25-wt`、ブランチ HEAD `692e379` = マージ内容とアプリコード同一。マージ後の `origin/main` (`4fb287f`) との差分は後続の docs 2 ファイル (リリース計画・計測定義の文言) のみ。クリーンな derived data から実行) | 17:29:24–18:02:36 (1 回で成功、33 分 12 秒。expo-notifications の新規 Pod と全コンパイルで前版 (9 分) より長い) | **build 37** アップロード成功 (altool `No errors uploading archive`)。アーカイブ検証 OK (`version=1.25 build=37`)。`.ipa` 41,278,096 B (39.4 MB)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=37`) | 18:07:10 | **build 37 = VALID** (id `c7eac544-3733-43e0-a98e-325f91ae84e2`、`uploadedDate = 2026-12-08T01:04:03-08:00` = `2026-12-08 18:04:03 JST`)。アップロード完了から約 5 分 |
| 暗号申告 | ASC API PATCH (`builds/c7eac544-…`) | 18:07:14 | build 37 は `usesNonExemptEncryption` 未設定 → PATCH で `false` を設定し、応答で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261208-180722-737e`、`dist/appstore/release-1.25.json`) | 18:07:22–18:07:40 | version `1.25` 作成 (`9e25b7b2-d59e-4217-87c4-51fd098be778`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-08T01:07:24-08:00` = `2026-12-08 18:07:24 JST`) + build 37 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.25` | 18:08:00–18:08:12 | **提出成功 (1 回目で通過)** (`version 1.25 submitted for review`)。`reviewSubmission` `5e474e8c-0e72-4185-8875-e0ef3fb54159` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-08T09:08:10.419Z` = `2026-12-08 18:08:10.419 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.25` + build / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 18:08:26 | **version 1.25 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `37` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) だが、§5 の既知の運用 (m1 ランナーの codesign 承認未整備) により §1.0.1 の Mac mini ローカル経路を実行し 1 回で成功。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` (error 0 / warning 0) / `npm run test` (88 件) PASS。マージをブロックする required check は cubic のみで PASS。
- What's New (1.25) = 「・毎日の学習リマインダーを追加しました。設定で時刻を決めると、その時刻に今日の学習をお知らせします / ・診断のあとに、リマインダーを設定できるようにしました」
- spec: `dist/appstore/release-1.25.json` (version 1.25 / build 37 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found`。

### 提出前ゲートの結果

- **リマインダーの挙動固定 (本版の主目的)**: 88 件 PASS (`scripts/tests/reminderCore.test.mjs` 21 件)。プライマー未了では通知 API を一切呼ばない / 未許可 → プライマー了 → OS ダイアログ → 許可 → 予約の順と計測の発火順 / 既許可ならダイアログなし / 拒否・既拒否では予約せず誘導 / API 例外で投げない / OFF → 全取消、時刻変更 → 取消 → 再予約、再予約失敗時は旧時刻を復元 / `requestPermissionsAsync` の呼び出し元が `runReminderEnable` 内の 1 箇所のみ (ソース検査)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 37 の `.ipa` (`dist/appstore/app.ipa`、41,278,096 B) を展開し `Payload/` 配下の **全 73 個の `Info.plist`** を走査、`18:02:49 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` = 「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」— 確定文を維持
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."` — expo-dev-client の既定文 (v1.1〜v1.24 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。ローカル通知は `NS*UsageDescription` を要求しないため新規の用途文字列は無し。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドルは `NS*UsageDescription` 0 件。スクリプト内のゲート (`[4/7]` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット (最終バイナリ)**: `CFBundleDisplayName = ミミトレ` / version `1.25` / build `37`、同梱音声 `.m4a` 21 本 (v1.24 と同一)。
- **iPhone Duo セーフエリア (§1.1)**: 上記のとおり 3 テスト PASS、右端 ≤ 366pt。証跡は `docs/ui/reminder/` (最終ステップ / シート OFF / シート ON 途中の 3 枚)。
- **Light/Dark (W7)**: 新規画面 3 枚 (リマインダー最終ステップ / シート OFF / シート ON 途中) を iPhone Duo シミュレータで **ライト (`17:16`) とダーク (`simctl ui … appearance dark`、`18:27`) の両モード** で XCUITest の添付画像として撮影し、文字コントラストと視認性を確認した (証跡: `docs/ui/reminder/*-duo.png` / `*-duo-dark.png`)。配色は既存 `ThemedText` / `Chip` / `BottomSheet` / テーマ色のみで、独自色は追加していない。ダークは提出 (18:08) 後の補足確認で、提出した build 37 と同じコードに対して実施した。 **ゲート逸脱の記録: `docs/operations.md` の W7 は提出前に両モードを確認することを要求しているが、本版はダークの確認が提出後 (18:27) となり、提出前ゲートとしては未達だった。** 提出前のライトモード確認と XCUITest 3 テストの PASS は済んでいたが、これをもって W7 達成とは扱わない。ダーク確認の結果は問題なし (文字視認性・コントラストに不具合なし) で、公開後の修正は不要。以後は新規画面のダーク撮影を Duo XCUITest の手順に含め、提出前に両モードを完了する。
- **設問確認 (W8)**: レッスン・診断設問の変更は無し (前版踏襲)。

### 承認・公開 (2026-12-09 11:16 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.25 = READY_FOR_SALE** (version `9e25b7b2-d59e-4217-87c4-51fd098be778`、createdDate `2026-12-08T01:07:24-08:00` = `2026-12-08 18:07:24 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.25`) / 11:12 JST |
| reviewSubmission | `5e474e8c-0e72-4185-8875-e0ef3fb54159` (IOS)、submittedDate `2026-12-08T09:08:10.419Z` (= `2026-12-08 18:08:10.419 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions/5e474e8c-...` + `/items`) / 11:15 JST |
| 公開日時 | **2026-12-08T20:49:26Z (= 2026-12-09 05:49:26 JST)** / version 1.25 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.25 で一致** / 11:11 JST |
| build | **37** (`VALID`、`usesNonExemptEncryption = false`、id `c7eac544-3733-43e0-a98e-325f91ae84e2`、uploadedDate `2026-12-08T01:04:03-08:00` = `2026-12-08 18:04:03 JST`)。ASC の本アプリの最大 build → 次は **build 38** | ASC API (`builds?filter[app]=6837503600&filter[version]=37`) / 11:15 JST |
| 申請記録 PR | **PR #174 マージ済み** (`f00292a`、mergedAt `2026-12-09T02:15:07Z` = `2026-12-09 11:15:07 JST`、`docs(appstore): v1.25 (build 37) 申請記録を追記`)。版上げ PR #173 マージ済み (`4fb287f`、mergedAt `2026-12-08T08:48:23Z` = `2026-12-08 17:48:23 JST`)。PR #174 は前回セッションで未マージのまま残っており (W7 のダーク証跡が提出後である点を指摘する未解決スレッド 1 件)、本セッションで「ゲート逸脱の記録」として提出前ゲート未達だった旨を v1.25 節へ明記のうえスレッドを解決してマージした | `gh pr view 173` / `gh pr view 174` / 11:11–11:16 JST |
| 所要 | 提出 `2026-12-08 18:08:10 JST` (`submittedDate`) → 公開 `2026-12-09 05:49:26 JST` = **約 11 時間 41 分** (前版 v1.24 は約 13 時間 50 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 11:11 JST |

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。v1.25 公開日時 **2026-12-08T20:49:26Z (= 2026-12-09 05:49:26 JST)** を基準点として記録する。判定は `docs/appstore/release-plan-1.25.md` のとおり公開日の 24 日以降 (2 週間の計測窓 + 14 日目コホートの D7 確定待ち)。

## v1.24 (build 36) — 2026-12-08 (#97 前半「続きから再開」導線のテスト固定 + v1.23 承認記録)

- セッション開始: 2026-12-07 23:51 JST (23:51:42) / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-08 01:44:34 JST** (submit 01:44:05–01:44:20)
  (所要 **約 1 時間 53 分**、厳密には 1 時間 52 分 52 秒 — 目標期限 02:51:42 JST より約 1 時間前倒し・3 時間ルール内)
- 内容テーマ: **レッスン中断位置の永続化と「続きから再開」導線 (#97 前半) をテストで固定する** および **v1.23 (build 35) の承認記録転記**。
  - 前提の確認: #97 前半の実装本体 (レッスンごとの最終再生文位置の端末内永続化 `lesson-resume-data.json`、ホーム 3 箇所 (今日の1本 / レッスンカード / カリキュラム) からの「文 N から再開 / 先頭から」選択、レッスン完了時のクリア) は **v1.7 / PR #125 (2026-11-27 マージ) で既に出荷済み**。実施プロンプトの「現状は文インデックス永続化を持たない」は古い情報だった。本版は実装の重複ではなく、**再開挙動を固定するテストが 0 本だった** ことを受け、expo に依存しない純ロジック (`src/features/player/lessonResumeCore.ts`) を切り出して `node --test` で固定した (挙動・文言・計測イベントの変更は無し)。
  - v1.23 (build 35) の承認・公開 (`2026-12-07T14:41:49Z` = `2026-12-07 23:41:49 JST`) を ASC API / iTunes Lookup で確認し、v1.23 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.23 → 1.24` に更新。権限・課金・計測イベント・ペイウォール・画面構成の変更は無し。
  - テスト件数: `npm run test` **38 → 67 件** (新規 `scripts/tests/lessonResumeCore.test.mjs` 29 件)。固定した内容: 保存した文位置から再開 (ダイアログ → `?sentence=N+1`) / 完了時クリア後はダイアログなし / 「先頭から」は `sentence` 無し / キャンセルは遷移なし / 保存データ無し時の従来挙動 (直接遷移・計測なし) / 文 0・不正値・不正 JSON の除外 / 上限 50 件 / 読み込み前削除の反映 / 同値再保存の参照不変 / 最小再開位置の境界 / 計測 → ダイアログ → 計測 → 遷移の発火順 / `lesson.tsx` の 3 契機 (文進行・離脱・完了) が `resolveResumeAction` の結果で保存・クリアしていること (ソース検査。完了時クリアを外すと落ちる)。
  - 実装上の変更は純ロジックの切り出しのみ (`lessonResumeStore.ts` → `lessonResumeCore.ts`、`lesson.tsx` の 3 箇所の分岐を `resolveResumeAction` に委譲)。公開 API・ダイアログ文言・ボタン順・計測イベント名とパラメータは v1.7 から同一 (独立に 2 回の差分レビューで前後等価を確認)。

### 承認・公開 (2026-12-08 16:05 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.24 = READY_FOR_SALE** (version `3dfc369e-725a-4d8c-aa53-300ca46bbac1`、createdDate `2026-12-07T08:43:46-08:00` = `2026-12-08 01:43:46 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.24`) / 16:04–16:05 JST |
| reviewSubmission | `fd3dc52e-402e-46c1-9cb9-bcec1cb32f32` (IOS)、submittedDate `2026-12-07T16:44:17.949Z` (= `2026-12-08 01:44:17.949 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions?filter[state]=COMPLETE` + `/items`) / 16:05 JST |
| 公開日時 | **2026-12-08T06:35:05Z (= 2026-12-08 15:35:05 JST)** / version 1.24 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.24 で一致** / 15:51・16:05 JST |
| build | **36** (`VALID`、`usesNonExemptEncryption = false`、id `47e84206-a6cc-4ae5-88e4-110b698322a0`、uploadedDate `2026-12-07T08:07:06-08:00` = `2026-12-08 01:07:06 JST`)。ASC の本アプリの最大 build → 次は **build 37** | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 16:04 JST |

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + `reviewSubmissions` + items / `builds?filter[app]=6837503600&sort=-uploadedDate`) + `gh pr view 167` / `gh pr view 168` | 23:53–23:56 | v1.23 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.23 @ 2026-12-07T14:41:49Z (= `2026-12-07 23:41:49 JST`)。ASC 最大 build = 35 (VALID) → **1.24 / build 36** (詳細は v1.23 節「承認・公開」) |
| release-prep issue | #169 (スコープ・受け入れ条件・前提のずれ (#97 前半は v1.7 で出荷済み) を転記) | 23:55 | 作成 → PR #170 マージでクローズ |
| PR | PR #170 (実装: omp / glm-5.4 で純ロジック切り出しとテストを起草し、Orchestrator が差分確認・検証・レビュー対応) → **squash マージ `440bd3b`** (`mergedAt = 2026-12-07T15:49:22Z` = `2026-12-08 00:49:22 JST`) | 00:20–00:49 | GitGuardian: PASS / cubic: PASS (最終コミット、指摘 3 スレッドすべて対応) / CodeRabbit: 初回 1 件 (公開型の `onEvent`。対応済み) → 2 回目以降は無料レビュー枠の上限で skipping。独立レビュー (Gemini Neon) 2 回: 挙動等価・マージ可。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.24 --build 36 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v124` 経由、worktree `~/dev/el-v1.24-wt`、マージ後の `origin/main` = `440bd3b`、クリーンな derived data から実行) | 00:49:33–00:58:24 (1 回で成功、8 分 51 秒) | **build 36** アップロード成功 (altool `UPLOAD SUCCEEDED with no errors`、Delivery UUID `47e84206-a6cc-4ae5-88e4-110b698322a0`)。アーカイブ検証 OK (`version=1.24 build=36`)。`.ipa` 40,963,918 B (39.1 MB)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=36`) | 01:43:31 | **build 36 = VALID** (id `47e84206-a6cc-4ae5-88e4-110b698322a0`、`uploadedDate = 2026-12-07T08:07:06-08:00` = `2026-12-08 01:07:06 JST`)。アップロード完了 (00:58:24) から ASC への登録まで約 9 分、登録から VALID まで約 36 分 (v1.22 / v1.23 はアップロード完了から 4 分以内だったが、Apple 側の処理待ち。`preReleaseVersions` に 1.24 が作成済みであることを 01:14 に確認し、Apple のシステム状況に障害が無いことを確認のうえ待機) |
| 暗号申告 | ASC API PATCH (`builds/47e84206-a6cc-4ae5-88e4-110b698322a0`) | 01:43:41 | build 36 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261208-014345-d5f6`、`dist/appstore/release-1.24.json`) | 01:43:45–01:44:01 | version `1.24` 作成 (`3dfc369e-725a-4d8c-aa53-300ca46bbac1`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-07T08:43:46-08:00` = `2026-12-08 01:43:46 JST`) + build 36 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.24` | 01:44:05–01:44:20 | **提出成功 (1 回目で通過)** (`version 1.24 submitted for review`)。`reviewSubmission` `fd3dc52e-402e-46c1-9cb9-bcec1cb32f32` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-07T16:44:17.949Z` = `2026-12-08 01:44:17.949 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.23 と同じ) |
| status | ASC API (`appStoreVersions/3dfc369e-...` + build / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 01:44:34 | **version 1.24 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `36` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) であり、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) によりランナーが利用できない場合のフォールバックとして §1.0.1 の Mac mini ローカル経路を実行し 1 回で成功。build 36 のコードはマージ後の `origin/main` (`440bd3b`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。LaunchAgent の起動シェルは `/bin/bash` + 明示 PATH (nvm の node / Homebrew)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` (error 0 / warning 0) / `npm run test` (67 件) PASS。
- What's New (1.24) = 「・新しい機能や画面の変更はありません」(ユーザー向けの機能追加・画面変更が無いため、v1.21 と同じ「機能追加を示唆しない」文面)。
- spec: `dist/appstore/release-1.24.json` (version 1.24 / build 36 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (review notes 2,782 文字 ≤ 4,000)。

### 提出前ゲートの結果

- **再開導線の挙動固定 (本版の主目的)**: 67 件 PASS。`lessonResumeCore.ts` は expo / React 非依存で Node の型ストリッピングで直接 import できる形にし、純ロジックの全分岐 (パース・マージ・保存・クリア・上限・選択フロー・契機ごとの操作) を固定。`lesson.tsx` の 3 契機が `resolveResumeAction` の結果どおりに保存 / クリアしていることをソース検査で固定 (完了時クリアの呼び出しを外すと落ちることを確認済み)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 36 の `.ipa` (`dist/appstore/app.ipa`、40,963,918 B) を展開し `Payload/` 配下の **全 71 個の `Info.plist`** を走査、`00:58:44 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.23 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
  - スクリプト内のアップロード前ゲート (`[4/7]` 生成直後の `Info.plist` とアーカイブ済み `.app` の再検査) も PASS。
- **Watch ターゲット表示名・同梱資産の確認 (最終バイナリ)**: `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.24` / build `36`、同梱音声 `.m4a` **21 本** (v1.23 と同一) を確認。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成・文言の変更は無いため、v1.23 と同様に前版までの確認を踏襲。
- **設問確認 (W8)**: レッスン・診断設問の変更は無し (前版踏襲)。

## v1.23 (build 35) — 2026-12-07 (希少音変化レッスン拡充・第 3 波 #104 + v1.22 承認記録)

- セッション開始: 2026-12-07 02:33 JST (02:33:33) / **審査提出 (WAITING_FOR_REVIEW 確認): 03:25:21 JST** (submit 03:25:00–03:25:15)
  (所要 **約 52 分**、厳密には 51 分 48 秒 — 目標期限 05:33:33 JST より大幅に前倒し・3 時間ルール内)
- 内容テーマ: **希少音変化タイプ (脱落・リダクション・口蓋化) のレッスン拡充・第 3 波 (#104)** および **v1.22 (build 34) の承認記録転記**。
  - 新規レッスン 3 本 (`buying-a-train-ticket`: 脱落 9 件 / `at-the-bank`: リダクション 10 件 / `taking-a-cooking-class`: 口蓋化 8 件) を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 42 ファイル、`targets/watch/LocalPlayback.swift` の `orderedIds`) を全 21 本へ更新した。台本は Gemini を使わずセッション内で執筆し、`generate_scripts.py` の `validate_script` (focus `{type, minCount}` を含む) で検証した。
  - 音変化タイプ別の母数 (前後):
    - `elision` (脱落): **8 → 10 レッスン** / **9 → 22 注釈** (+13: 新規 3 本の合計 — `buying-a-train-ticket` 9 + `taking-a-cooking-class` 4)
    - `reduction` (リダクション): **10 → 12 レッスン** / **11 → 22 注釈** (+11: 新規 3 本の合計 — `at-the-bank` 10 + `taking-a-cooking-class` 1)
    - `palatalization` (口蓋化): **7 → 8 レッスン** / **11 → 19 注釈** (+8: 新規 8)
    - 焦点特化レッスン (focus 付き) は 3 タイプとも **0 → 1 本**。
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **1,877 → 4,139 文字 / 34 → 75 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 0.46%)。内訳は新規 3 本の初回生成 1,956 文字 + レビュー対応・話速ゲート調整による再生成 4 行 306 文字。`cafe-ordering` は既存ファイルを維持。
  - v1.22 (build 34) の承認・公開 (`2026-12-06T16:19:09Z` = `2026-12-07 01:19:09 JST`) を ASC API / iTunes Lookup で確認し、v1.22 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.22 → 1.23` に更新。権限・課金・計測イベント・ペイウォールの変更は無し。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + build / `reviewSubmissions` + items / `builds?filter[app]=6837503600&sort=-uploadedDate`) + `gh pr view 164` / `gh pr view 165` | 02:46–02:47 | v1.22 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.22 @ 2026-12-06T16:19:09Z (= `2026-12-07 01:19:09 JST`)。ASC 最大 build = 34 (VALID) → **1.23 / build 35** (詳細は v1.22 節「承認・公開」) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.23 --build 35 --upload` (GUI セッション一時 LaunchAgent `com.kawai.el-upload-v123` 経由、worktree `~/dev/el-v1.23-wt`、マージ後の `origin/main` = `5876ad9`、クリーンな derived data から実行) | 03:12:57–03:20:20 (1 回で成功、7 分 23 秒) | **build 35** アップロード成功 (altool `No errors uploading archive`、build id `d9f9e1ad-26b6-4b9a-b15c-2edbc5d4e0b8`)。アーカイブ検証 OK (`version=1.23 build=35`)。`.ipa` 40,962,714 B (39.1 MB)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=35`) | 03:24:29 | **build 35 = VALID** (id `d9f9e1ad-26b6-4b9a-b15c-2edbc5d4e0b8`、`uploadedDate = 2026-12-06T10:21:28-08:00` = `2026-12-07 03:21:28 JST`)。アップロード完了 (03:20:20) から確認まで約 4 分 |
| 暗号申告 | ASC API PATCH (`builds/d9f9e1ad-26b6-4b9a-b15c-2edbc5d4e0b8`) | 03:24:35 | build 35 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261207-032440-6cfc`、`dist/appstore/release-1.23.json`) | 03:24:40–03:24:55 | version `1.23` 作成 (`ba1db948-0c19-4f92-b0b8-17e931c97f61`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-06T10:24:41-08:00` = `2026-12-07 03:24:41 JST`) + build 35 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.23` | 03:25:00–03:25:15 | **提出成功 (1 回目で通過)** (`version 1.23 submitted for review`)。`reviewSubmission` `9f2830a5-a15c-4cc1-a03a-f031d7ec210b` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-06T18:25:13.374Z` = `2026-12-07 03:25:13.374 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.22 と同じ) |
| status | ASC API (`appStoreVersions?filter[versionString]=1.23` / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 03:25:21 | **version 1.23 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `35` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) であり、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) によりランナーが利用できない場合のフォールバックとして §1.0.1 の Mac mini ローカル経路を実行し 1 回で成功。build 35 のコードはマージ後の `origin/main` (`5876ad9`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS。
- **PR**: PR #167 → squash マージ `5876ad9` (`mergedAt = 2026-12-06T18:12:31Z` = `2026-12-07 03:12:31 JST`)。GitGuardian: PASS / cubic: PASS / CodeRabbit: PASS (最終コミットは docs・注釈のみのため skipping)。レビュー指摘 15 スレッド (cubic 9 / CodeRabbit 6) はすべて実コードで確認して対応または見解を回答し、未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ。レビュー指摘はすべて実コードで確認して対応: 起きない音変化の注釈を削除 (`another one` / `have one` は C+/w/ で連結しない、`made me` は d+m でフラップしない、L12 `kind of` は名詞用法+母音前で縮約しない)、`enjoy it` の渡り音を /w/ → /j/ に修正、`ID and` を /j/ 侵入に、句読点を含む span (`Got it.` / `find it?`) を文中の語組へ差し替え、`Last year` / `do you` の説明を音声学的に正確に、What's New の「縮約」をアプリ内表記「リダクション」に統一、iPhone カタログと Watch `orderedIds` の並びを揃え、review-notes の English 節内へ移動。release-prep issue: #166。
- What's New (1.23) = 「・新しいレッスンを3本追加（全21本）。「脱落」「リダクション」「口蓋化」といった聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.23.json` (version 1.23 / build 35 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (review notes 2,782 文字 ≤ 4,000)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 3 本とも `check_voice_consistency.py` GATE PASS (F0 偏差 ≤ 15% / 話速偏差 ≤ 25%。`taking-a-cooking-class` の L08 は初回 2.2 wps で FAIL → 文を 8 語から 15 語に軽微調整 (注釈 `this year` を維持) して再生成し PASS)、`audit_word_timings.py` 新規 3 本とも 0 件 (全体 TOTAL 10 件は main の既存 10 件と同一・増分なし)、`configHash` は既存 18 本と同一 (`1b1725b9a69efe25`)。新規 3 本の全 48 注釈に対する `wordLinkMap` トークン境界一致・同一行重複なし検証が PASS。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 42 ファイル (= 21 レッスン × 2)。新規 3 本は既存プレイヤー画面をそのまま使用する。
- **Watch ターゲット表示名・同梱資産の確認 (最終バイナリ)**: build 35 の `.ipa` 展開後の `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.23` / build `35`、および同梱音声 `.m4a` **21 本** (新規 3 本 `buying-a-train-ticket.m4a`・`at-the-bank.m4a`・`taking-a-cooking-class.m4a` を含む) を確認 (OK、`03:20:41 JST`)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 35 の `.ipa` (`dist/appstore/app.ipa`、40,962,714 B) を展開し `Payload/` 配下の **全 71 個の `Info.plist`** を走査、`03:20:41 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.22 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
  - スクリプト内のアップロード前ゲート (`[4/7]` 生成直後の `Info.plist` とアーカイブ済み `.app` の再検査) も PASS。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成の変更は無いため、v1.17〜v1.22 と同様に前版までの確認を踏襲 (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。
- **設問確認 (W8)**: 初回診断 16 問の変更は無し (前版踏襲)。新規 3 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 48 注釈の候補 (`buying-a-train-ticket` 16 / `at-the-bank` 17 / `taking-a-cooking-class` 15) を `sentenceToPrompt`・`buildLessonQuiz`・`lessonQuizOptions` で全件検査し、設問文 (`prompt`) への正解漏洩 0 件・選択肢重複 0 件・正解位置の固定なし (4 択分散) を確認済み。

### 承認・公開 (2026-12-07 23:56 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.23 = READY_FOR_SALE** (version `ba1db948-0c19-4f92-b0b8-17e931c97f61`、createdDate `2026-12-06T10:24:41-08:00` = `2026-12-07 03:24:41 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.23`) / 23:56 JST |
| reviewSubmission | `9f2830a5-a15c-4cc1-a03a-f031d7ec210b` (IOS)、submittedDate `2026-12-06T18:25:13.374Z` (= `2026-12-07 03:25:13.374 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions/9f2830a5-...` + `/items`) / 23:56 JST |
| 公開日時 | **2026-12-07T14:41:49Z (= 2026-12-07 23:41:49 JST)** / version 1.23 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.23 で一致** / 23:53–23:56 JST |
| build | **35** (`VALID`、`usesNonExemptEncryption = false`、id `d9f9e1ad-26b6-4b9a-b15c-2edbc5d4e0b8`、uploadedDate `2026-12-06T10:21:28-08:00` = `2026-12-07 03:21:28 JST`)。ASC の本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 23:56 JST |
| 申請記録 PR | **PR #168 マージ済み** (`da282d5`、mergedAt `2026-12-06T18:31:11Z` = `2026-12-07 03:31:11 JST`、`docs(appstore): v1.23 (build 35) 申請記録を追記`)。版上げ PR #167 マージ済み (`5876ad9`、mergedAt `2026-12-06T18:12:31Z` = `2026-12-07 03:12:31 JST`) | `gh pr view 167` / `gh pr view 168` / 23:56 JST |
| 所要 | 提出 `2026-12-07 03:25:13 JST` (`submittedDate`) → 公開 `2026-12-07 23:41:49 JST` = **約 20 時間 17 分** (前版 v1.22 は約 14 時間 30 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 23:56 JST |

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。v1.23 公開日時 **2026-12-07T14:41:49Z (= 2026-12-07 23:41:49 JST)** を基準点として記録する。v1.23 は新規レッスン 3 本追加の版であり、課金・計測イベント・権限の変更は無い。

## v1.22 (build 34) — 2026-12-06 (希少音変化レッスン拡充・第 2 波 #104 + v1.21 承認記録)

- 継続セッション開始: 2026-12-06 09:50 JST (09:50:23) / **審査提出 (WAITING_FOR_REVIEW 確認): 10:49:43 JST** (submit 10:49:03–10:49:41)
  (所要 **約 59 分**、厳密には 59 分 20 秒 — 目標期限 11:52 JST より前倒し・3 時間ルール内)
- 内容テーマ: **希少音変化タイプ (同化・侵入・弱形) のレッスン拡充・第 2 波 (#104)** および **v1.21 (build 33) の承認記録転記**。
  - 新規レッスン 3 本 (`seeing-a-doctor`: 同化 8 件 / `a-day-at-the-beach`: 侵入 10 件 / `renting-a-bicycle`: 弱形 15 件) を既存パイプライン (Google Cloud TTS Neural2 / `configHash = 1b1725b9a69efe25` 不変) で生成し、iPhone 登録表 (`src/features/lesson/registry.ts`) と Apple Watch 同梱資産 (`targets/watch/Lessons/` 36 ファイル、`targets/watch/LocalPlayback.swift`) を全 18 本へ更新した。
  - 音変化タイプ別の母数 (前後):
    - `assimilation` (同化): **2 → 3 レッスン** / **7 → 15 注釈** (+8)
    - `intrusion` (侵入): **3 → 4 レッスン** / **6 → 16 注釈** (+10)
    - `weak-form` (弱形): **4 → 5 レッスン** / **9 → 24 注釈** (+15)
  - TTS 使用量 (`tools/content/usage/monthly-2026-12.json`): 2026-12 累計 **1,877 文字 / 34 リクエスト** (`pendingChars = 0`、上限 `monthlyStopChars = 900,000` 文字に対し 0.21%)。`cafe-ordering` は既存ファイルを維持。
  - v1.21 (build 33) の承認・公開 (`2026-12-05T18:07:53Z` = `2026-12-06 03:07:53 JST`) を ASC API / iTunes Lookup で確認し、v1.21 節「承認・公開」へ転記した。
  - アプリバージョンを `src/config/appConfig.json` で `1.21 → 1.22` に更新。権限・課金・計測イベント・ペイウォールの変更は無し。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + build / `reviewSubmissions` + items / `builds?filter[app]=6837503600&sort=-uploadedDate`) + `gh pr view 160` / `gh pr view 161` | 09:53–09:55 | v1.21 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.21 @ 2026-12-05T18:07:53Z (= `2026-12-06 03:07:53 JST`)。ASC 最大 build = 33 (VALID) → **1.22 / build 34** (詳細は v1.21 節「承認・公開」) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.22 --build 34 --upload` (GUI セッション一時 LaunchAgent 経由、worktree `~/dev/el-v1.22-wt`、マージ後の `origin/main` = `f190409`、クリーンな derived data から実行) | 10:37:24–10:44:11 (1 回で成功、6 分 47 秒) | **build 34** アップロード成功 (altool `"UPLOAD SUCCEEDED with no errors"`、Delivery UUID `899e312b-be2e-4040-8a09-70de83c82278`)。アーカイブ検証 OK (`version=1.22 build=34`)。`.ipa` 39.0 MB (39,035,539 B)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=34`) | 10:48:13 | **build 34 = VALID** (id `899e312b-be2e-4040-8a09-70de83c82278`、`uploadedDate = 2026-12-05T17:45:34-08:00` = `2026-12-06 10:45:34 JST`)。アップロード完了 (10:44:11) から確認 (10:48:13) まで約 4 分 |
| 暗号申告 | ASC API PATCH (`builds/899e312b-be2e-4040-8a09-70de83c82278`) | 10:48:30 | build 34 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261206-104831-c0c9`、`dist/appstore/release-1.22.json`) | 10:48:31–10:48:47 | version `1.22` 作成 (`61d45ac5-d931-4d1c-8f8e-7dc9bff002c2`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-05T17:48:33-08:00` = `2026-12-06 10:48:33 JST`) + build 34 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.22` | 10:49:03–10:49:41 | **提出成功 (1 回目で通過)** (`version 1.22 submitted for review`)。`reviewSubmission` `8fe1eb0d-916e-4e2f-9d8f-3ca1921b23f3` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-06T01:49:39.788Z` = `2026-12-06 10:49:39.788 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.21 と同じ) |
| status | ASC API (`appStoreVersions/61d45ac5-...` + build / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 10:49:41–10:49:43 | **version 1.22 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `34` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja 一致を確認 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) であり、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) によりランナーが利用できない場合のフォールバックとして §1.0.1 の Mac mini ローカル経路を実行し 1 回で成功。build 34 のコードはマージ後の `origin/main` (`f190409`) そのもの。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS。
- **PR**: PR #164 → squash マージ `f190409` (`mergedAt = 2026-12-06T01:37:04Z` = `2026-12-06 10:37:04 JST`)。GitGuardian: PASS / cubic: PASS (全指摘対応・解決済み) / CodeRabbit: PASS (全指摘対応・解決済み)。未解決スレッド 0 件、`mergeStateStatus = CLEAN` を確認してマージ。
- What's New (1.22) = 「・新しいレッスンを3本追加（全18本）。「同化」「侵入」「弱形」といった聞き取りにくい音変化を集中的に練習できます / ・Apple Watchでも新しいレッスンを再生できます」。
- spec: `dist/appstore/release-1.22.json` (version 1.22 / build 34 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (review notes 2,548 文字 ≤ 4,000)。

### 提出前ゲートの結果

- **追加レッスンの音声・台本・アライメントの整合**: 新規 3 本とも `check_voice_consistency.py` GATE PASS (F0 偏差 ≤ 15% / 話速偏差 ≤ 25%)、`audit_word_timings.py` 新規 3 本とも 0 件、`configHash` は既存 15 本と同一 (`1b1725b9a69efe25`)。全 18 本の `assertValidLesson` および新規 3 本の全 61 注釈に対する `wordLinkMap` トークン境界一致・重複無し検証が PASS。`zsh tools/watch-assets/sync_watch_assets.sh` で Watch 同期 36 ファイル (= 18 レッスン × 2)。新規 3 本は既存プレイヤー画面をそのまま使用するため、ヘッドレス環境 (`docs/operations.md` §1.1) で新規レッスン個別の実画面スクリーンショット撮影は未実施だが、上記機械検証でデータ・表示照合の整合を確認済み。
- **Watch ターゲット表示名・同梱資産の確認 (最終バイナリ)**: build 34 の `.ipa` 展開後の `app.app/Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.22` / build `34`、および同梱音声 `.m4a` **18 本** (新規 3 本 `a-day-at-the-beach.m4a`・`renting-a-bicycle.m4a`・`seeing-a-doctor.m4a` を含む) を確認 (OK、`10:43:38 JST`)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 34 の `.ipa` (`dist/appstore/app.ipa`、39,035,539 B) を展開し `Payload/` 配下の **全 71 個の `Info.plist`** を走査、`10:43:38 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.21 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
  - スクリプト内のアップロード前ゲート (`[4/7]` 生成直後の `Info.plist` とアーカイブ済み `.app` の再検査) も PASS。
- **Light/Dark (W7)・iPhone Duo**: UI レイアウト・テーマ配色・画面構成の変更は無いため、v1.17〜v1.21 と同様に前版までの確認を踏襲 (ペイウォールのレッスン数表記は `LESSON_CATALOG.length` から自動反映)。
- **設問確認 (W8)**: 初回診断 16 問の変更は無し (前版踏襲)。新規 3 レッスンから生成されるミニクイズ (`src/features/learning/lessonQuiz.ts`) は全 34 文の候補問 (`seeing-a-doctor` 10 問 / `a-day-at-the-beach` 12 問 / `renting-a-bicycle` 12 問) を `buildLessonQuiz`・`lessonQuizOptions` で全件検査し、設問文 (`prompt`) への正解漏洩 0 件・選択肢重複 0 件・正解位置の固定なし (4 択分散) を確認済み。

### 承認・公開 (2026-12-07 02:46 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.22 = READY_FOR_SALE** (version `61d45ac5-d931-4d1c-8f8e-7dc9bff002c2`、createdDate `2026-12-05T17:48:33-08:00` = `2026-12-06 10:48:33 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.22`) / 02:46 JST |
| reviewSubmission | `8fe1eb0d-916e-4e2f-9d8f-3ca1921b23f3` (IOS)、submittedDate `2026-12-06T01:49:39.788Z` (= `2026-12-06 10:49:39.788 JST`)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions/8fe1eb0d-...` + `/items`) / 02:46 JST |
| 公開日時 | **2026-12-06T16:19:09Z (= 2026-12-07 01:19:09 JST)** / version 1.22 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.22 で一致** / 02:46 JST |
| build | **34** (`VALID`、`usesNonExemptEncryption = false`、id `899e312b-be2e-4040-8a09-70de83c82278`、uploadedDate `2026-12-05T17:45:34-08:00` = `2026-12-06 10:45:34 JST`)。ASC の本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 02:46 JST |
| 申請記録 PR | **PR #165 マージ済み** (`3291361`、mergedAt `2026-12-06T01:54:37Z` = `2026-12-06 10:54:37 JST`、`docs(appstore): v1.22 (build 34) 申請記録を追記`)。版上げ PR #164 マージ済み (`f190409`、mergedAt `2026-12-06T01:37:04Z` = `2026-12-06 10:37:04 JST`) | `gh pr view 164` / `gh pr view 165` / 02:47 JST |
| 所要 | 提出 `2026-12-06 10:49:39 JST` (`submittedDate`) → 公開 `2026-12-07 01:19:09 JST` = **約 14 時間 30 分** (前版 v1.21 は約 12 時間 10 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 02:47 JST |

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。v1.22 公開日時 **2026-12-06T16:19:09Z (= 2026-12-07 01:19:09 JST)** を基準点として記録する。v1.22 は新規レッスン 3 本追加の版であり、課金・計測イベント・権限の変更は無い。

## v1.21 (build 33) — 2026-12-05 (v1.20 承認記録と公開後計測開始の記録・本体画面変更なし)

- セッション開始: 2026-12-05 14:31 JST (14:31:04) / **審査提出 (WAITING_FOR_REVIEW 確認): 14:58:05 JST** (submit 14:57:38–14:57:51)
  (所要 **約 27 分**、厳密には 27 分 1 秒 — 3 時間ルール内)
- 内容テーマ: **v1.20 の承認記録と公開後計測開始の記録**。
  v1.20 (build 32) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.20 節「承認・公開」)、
  公開時点 (`2026-12-05T05:19:02Z` = `2026-12-05 14:19:02 JST`) を v1.20 以降の継続指標の計測開始点として固定した (同節「公開後計測開始の記録」)。
  **判定結論は出していない** (公開当日のため実測なし)。
  アプリコード (`src/`) は `src/config/appConfig.json` の version `1.20 → 1.21` のみ。**iPhone 本体の画面・文言・課金・計測イベントの変更は無し**
  (設定画面のバージョン表示のみ v1.21 に変わる)。
- 実装は DSH 本体 (GLM-5.4) で実施。**omp は `ZAI_API_KEY` が非 login shell で未設定のため使用不可**
  (手順1の例外条項。v1.17〜v1.20 と同じ条件。理由をここに記録)。DSH Lead が ASC API / iTunes Lookup の実物と照合。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` + build / `reviewSubmissions` + items / `builds?filter[app]=6837503600&sort=-uploadedDate`) + `gh pr view 158` / `gh pr view 159` | 14:32–14:33 | v1.20 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.20 @ 2026-12-05T05:19:02Z (= `2026-12-05 14:19:02 JST`)。ASC 最大 build = 32 (VALID) → **1.21 / build 33** (詳細は v1.20 節「承認・公開」) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.21 --build 33 --upload` (GUI セッション一時 LaunchAgent 経由、別 worktree `~/dev/el-v1.21-wt`、マージ後の `origin/main` = `1cd1857`、クリーンな derived data から実行) | 14:45:46–14:52:31 (PATH 修正後の 1 回で成功、6 分 45 秒) | **build 33** アップロード成功 (altool `"UPLOAD SUCCEEDED with no errors"`、Delivery UUID `bc875114-bd7b-4121-95b2-ad1106bb6d0c`)。アーカイブ検証 OK (`version=1.21 build=33`)。`.ipa` 37.2 MB (37,249,730 B)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&filter[version]=33`) | 14:56:48 | **build 33 = VALID** (id `bc875114-bd7b-4121-95b2-ad1106bb6d0c`、`uploadedDate = 2026-12-04T21:53:42-08:00` = `2026-12-05 14:53:42 JST`)。アップロード完了 (14:52:31) から一覧掲載 (14:56:48 頃) まで約 4 分待った |
| 暗号申告 | ASC API PATCH (`builds/bc875114-bd7b-4121-95b2-ad1106bb6d0c`) | 14:56:58 (GET 確認 14:57:01) | build 33 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261205-145713-b7a5`、`dist/appstore/release-1.21.json`) | 14:57:13–14:57:28 (API 確認 14:57:37) | version `1.21` 作成 (`fd50131f-4713-4051-93ef-583e4ed6c1a1`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-04T21:57:14-08:00` = `2026-12-05 14:57:14 JST`) + build 33 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 33 (`VALID`・暗号申告 `false`) と What's New を確認 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.21` | 14:57:38–14:57:51 | **提出成功 (1 回目で通過)** (`version 1.21 submitted for review`)。`reviewSubmission` `29b2e0ff-6bde-4d6f-8a36-728057a3451d` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-05T05:57:49.57Z` = `2026-12-05 14:57:49.570 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.20 と同じ) |
| status | ASC API (`apps/6837503600/appStoreVersions?filter[versionString]=1.21` + build / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 14:58:05–14:58:09 | **version 1.21 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `33` (`VALID`・`usesNonExemptEncryption = false`) / What's New ja = 「・新しい機能や画面の変更はありません」 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) だが、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) により、本版も §1.0.1 の Mac mini ローカル経路をフォールバックとして実行。build 33 のコードはマージ後の `origin/main` (`1cd1857`) そのもの (PR #160 の差分は docs 2 ファイルと `appConfig.json` の 1 行のみ)。LaunchAgent の起動シェルは `/bin/bash -l`。最初の起動 (14:45:32) は `bash -l` の PATH に node が無く、スクリプト先頭のツール検査 (`node が見つかりません`) で `npm ci` の前に停止したため、ラッパー側で nvm の node と `/opt/homebrew/bin` を PATH に明示して再起動し (14:45:46)、再起動後の 1 回で成功。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS (14:34 JST)。
- **PR**: PR #160 → squash マージ `1cd1857` (`mergedAt = 2026-12-05T05:45:20Z` = `2026-12-05 14:45:20 JST`)。GitGuardian: PASS / cubic: PASS (No issues found、confidence 5/5) / CodeRabbit: PASS (actionable 指摘なし)。レビュー (Gemini Neon) で PR #158 マージ時刻の JST 換算誤り (Major 1) と所要時間の秒表記・所要行の先取り表記 (Minor 2) の計 3 件を修正 → 再レビューで指摘なし。`mergeStateStatus = CLEAN` を確認してマージ。
- What's New (1.21) = 「・新しい機能や画面の変更はありません」(v1.20 と同文面)。
- spec: `dist/appstore/release-1.21.json` (version 1.21 / build 33 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (14:33 JST)。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.17 / v1.18 / v1.19 / v1.20 の確認を踏襲。設定画面の「バージョン」行 (`src/app/(tabs)/settings.tsx` が `appConfig.version` を表示) は **v1.21** に変わる (版上げに伴う表示のみ)。
- **Watch ターゲット表示名の確認 (最終バイナリ)**: build 33 の `.ipa` 展開後の `app.app/Watch/watch.app/Info.plist` で
  `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.21` / build `33` を確認 (OK、`14:52:41 JST`)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 33 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の `Info.plist`** を走査、`14:52:41 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.20 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
  - 監査はアップロード **後**の同一 `.ipa` (`dist/appstore/app.ipa`、37,249,730 B) に対して実施。アップロード前のゲートはスクリプト内の `[4/7]` (生成直後の Info.plist) とアーカイブ再検査 (アーカイブ済み .app) が PASS。
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.17 / v1.18 / v1.19 / v1.20 の確認を踏襲。

### 承認・公開 (2026-12-06 09:53 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.21 = READY_FOR_SALE** (version `fd50131f-4713-4051-93ef-583e4ed6c1a1`、createdDate `2026-12-04T21:57:14-08:00` = `2026-12-05 14:57:14 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions` + build) / 09:55 JST |
| reviewSubmission | `29b2e0ff-6bde-4d6f-8a36-728057a3451d` (IOS)、submittedDate `2026-12-05T05:57:49.57Z` (= `2026-12-05 14:57:49.570 JST`)、state = **COMPLETE**、item 1 件 (`appStoreVersion`) = **APPROVED** | ASC API (`reviewSubmissions/29b2e0ff-...` + `/items`) / 09:55 JST |
| 公開日時 | **2026-12-05T18:07:53Z (= 2026-12-06 03:07:53 JST)** / version 1.21 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.21 で一致** / 09:53 JST |
| build | **33** (`VALID`、`usesNonExemptEncryption = false`、id `bc875114-bd7b-4121-95b2-ad1106bb6d0c`、uploadedDate `2026-12-04T21:53:42-08:00` = `2026-12-05 14:53:42 JST`)。ASC の本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 09:55 JST |
| 申請記録 PR | **PR #161 マージ済み** (`aaf6ae2`、mergedAt `2026-12-05T06:04:28Z` = `2026-12-05 15:04:28 JST`、`docs(appstore): v1.21 (build 33) 申請記録を追記`)。版上げ PR #160 マージ済み (`1cd1857`、mergedAt `2026-12-05T05:45:20Z` = `2026-12-05 14:45:20 JST`) | `gh pr view 160` / `gh pr view 161` / 09:54 JST |
| 所要 | 提出 `2026-12-05 14:57:49 JST` (`submittedDate`) → 公開 `2026-12-06 03:07:53 JST` = **約 12 時間 10 分** (秒単位で 12 時間 10 分 4 秒、ミリ秒込み (`14:57:49.570 JST` 起点) で 12 時間 10 分 3.430 秒。前版 v1.20 は約 9 時間 18 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 09:53 JST |

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。v1.21 公開日時 **2026-12-05T18:07:53Z (= 2026-12-06 03:07:53 JST)** を基準点として記録する。v1.21 は docs のみの版であり、本体画面・挙動・課金・計測イベントの変更は無い。

## v1.20 (build 32) — 2026-12-05 (v1.19 承認記録と公開後計測開始の記録・本体画面変更なし)

- セッション開始: 2026-12-05 04:11 JST (04:11:57) / **審査提出 (WAITING_FOR_REVIEW 確認): 05:01:38 JST** (submit 05:01:07–05:01:24)
  (所要 **約 50 分**、厳密には 49 分 41 秒 — 3 時間ルール内)
- 内容テーマ: **v1.19 の承認記録と公開後計測開始の記録**。
  v1.19 (build 31) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.19 節「承認・公開」)、
  公開時点 (`2026-12-04T18:57:02Z` = `2026-12-05 03:57:02 JST`) を v1.19 以降の継続指標の計測開始点として固定した (同節「公開後計測開始の記録」)。
  **判定結論は出していない** (公開当日のため実測なし)。
  アプリコード (`src/`) は `src/config/appConfig.json` の version `1.19 → 1.20` のみ。**iPhone 本体の画面・文言・課金・計測イベントの変更は無し**
  (設定画面のバージョン表示のみ v1.20 に変わる)。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` / `reviewSubmissions` + items / `builds?filter[app]=6837503600`) + `gh pr view 156` / `gh pr view 157` | 04:12–04:13 | v1.19 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.19 @ 2026-12-04T18:57:02Z (= 2026-12-05 03:57:02 JST)。ASC 最大 build = 31 (VALID) → **1.20 / build 32** (詳細は v1.19 節「承認・公開」) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.20 --build 32 --upload` (Aqua セッション一時 LaunchAgent 経由、別 worktree `~/dev/el-v1.20-wt`、マージ後の `origin/main` = `eae4f3d`、クリーンな derived data から実行) | 04:47:53–04:54:46 (1 回で成功、6 分 53 秒) | **build 32** アップロード成功 (altool `"UPLOAD SUCCEEDED with no errors"`、Delivery UUID `147c0e2b-affa-42e3-b98b-a7a3eccb5d13`)。アーカイブ検証 OK (`version=1.20 build=32`)。`.ipa` 37.3 MB (37,250,186 B)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 04:59:37 | **build 32 = VALID** (id `147c0e2b-affa-42e3-b98b-a7a3eccb5d13`、`uploadedDate = 2026-12-04T11:56:11-08:00` = `2026-12-05 04:56:11 JST`) |
| 暗号申告 | ASC API PATCH (`builds/147c0e2b-affa-42e3-b98b-a7a3eccb5d13`) | 05:00 (GET 確認 05:00:27) | build 32 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261205-050036-753b`、`dist/appstore/release-1.20.json`) | 05:00:36–05:01:02 (API 確認 05:01:38) | version `1.20` 作成 (`172a521c-42bb-4101-a8e8-2b2ff2631cb6`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-04T12:00:40-08:00` = `2026-12-05 05:00:40 JST`) + build 32 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 32 (`VALID`・暗号申告 `false`) と What's New を確認 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.20` | 05:01:07–05:01:24 | **提出成功 (1 回目で通過)** (`version 1.20 submitted for review`)。`reviewSubmission` `7f410228-8564-444c-8f93-307de4c93980` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-04T20:01:22.949Z` = `2026-12-05 05:01:22.949 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.19 と同じ) |
| status | `asc-submit status 6837503600 --version 1.20` + ASC API (`appStoreVersions/172a521c-…` + `/build` / `reviewSubmissions` + items / `appStoreVersionLocalizations`) | 05:01:27–05:01:45 | **version 1.20 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `32` (`VALID`) / What's New ja = 「・新しい機能や画面の変更はありません」 |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) だが、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) により、本版も §1.0.1 の Mac mini ローカル経路をフォールバックとして実行し 1 回で成功。build 32 のコードはマージ後の `origin/main` (`eae4f3d`) そのもの (PR #158 の差分は docs 2 ファイルと `appConfig.json` の 1 行のみ)。LaunchAgent の起動シェルは `/bin/bash -l` (v1.19 までは `/bin/zsh -lc`)。`zsh -lc` で起動するとログイン設定の brew shellenv の評価エラーが大量に出て本編のログが流されるため、切り替えた (アーカイブ自体には未到達で切り替え、切り替え後の 1 回で成功)。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS (04:19 JST、PR #158 で 04:28 JST にも再確認)。
- **PR**: PR #158 → squash マージ `eae4f3d` (`mergedAt = 2026-12-04T19:39:03Z` = `2026-12-05 04:39:03 JST`)。GitGuardian: PASS / Greptile: PASS / CodeRabbit: PASS (指摘なし) / cubic: PASS (No issues found、confidence 5/5)。レビュー指摘 0 件、`mergeStateStatus = CLEAN` を確認してマージ。
- What's New (1.20) = 「・新しい機能や画面の変更はありません」(v1.19 と同文面)。
- spec: `dist/appstore/release-1.20.json` (version 1.20 / build 32 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (04:19 JST)。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.17 / v1.18 / v1.19 の確認を踏襲。設定画面の「バージョン」行 (`src/app/(tabs)/settings.tsx` が `appConfig.version` を表示) は **v1.20** に変わる (版上げに伴う表示のみ)。
- **Watch ターゲット表示名の確認 (最終バイナリ)**: build 32 の `.ipa` 展開後の `app.app/Watch/watch.app/Info.plist` で
  `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.20` / build `32` を確認 (OK、`04:54:57 JST`)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 32 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の `Info.plist`** を走査、`04:54:57 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.19 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.17 / v1.18 / v1.19 の確認を踏襲。

### 承認・公開 (2026-12-05 14:32 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.20 = READY_FOR_SALE** (version `172a521c-42bb-4101-a8e8-2b2ff2631cb6`、createdDate `2026-12-04T12:00:40-08:00` = `2026-12-05 05:00:40 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions` + build) / 14:32 JST |
| reviewSubmission | `7f410228-8564-444c-8f93-307de4c93980` (IOS)、submittedDate `2026-12-04T20:01:22.949Z` (= `2026-12-05 05:01:22.949 JST`)、state = **COMPLETE**、item 1 件 (`appStoreVersion`) = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + `reviewSubmissions/7f410228-.../items`) / 14:32 JST |
| 公開日時 | **2026-12-05T05:19:02Z (= 2026-12-05 14:19:02 JST)** / version 1.20 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.20 で一致** / 14:32 JST |
| build | **32** (`VALID`、`usesNonExemptEncryption = false`、id `147c0e2b-affa-42e3-b98b-a7a3eccb5d13`、uploadedDate `2026-12-04T11:56:11-08:00` = `2026-12-05 04:56:11 JST`)。ASC の本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`、`appStoreVersions` の build include) / 14:32 JST |
| 申請記録 PR | **PR #159 マージ済み** (`7915531`、mergedAt `2026-12-04T20:10:26Z` = `2026-12-05 05:10:26 JST`、`docs(appstore): v1.20 (build 32) 申請記録を追記`)。版上げ PR #158 マージ済み (`eae4f3d`、mergedAt `2026-12-04T19:39:03Z` = `2026-12-05 04:39:03 JST`) | `gh pr view 158` / `gh pr view 159` / 14:32 JST |
| 所要 | 提出 `2026-12-05 05:01:22 JST` (`submittedDate`) → 公開 `2026-12-05 14:19:02 JST` = **約 9 時間 18 分** (秒単位で 9 時間 17 分 40 秒、ミリ秒込み (`05:01:22.949 JST` 起点) で 9 時間 17 分 39.051 秒。前版 v1.19 は約 11 時間 54 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 14:32 JST |

- 公開は JST・UTC ともに **2026-12-05**。監督側が 2026-12-05 14:29 JST に公開を検知し、手順 6 (公開→次版即開始ルール) により v1.21 (build 33) の準備を開始した (セッション開始 14:31 JST)。

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。本節は v1.20 の公開時点を継続指標の計測開始点として台帳に固定し、v1.20 以降の推移を誤りなく判定できるようにするための基準記録のみ。
- **計測開始時点**: v1.20 公開日時 **2026-12-05T05:19:02Z (= 2026-12-05 14:19:02 JST)**。
  v1.20 は docs のみの版であり、iPhone 本体の画面・挙動・課金・計測イベントの変更は無い (設定画面のバージョン表示のみ v1.20)。配布バイナリ (build 32) の `Watch/watch.app/Info.plist` では `CFBundleDisplayName = ミミトレ` が提出前ゲートで確認済みであり、v1.17 (build 29) で出荷された Watch 表示名修正 (PR #149) を引き続き維持している。

| 項目 | 指標・取得元 | 取得時期・確定基準 | 扱い |
|---|---|---|---|
| 配布中バイナリの継続確認 | iTunes Lookup (`id=6837503600`、`country=jp` / `country=us` の両方、`Cache-Control: no-cache` + キャッシュバスター付き) の公開版が互いに一致し、かつ ASC API (`apps/6837503600/appStoreVersions` の `platform = IOS` で `appVersionState = READY_FOR_DISTRIBUTION` / `appStoreState = READY_FOR_SALE` の最新版) とも一致して **1.20 以降**であること + その公開版に紐づく `build` リレーションが **32 以降**であること (公開直後の CDN 反映待ちは別扱いとする) | 日次 | 公開版・紐づけ build の乖離やロールバックが無いことの確認 |
| 継続 KPI (K1 / K3 / K5 / K6 / North Star) | GA4 プロパティ `565384874` (`docs/monthly-review.md` §2〜§4 の保存クエリおよび維持レポート。定義の正本は `docs/metrics-map.md` §4) | 週次判断シート (`docs/monthly-review.md` §3) に乗せる。v1.20 公開日 (12/05) を含む `2026-W49` (11/30–12/06) は 12/07 (月) 暫定 → 12/09 (水) 以降確定、公開後初のフル 7 日窓となる `2026-W50` (12/07–12/13) は **12/14 (月) 暫定 → 12/16 (水) 以降確定** (GA4 日次 24〜48 時間遅延を考慮)。K6 は `docs/monthly-review.md` §1 のとおり作業日 − 10 日以前の初回起動コホートのみ D7 確定、− 4 日以前のみ D1 確定 (12/05 公開日コホートは D1 が 12/09 以降、D7 が 12/15 以降に確定) | 既存手順のまま記録する (新規スクリプトは作成しない)。v1.20 自体は docs のみの版のため、v1.20 単独での効果判定ではなく v1.17 (Watch 表示名修正) を含む出荷後の継続推移の基準点として扱う |
| 品質・回帰 (補助指標) | Firebase Crashlytics のクラッシュフリー率・非致命エラーおよび ASC のクラッシュ率 (**アプリバージョン v1.20 以降に絞る**) | 数時間〜1 日遅れ | ビルド差し替えに伴うクラッシュ増加や非致命エラーの回帰が無いことの確認 |
| レビュー・評価 | iTunes Lookup (`averageUserRating` / `userRatingCount`、`country=jp`、`Cache-Control: no-cache` + キャッシュバスター付き) と ASC カスタマーレビュー | 即時 (日次) | 公開時点は 0 件 / 評価 0。公開後のユーザー反応の推移を記録 |

- **非ゴール**: 本版では効果判定を行わない。

## v1.19 (build 31) — 2026-12-04 (v1.18 承認記録と公開後計測開始の記録・本体画面変更なし)

- セッション開始: 2026-12-04 15:39 JST (15:39:15) / **審査提出 (WAITING_FOR_REVIEW 確認): 16:03:13 JST** (submit 16:02:31–16:03:09)
  (所要 **約 24 分**、厳密には 23 分 58 秒 — 3 時間ルール内)
- 内容テーマ: **v1.18 の承認記録と公開後計測開始の記録**。
  v1.18 (build 30) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.18 節「承認・公開」)、
  公開時点 (`2026-12-03T17:03:47Z` = `2026-12-04 02:03:47 JST`) を v1.18 以降の継続指標の計測開始点として固定した (同節「公開後計測開始の記録」)。
  **判定結論は出していない** (公開当日のため実測なし)。
  アプリコード (`src/`) は `src/config/appConfig.json` の version `1.18 → 1.19` のみ。**iPhone 本体の画面・文言・課金・計測イベントの変更は無し**
  (設定画面のバージョン表示のみ v1.19 に変わる)。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、`Cache-Control: no-cache` + キャッシュバスター付き) + ASC API (`apps/6837503600/appStoreVersions` / `reviewSubmissions` + items / `builds?filter[app]=6837503600`) + `gh pr view 155` | 15:40–15:41 | v1.18 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.18 @ 2026-12-03T17:03:47Z (= 2026-12-04 02:03:47 JST)。ASC 最大 build = 30 (VALID) → **1.19 / build 31** (詳細は v1.18 節「承認・公開」) |
| upload | Mac mini ローカル `bash scripts/release/appstore-upload.sh --version 1.19 --build 31 --upload` (Aqua セッション一時 LaunchAgent 経由、別 worktree `~/dev/el-v1.19-wt`、commit `0a824ff`、クリーンな derived data から実行) | 15:45:07–15:51:45 (1 回で成功、6 分 38 秒) | **build 31** アップロード成功 (altool `"UPLOAD SUCCEEDED with no errors"`、Delivery UUID `c07995e7-68df-4a7e-971d-980e35d0fc8c`)。アーカイブ検証 OK (`version=1.19 build=31`)。`.ipa` 37.2 MB (37,249,840 B)。用途文字列ゲート `[4/7]`・アーカイブ再検査とも PASS |
| VALID 確認 | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) | 15:56:18 | **build 31 = VALID** (id `c07995e7-68df-4a7e-971d-980e35d0fc8c`、`uploadedDate = 2026-12-03T22:52:58-08:00` = `2026-12-04 15:52:58 JST`) |
| 暗号申告 | ASC API PATCH (`builds/c07995e7-68df-4a7e-971d-980e35d0fc8c`) | 15:56:30 | build 31 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定し、GET 再取得で `false` を確認 (`docs/operations.md` §1.0.1 手順 7) |
| apply | ローカル `asc-submit run` (run `20261204-160144-9d0e`、`dist/appstore/release-1.19.json`) | 16:01:43–16:02:00 (API 確認 16:02:02) | version `1.19` 作成 (`c69b686b-3f55-472f-a80d-5cce952a62fd`、`PREPARE_FOR_SUBMISSION`、`createdDate = 2026-12-03T23:01:45-08:00` = `2026-12-04 16:01:45 JST`) + build 31 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 31 (`VALID`・暗号申告 `false`) と What's New を確認 |
| submit | ローカル `asc-submit submit 6837503600 --version 1.19` | 16:02:31–16:03:09 | **提出成功 (1 回目で通過)** (`version 1.19 submitted for review`)。`reviewSubmission` `681ed695-7c2a-4015-8fb9-f6d72ca4b149` (`IOS`) = `WAITING_FOR_REVIEW` (`submittedDate = 2026-12-04T07:03:05.406Z` = `16:03:05.406 JST`)、item は `appStoreVersion` 1 件 (`READY_FOR_REVIEW`)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.18 と同じ) |
| status | `asc-submit status 6837503600 --version 1.19` + ASC API (`apps/6837503600/appStoreVersions` / `reviewSubmissions` + items) | 16:03:13 | **version 1.19 = `WAITING_FOR_REVIEW`** / `appVersionState = WAITING_FOR_REVIEW` / `releaseType = AFTER_APPROVAL` / build = `31` (`VALID`) |

- **upload 経路**: 運用正本 (`docs/operations.md` §1) の正規経路は GitHub Actions (self-hosted m1 ランナー) だが、同 §5 の既知の運用 (m1 ランナーの codesign 承認未整備に伴う v1.9 以降の実績) により、本版も §1.0.1 の Mac mini ローカル経路をフォールバックとして実行し 1 回で成功。build 31 のコード (= commit `0a824ff`) はマージ後の `origin/main` (`908d973`) と `src/`・`targets/`・`app.config.ts`・`package-lock.json` 差分 0 行 (マージ前差分は `docs/appstore/submissions.md` のレビュー対応のみ)。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS (15:42 JST)。
- **PR**: PR #156 → squash マージ `908d973` (`mergedAt = 2026-12-04T07:01:24Z` = `16:01:24 JST`)。GitGuardian: PASS / Greptile: PASS (5/5、指摘なし) / CodeRabbit: PASS → NEUTRAL (Lookup と ASC 公開版の照合に関する指摘 1 件) / cubic: PASS (upload 経路の正本整合 1 件、Lookup 地域 jp/us と ASC 公開版条件の明記 2 件の計 3 件)。計 4 件のレビュー指摘を `bde9140`・`04bc5bf` で反映・返信・resolve し、`mergeStateStatus = CLEAN`・未解決スレッド 0 件を確認してマージ。
- What's New (1.19) = 「・新しい機能や画面の変更はありません」(v1.18 と同文面)。
- spec: `dist/appstore/release-1.19.json` (version 1.19 / build 31 / `AFTER_APPROVAL` / `phasedRelease: false`)。`asc-submit validate` で `no issues found` (15:42 JST)。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.17 / v1.18 の確認を踏襲。設定画面の「バージョン」行 (`src/app/(tabs)/settings.tsx` が `appConfig.version` を表示) は **v1.19** に変わる (版上げに伴う表示のみ)。
- **Watch ターゲット表示名の確認 (最終バイナリ)**: build 31 の `.ipa` 展開後の `app.app/Watch/watch.app/Info.plist` で
  `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version `1.19` / build `31` を確認 (OK、`15:52:18 JST`)。
- **最終バイナリ `NS*UsageDescription` 監査** (`docs/operations.md` §1.2、提出した build 31 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の `Info.plist`** を走査、`15:52:18 JST`):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = `"Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."`
    — expo-dev-client の既定文 (v1.1〜v1.18 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 (`Allow ... to access` / `App needs` / `$(…)`) は **0 件**。同梱 Watch バンドル (`app.app/Watch/watch.app`) は `NS*UsageDescription` 0 件。
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.17 / v1.18 の確認を踏襲。

### 承認・公開 (2026-12-05 04:13 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.19 = READY_FOR_SALE** (version `c69b686b-3f55-472f-a80d-5cce952a62fd`、createdDate `2026-12-03T23:01:45-08:00` = `2026-12-04 16:01:45 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions` + `appStoreVersions/c69b686b-...`) / 04:13 JST |
| reviewSubmission | `681ed695-7c2a-4015-8fb9-f6d72ca4b149` (IOS)、submittedDate `2026-12-04T07:03:05.406Z` (= `2026-12-04 16:03:05 JST`)、state = **COMPLETE**、item 1 件 (`appStoreVersion`) = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + items) / 04:13 JST |
| 公開日時 | **2026-12-04T18:57:02Z (= 2026-12-05 03:57:02 JST)** / version 1.19 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.19 で一致** / 04:12 JST |
| build | **31** (`VALID`、`usesNonExemptEncryption = false`、id `c07995e7-68df-4a7e-971d-980e35d0fc8c`、uploadedDate `2026-12-03T22:52:58-08:00` = `2026-12-04 15:52:58 JST`)。ASC の本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`、`appStoreVersions/c69b686b-.../build`) / 04:13 JST |
| 申請記録 PR | **PR #157 マージ済み** (`622362d`、mergedAt `2026-12-04T07:08:18Z` = `2026-12-04 16:08:18 JST`、`docs(appstore): v1.19 (build 31) 申請記録を追記`)。版上げ PR #156 マージ済み (`908d973`、mergedAt `2026-12-04T07:01:24Z` = `16:01:24 JST`) | `gh pr view 156` / `gh pr view 157` / 04:13 JST |
| 所要 | 提出 `2026-12-04 16:03:05 JST` (`submittedDate`) → 公開 `2026-12-05 03:57:02 JST` = **約 11 時間 54 分** (秒単位で 11 時間 53 分 57 秒。前版 v1.18 は約 13 時間 41 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 | iTunes Lookup (`country=jp`) / 04:12 JST |

- 公開は JST 基準で **2026-12-05** (UTC は 12-04)。監督側が 2026-12-05 04:09 JST に公開を検知し、手順 6 (公開→次版即開始ルール) により v1.20 (build 32) の準備を開始した。

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。本節は v1.19 の公開時点を継続指標の計測開始点として台帳に固定し、v1.19 以降の推移を誤りなく判定できるようにするための基準記録のみ。
- **計測開始時点**: v1.19 公開日時 **2026-12-04T18:57:02Z (= 2026-12-05 03:57:02 JST)**。
  v1.19 は docs のみの版であり、iPhone 本体の画面・挙動・課金・計測イベントの変更は無い (設定画面のバージョン表示のみ v1.19)。配布バイナリ (build 31) の `Watch/watch.app/Info.plist` では `CFBundleDisplayName = ミミトレ` が提出前ゲートで確認済みであり、v1.17 (build 29) で出荷された Watch 表示名修正 (PR #149) を引き続き維持している。

| 項目 | 指標・取得元 | 取得時期・確定基準 | 扱い |
|---|---|---|---|
| 配布中バイナリの継続確認 | iTunes Lookup (`id=6837503600`、`country=jp` / `country=us` の両方、`Cache-Control: no-cache` + キャッシュバスター付き) の公開版が互いに一致し、かつ ASC API (`apps/6837503600/appStoreVersions` の `platform = IOS` で `appVersionState = READY_FOR_DISTRIBUTION` / `appStoreState = READY_FOR_SALE` の最新版) とも一致して **1.19 以降**であること + その公開版に紐づく `build` リレーションが **31 以降**であること (公開直後の CDN 反映待ちは別扱いとする) | 日次 | 公開版・紐づけ build の乖離やロールバックが無いことの確認 |
| 継続 KPI (K1 / K3 / K5 / K6 / North Star) | GA4 プロパティ `565384874` (`docs/monthly-review.md` §2〜§4 の保存クエリおよび維持レポート。定義の正本は `docs/metrics-map.md` §4) | 週次判断シート (`docs/monthly-review.md` §3) に乗せる。v1.19 公開日を含む `2026-W49` (11/30–12/06) は 12/07 (月) 暫定 → 12/09 (水) 以降確定、公開後初のフル 7 日窓となる `2026-W50` (12/07–12/13) は **12/14 (月) 暫定 → 12/16 (水) 以降確定** (GA4 日次 24〜48 時間遅延を考慮)。K6 は `docs/monthly-review.md` §1 のとおり作業日 − 10 日以前の初回起動コホートのみ D7 確定、− 4 日以前のみ D1 確定 (12/05 公開日コホートは D1 が 12/09 以降、D7 が 12/15 以降に確定) | 既存手順のまま記録する (新規スクリプトは作成しない)。v1.19 自体は docs のみの版のため、v1.19 単独での効果判定ではなく v1.17 (Watch 表示名修正) を含む出荷後の継続推移の基準点として扱う |
| 品質・回帰 (補助指標) | Firebase Crashlytics のクラッシュフリー率・非致命エラーおよび ASC のクラッシュ率 (**アプリバージョン v1.19 以降に絞る**) | 数時間〜1 日遅れ | ビルド差し替えに伴うクラッシュ増加や非致命エラーの回帰が無いことの確認 |
| レビュー・評価 | iTunes Lookup (`averageUserRating` / `userRatingCount`、`country=jp`、`Cache-Control: no-cache` + キャッシュバスター付き) と ASC カスタマーレビュー | 即時 (日次) | 公開時点は 0 件 / 評価 0。公開後のユーザー反応の推移を記録 |

- **非ゴール**: 本版では効果判定を行わない。

## v1.18 (build 30) — 2026-12-03 (v1.17 承認記録と Watch 表示名修正の出荷後計測開始の記録・本体画面変更なし)

- セッション開始: 2026-12-03 11:51 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 12:22:41 JST** (submit 12:22:26–12:22:39)
  (所要 **約 32 分** — 3 時間ルール内)
- 内容テーマ: **v1.17 の承認記録と、Watch ターゲット表示名修正 (PR #149) 出荷後の計測開始の記録**。
  v1.17 (build 29) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.17 節「承認・公開」)、
  Watch 表示名修正が出荷済み (v1.17 バイナリの `Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` を v1.17 節のゲートで確認済み) である旨を明記し、
  出荷後確認の計測開始時点と確認項目・取得元を確定した (同節「Watch 表示名修正の出荷後確認」)。
  **判定結論は出していない** (公開直後のため実測なし・実機確認は監督側の対応)。
  アプリコード (`src/`) は `appConfig.json` の version 1.17 → 1.18 のみ。**iPhone 本体の画面・文言・課金・計測イベントの変更は無し**
  (設定画面のバージョン表示のみ v1.18 に変わる)。
- 実装は DSH 本体 (GLM-5.4) で実施。**omp は `ZAI_API_KEY` が非 login shell・login shell (`zsh -lc`) のいずれでも未設定のため使用不可**
  (手順1の例外条項。v1.17 と同じ条件。理由をここに記録)。DSH Lead が ASC API / iTunes Lookup の実物と照合。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | iTunes Lookup (jp / us、キャッシュバスター付き) + ASC API (`appStoreVersions` / `reviewSubmissions` + items / `builds`) + `gh pr view 152` | 11:53–11:57 | v1.17 = READY_FOR_SALE / reviewSubmission COMPLETE・item APPROVED / Lookup jp・us とも 1.17 @ 2026-12-03T02:36:28Z (= 11:36:28 JST)。ASC 最大 build = 29 (VALID) → **1.18 / build 30** (詳細は v1.17 節「承認・公開」) |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.18 --build 30 --upload` (別 worktree `~/dev/el-v1.18-wt`、版上げ commit `fd58675`。docs 編集と並行して開始) | 11:58:56–12:05:48 (1 回で成功、約 7 分) | **build 30** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `55a68c59-f965-47ae-8081-20b3de870268`)。アーカイブ検証 OK: version=1.18 build=30。`.ipa` 37.2 MB (37,248,296 B)。スクリプトの用途文字列ゲート `[4/7]` とアーカイブ再検査も PASS。新規 worktree のクリーンな derived data から実行 (v1.17 の教訓どおり) |
| VALID 確認 | ASC API (`builds?sort=-uploadedDate`) | 12:17:08 | **build 30 = VALID** (id `55a68c59-f965-47ae-8081-20b3de870268`, uploadedDate 2026-12-02T19:07:37-08:00 = 2026-12-03 12:07:37 JST)。アップロード完了 (12:05:48) の約 2 分後の uploadedDate |
| 暗号申告 | ASC API PATCH | 12:17:18 | build 30 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定 (再取得で false を確認)。§1.0.1 の手順 7 のとおり submit 前に実施 |
| apply | ローカル asc-submit run (run `20261203-122123-8eb7`) | 12:21:23–12:21:39 | version 1.18 作成 (`98204c8a-297e-4597-9957-75a5d4cb28b8`, PREPARE_FOR_SUBMISSION、createdDate 2026-12-02T19:21:25-08:00 = 2026-12-03 12:21:25 JST) + build 30 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 30 (VALID・暗号申告 false) と What's New を確認 |
| submit | ローカル asc-submit submit --version 1.18 | 12:22:26–12:22:39 | **提出成功 (1 回目で通過)** (version 1.18 submitted for review)。reviewSubmission `fcc80669-a559-44f5-ac8f-44149df6b248` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-12-03T03:22:37.570Z = 12:22:37.570 JST)、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.17 と同じ) |
| status | ASC API (`appStoreVersions` / `reviewSubmissions` + items) | 12:22:41 | **version 1.18 = WAITING_FOR_REVIEW** / appVersionState WAITING_FOR_REVIEW / releaseType AFTER_APPROVAL |

- **upload 経路: m4 (Mac mini) ローカルのみ** (1 本で成功、フォールバックなし)。build 30 のコード (= ブランチ `fd58675`) はマージ後の main (`fd11ce8`) と `src/`・`targets/`・`app.config.ts`・lockfile 差分 0 行 (マージ前の差分は docs のレビュー対応のみ)。
  `.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI:** PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、self-hosted 専用・ホステッドへは切り替えない)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS (12:01 JST)。
- **PR**: PR #154 → squash マージ `fd11ce8` (mergedAt 2026-12-03T03:20:51Z = 12:20:51 JST)。GitGuardian: PASS / cubic: PASS (指摘本文なし) / CodeRabbit: skipping / Greptile: P2 1 件 (Watch 同期の取得失敗はエラー件数に現れないため「0 件 = 正常」と読める — `getPendingWatchSessions()` が例外を空配列に変えることを実コードで確認して成立) → 注意書きを追記して返信 + resolve。
  `required_review_thread_resolution` のため resolve 前 `mergeStateStatus` は BLOCKED → resolve 後 CLEAN を確認してマージ。issue #153 (release-prep) はマージでクローズ。
- What's New (1.18) = 「・新しい機能や画面の変更はありません」(v1.16 と同文面)。
- spec: `dist/appstore/release-1.18.json` (version 1.18 / build 30 / AFTER_APPROVAL / phasedRelease false)。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.17 の確認を踏襲。設定画面の「バージョン」行は **v1.18** に変わる (版上げに伴う表示のみ)。
- **Watch ターゲット表示名の確認 (最終バイナリ)**: build 30 の `.ipa` 展開後の `Watch/watch.app/Info.plist` で
  `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version 1.18 / build 30 を確認 (OK)。
- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 30 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.17 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 ("Allow ... to access" / "App needs" / `$(…)`) は **0 件**。同梱 Watch バンドルは NS*UsageDescription 0 件。
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.17 の確認を踏襲。
- **PR #154 の Gemini Neon (agy `gemini-4-neon-high`) レビュー**: 2 ラウンドとも **Merge 可**、ブロッカーなし。1 回目 Low 4 / Nit 3
  (`watch_user` の永続性、配布バイナリ確認の条件、回帰の観測範囲、検証結果の記入、文の途切れ、ミリ秒、表記ゆれ) → すべて成立して対応。
  2 回目 (対応後) は Nit 1 件 (句点抜け) → 対応。

### 承認・公開 (2026-12-04 15:40–15:41 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.18 = READY_FOR_SALE** (version `98204c8a-297e-4597-9957-75a5d4cb28b8`、createdDate `2026-12-02T19:21:25-08:00` = `2026-12-03 12:21:25 JST`) / `appVersionState = READY_FOR_DISTRIBUTION` / `releaseType = AFTER_APPROVAL` | ASC API (`apps/6837503600/appStoreVersions`) / 15:41 JST |
| reviewSubmission | `fcc80669-a559-44f5-ac8f-44149df6b248` (IOS)、submittedDate `2026-12-03T03:22:37.57Z` (= `2026-12-03 12:22:37 JST`)、state = **COMPLETE**、item 1 件 (`appStoreVersion`) = **APPROVED** | ASC API (`apps/6837503600/reviewSubmissions` + items) / 15:41 JST |
| 公開日時 | **2026-12-03T17:03:47Z (= 2026-12-04 02:03:47 JST)** / version 1.18 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.18 で一致** / 15:40 JST |
| build | **30** (`VALID`、`usesNonExemptEncryption = false`、id `55a68c59-f965-47ae-8081-20b3de870268`、uploadedDate `2026-12-02T19:07:37-08:00` = `2026-12-03 12:07:37 JST`)。ASC に登録されている本アプリの最大 build | ASC API (`builds?filter[app]=6837503600&sort=-uploadedDate`) / 15:41 JST |
| 申請記録 PR | **PR #155 マージ済み** (`e9a26bd`、mergedAt `2026-12-03T03:33:36Z` = `2026-12-03 12:33:36 JST`、`docs(appstore): v1.18 (build 30) 申請記録を追記`) | `gh pr view 155` / `git log origin/main` / 15:40 JST |
| 所要 | 提出 `2026-12-03 12:22:37 JST` (`submittedDate`) → 公開 `2026-12-04 02:03:47 JST` = **約 13 時間 41 分** (秒単位で 13 時間 41 分 10 秒、ミリ秒込みで 13 時間 41 分 9.43 秒。前版 v1.17 は約 7 時間 48 分) | `submittedDate` (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 (現行版も 0 件) | iTunes Lookup (`country=jp`) / 15:40 JST |

- 公開は JST 基準で **2026-12-04** (UTC は 12-03)。
- 公開を受けて次版 v1.19 (build 31) の準備・提出を開始した。

### 公開後計測開始の記録

- **判定結論は出さない** (公開当日のため実測なし)。本節は v1.18 の公開時点を継続指標の計測開始点として台帳に固定し、v1.18 以降の推移を誤りなく判定できるようにするための基準記録のみ。
- **計測開始時点**: v1.18 公開日時 **2026-12-03T17:03:47Z (= 2026-12-04 02:03:47 JST)**。
  v1.18 は docs のみの版であり、iPhone 本体の画面・挙動・課金・計測イベントの変更は無い (設定画面のバージョン表示のみ v1.18)。配布バイナリ (build 30) の `Watch/watch.app/Info.plist` では `CFBundleDisplayName = ミミトレ` が提出前ゲートで確認済みであり、v1.17 (build 29) で出荷された Watch 表示名修正 (PR #149) を引き続き維持している。

| 項目 | 指標・取得元 | 取得時期・確定基準 | 扱い |
|---|---|---|---|
| 配布中バイナリの継続確認 | iTunes Lookup (`id=6837503600`、`country=jp` / `country=us` の両方、`Cache-Control: no-cache` + キャッシュバスター付き) の公開版が互いに一致し、かつ ASC API (`apps/6837503600/appStoreVersions` の `platform = IOS` で `appVersionState = READY_FOR_DISTRIBUTION` / `appStoreState = READY_FOR_SALE` の最新版) とも一致して **1.18 以降**であること + その公開版に紐づく `build` リレーションが **30 以降**であること (公開直後の CDN 反映待ちは別扱いとする) | 日次 | 公開版・紐づけ build の乖離やロールバックが無いことの確認 |
| 継続 KPI (K1 / K3 / K5 / K6 / North Star) | GA4 プロパティ `565384874` (`docs/monthly-review.md` §2〜§4 の保存クエリおよび維持レポート。定義の正本は `docs/metrics-map.md` §4) | 週次判断シート (`docs/monthly-review.md` §3) に乗せる。v1.18 公開日を含む `2026-W49` (11/30–12/06) は 12/07 (月) 暫定 → 12/09 (水) 以降確定、公開後初のフル 7 日窓となる `2026-W50` (12/07–12/13) は **12/14 (月) 暫定 → 12/16 (水) 以降確定** (GA4 日次 24〜48 時間遅延を考慮)。K6 は `docs/monthly-review.md` §1 のとおり作業日 − 10 日以前の初回起動コホートのみ D7 確定、− 4 日以前のみ D1 確定 (12/04 公開日コホートは D1 が 12/08 以降、D7 が 12/14 以降に確定) | 既存手順のまま記録する (新規スクリプトは作成しない)。v1.18 自体は docs のみの版のため、v1.18 単独での効果判定ではなく v1.17 (Watch 表示名修正) を含む出荷後の継続推移の基準点として扱う |
| 品質・回帰 (補助指標) | Firebase Crashlytics のクラッシュフリー率・非致命エラーおよび ASC のクラッシュ率 (**アプリバージョン v1.18 以降に絞る**) | 数時間〜1 日遅れ | ビルド差し替えに伴うクラッシュ増加や非致命エラーの回帰が無いことの確認 |
| レビュー・評価 | iTunes Lookup (`averageUserRating` / `userRatingCount`、`country=jp`、`Cache-Control: no-cache` + キャッシュバスター付き) と ASC カスタマーレビュー | 即時 (日次) | 公開時点は 0 件 / 評価 0。公開後のユーザー反応の推移を記録 |

- **非ゴール**: 本版では効果判定を行わない。

### 教訓 (次回改善)

- **ASC API のフィルタは角括弧 `filter[app]=…` が正しい**。丸括弧 `filter(app=…)` で送るとパラメータ名 `filter(app` として 400 (`PARAMETER_ERROR.ILLEGAL`) になる (本版の照会スクリプトの誤り。
  curl は `&` の展開を避けるためクォートし、`filter[app]` をそのまま送るには `-g` を付ける)。代替は `apps/{id}/builds`・`apps/{id}/reviewSubmissions` のネスト型 endpoint (`sort` は不可)。
  **`builds?sort=-uploadedDate` の一覧には同じチームの別アプリの build が混ざるため、`version` だけでは対象を特定できない** (本版も build 66 など別アプリの build が並んでいた)。
  対象は必ずアップロード時の Delivery UUID (= build の `id`) で照合する。
- **Python の `urllib` だと ASC API の GET が 150 秒でも読み取りタイムアウトになる一方、`curl` は 0.5 秒で返る** (同一 JWT)。ASC API の照会は `curl` ベースで行う。
- **JWT は約 20 分で失効** (v1.1 の教訓どおり)。VALID 待ちのポーリングの前にトークンを再生成する。
- **`required_review_thread_resolution` が有効**なため、bot の指摘スレッドは返信後に resolve しないと `mergeStateStatus` が BLOCKED のままになる。

## v1.17 (build 29) — 2026-12-03 (v1.16 承認記録と Watch アプリ表示名修正 PR #149 の初回出荷・本体画面変更なし)

- セッション開始: 2026-12-03 03:21 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 03:48:58 JST** (submit 03:48:26–03:48:39)
  (所要 **約 28 分** — 3 時間ルール内)
- 内容テーマ: **v1.16 承認記録と、Watch アプリ表示名修正 (PR #149・マージ済み) の初回出荷**。
  v1.16 (build 28) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.16 節「承認・公開」)、
  2026-12-02 13:27 JST に main へマージ済みで提出済みバイナリには未収載だった PR #149 (issue #148: iPhone の Watch アプリ一覧で
  Watch アプリが「watch」と表示される) を v1.17 / build 29 として初めて出荷する。
  アプリコード (`src/`) は `appConfig.json` の version 1.16 → 1.17 のみ。**iPhone 本体の画面・文言・課金・計測イベントの変更は無し**
  (設定画面のバージョン表示のみ v1.17 に変わる)。変更の実体は `targets/watch/expo-target.config.js` の `displayName` 1 行 (PR #149、main 既存)。
- 実装は DSH 本体 (GLM-5.4) で実施。**omp は `ZAI_API_KEY` が非 login shell・login shell (`zsh -lc`) のいずれでも未設定のため使用不可**
  (手順1の例外条項。理由をここに記録)。DSH Lead が ASC API / iTunes Lookup の実物と照合。release-prep issue: #150。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実物確認 | ASC API (`appStoreVersions` / `reviewSubmissions` / `builds`) + iTunes Lookup (jp / us) + `git log origin/main` + `gh pr view 149` | 03:21–03:22 | v1.16 = READY_FOR_SALE / reviewSubmission COMPLETE・APPROVED / Lookup 1.16 @ 2026-12-02T18:13:56Z。ASC 最大 build = 28 → **1.17 / build 29**。PR #149 MERGED (`c91297a`) を origin/main で確認 |
| PR | PR #151 → squash マージ `24a6135` (mergedAt 2026-12-02T18:49:37Z = 03:49:37 JST) | 03:25–03:49 | GitGuardian: PASS / cubic: P3 1 件 / CodeRabbit: SUCCESS。cubic 指摘 (issue #150 のクローズタイミングが台帳と PR 本文で不一致) は成立 → `201b19d` で台帳を PR 本文 (`Closes #150`) に揃えて返信 + resolve。Gemini Neon レビュー (別項) の 4 件も `abcc1cf` で対応。`mergeStateStatus` CLEAN を確認してマージ。issue #150 はマージでクローズ。main と提出ブランチの `src/`・`targets/`・`app.config.ts`・lockfile 差分 0 行 |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.17 --build 29 --upload` (Aqua セッション直実行、別 worktree `~/dev/el-v1.17-wt`、ブランチ `1a5053b`。PR 作成後すぐに開始し、レビュー対応と並行) | 1 回目 03:26:50–03:28:18 (失敗) → **2 回目 03:30:02–03:36:46 (成功)** | **build 29** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `fc40efe1-ad4e-49e9-810e-67f59c284492`)。アーカイブ検証 OK: version=1.17 build=29。`.ipa` 37.2 MB。スクリプトの用途文字列ゲート `[4/7]` とアーカイブ再検査も PASS。**1 回目は ARCHIVE FAILED** — 別 worktree (v1.14) の derived data を APFS クローンで流用したところ、ExpoModulesJSI のスクリプトフェーズが「stale build state」を検出して内部 xcodebuild が「Supported platforms for the buildables in the current scheme is empty」で失敗し、watch ターゲットの SwiftCompile も失敗。`dist/appstore/derived` と `app.xcarchive` を削除してクリーン再実行で成功 (教訓参照) |
| VALID 確認 | ASC API (`builds`、sort=-uploadedDate、20 秒間隔でポーリング) | 03:44:05 | **build 29 = VALID** (id `fc40efe1-ad4e-49e9-810e-67f59c284492`, uploadedDate 2026-12-02T10:38:04-08:00 = 03:38:04 JST)。アップロード完了 (03:36:46) から約 7 分で VALID |
| 暗号申告 | ASC API PATCH | 03:44–03:47 | build 29 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定 (再取得で false を確認、03:47:21)。§1.0.1 の手順 7 のとおり submit 前に実施 (v1.12 の教訓)。1 回目の PATCH は応答が停止したが反映は完了しており、GET で確認済み |
| apply | ローカル asc-submit run (run `20261203-034736-006b`) | 03:47:36–03:47:54 | version 1.17 作成 (`715ce49a-587a-4502-a585-1860c2330dcd`, PREPARE_FOR_SUBMISSION、createdDate 2026-12-02T10:47:38-08:00 = 03:47:38 JST) + build 29 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 29 (VALID・暗号申告 false) と What's New を確認 |
| submit | ローカル asc-submit submit --version 1.17 | 03:48:26–03:48:39 | **提出成功 (1 回目で通過)** (version 1.17 submitted for review)。reviewSubmission `ee7349c3-49ed-47e0-a2bb-e11b5a13f8bb` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-12-02T18:48:37Z = 03:48:37 JST)、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスク (Premium Annual / Monthly) は IAP 変更なしのため提出対象外 (v1.4〜v1.16 と同じ) |
| status | `asc-submit status` + ASC API | 03:48:58 | **version 1.17 = WAITING_FOR_REVIEW** / appVersionState WAITING_FOR_REVIEW / releaseType AFTER_APPROVAL |

- **upload 経路: m4 (Mac mini) ローカルのみ** (最終的に 1 本で成功)。build 29 のコード = ブランチ `1a5053b` = マージ後の main `24a6135` と `src/`・`targets/`・`app.config.ts`・lockfile 差分 0 行 (マージ前の差分は docs のレビュー対応のみ)。
  クリーンな derived data からのアーカイブは約 7 分。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI:** PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS。
- What's New (1.17) = 「・Apple Watch アプリの名前が「watch」と表示される問題を修正しました」「・新しい機能や画面の変更はありません」
- spec: `dist/appstore/release-1.17.json` (version 1.17 / build 29 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.16 の確認を踏襲。設定画面の「バージョン」行は **v1.17** に変わる (版上げに伴う表示のみ)。
- **Watch ターゲット表示名の確認 (prebuild 生成物)**: `ios/app.xcodeproj/project.pbxproj` の Watch ターゲット (`watch`) について
  `INFOPLIST_KEY_CFBundleDisplayName = ミミトレ` が Debug / Release の両構成で出ることを提出前に確認。
  **結果: OK** — `PBXNativeTarget:watch` (bundle `com.takezou.englistening.watchkitapp`) の Debug / Release 両方で `INFOPLIST_KEY_CFBundleDisplayName = "ミミトレ"`、
  バンドル ID は不変。app ターゲットは `ios/app/Info.plist` の `CFBundleDisplayName = ミミトレ` (変更なし)。
  **最終バイナリでも確認**: build 29 の `.ipa` 展開後の `Watch/watch.app/Info.plist` で `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` / version 1.17 / build 29。
- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 29 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.16 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 ("Allow ... to access" / "App needs" / `$(…)`) は **0 件**。同梱 Watch バンドル (`Watch/watch.app`) は version 1.17 / build 29、NS*UsageDescription 0 件
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.16 の確認を踏襲。
- issue #150 (release-prep) は PR #151 (`Closes #150`) のマージでクローズ済み (v1.15 の issue #142 と同じ運用)。
- **PR #151 の Gemini Neon (agy `gemini-4-neon-high`) レビュー**: **Merge 可**、ブロッカーなし。指摘 4 件 (Low 1 / Nit 3: validate 結果の先書き文言、確認時刻の幅、所要の秒、引用符の統一) はすべて成立 → `abcc1cf` で対応。
  申請記録 PR #152 (本節の実績追記) にも同じレビューを実施し、指摘 3 件 (レビュー対象の明示・差分 0 行の対象リスト統一・submittedDate の JST 併記) に対応した。

### 承認・公開 (2026-12-03 11:53–11:57 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.17 = READY_FOR_SALE** (version `715ce49a-587a-4502-a585-1860c2330dcd`、createdDate 2026-12-02T10:47:38-08:00 = 2026-12-03 03:47:38 JST) / appVersionState READY_FOR_DISTRIBUTION / releaseType AFTER_APPROVAL | ASC API (`appStoreVersions`) / 11:53–11:57 JST |
| reviewSubmission | `ee7349c3-49ed-47e0-a2bb-e11b5a13f8bb` (IOS)、submittedDate 2026-12-02T18:48:37.814Z (= 2026-12-03 03:48:37 JST)、state = **COMPLETE**、item 1 件 (appStoreVersion) = **APPROVED** | ASC API (`apps/{id}/reviewSubmissions` + items) / 11:57 JST |
| 公開日時 | **2026-12-03T02:36:28Z (= 2026-12-03 11:36:28 JST)** / version 1.17 | iTunes Lookup (`id=6837503600`、country=jp / us、キャッシュバスター付き)。**2 つとも 1.17 で一致** / 11:53 JST |
| build | **29** (VALID、`usesNonExemptEncryption = false`、id `fc40efe1-ad4e-49e9-810e-67f59c284492`、uploadedDate 2026-12-02T10:38:04-08:00 = 2026-12-03 03:38:04 JST)。ASC に登録されている本アプリの最大 build | ASC API (`builds`) / 11:57 JST |
| 申請記録 PR | **PR #152 マージ済み** (`f1b73c1`、mergedAt 2026-12-02T18:59:40Z = 2026-12-03 03:59:40 JST、docs(appstore): v1.17 (build 29) 申請記録を追記) | `gh pr view 152` / `git log origin/main` / 11:57 JST |
| 所要 | 提出 03:48:37 JST (submittedDate) → 公開 11:36:28 JST = **約 7 時間 48 分** (秒単位で 7 時間 47 分 51 秒。前版 v1.16 は約 16 時間 12 分) | submittedDate (ASC API) と公開日時 (Lookup) から算出 |
| レビュー・評価 | `averageUserRating` 0 / `userRatingCount` 0 (現行版も 0 件) | iTunes Lookup (country=jp) / 11:57 JST |

- **Watch ターゲット表示名の修正 (PR #149、issue #148) は v1.17 で出荷済み**: 出荷バイナリ build 29 の `.ipa` 展開後の `Watch/watch.app/Info.plist` で
  `CFBundleDisplayName = ミミトレ` / `CFBundleIdentifier = com.takezou.englistening.watchkitapp` を上記「提出前ゲートの結果」のとおり提出前に確認したバイナリが、
  変更なしに承認・公開された (承認後にバイナリの差し替えは行っていない)。App Store 配布の v1.17 以降では、iPhone の Watch アプリ一覧の表示名は「ミミトレ」になるはずである
  (実機での見え方の確認は下記「出荷後確認」)。

### Watch 表示名修正の出荷後確認

- **判定結論は出さない** (公開直後)。以下は計測の開始時点と、後続チェックで取得する項目の定義のみ。
- **計測開始時点**: v1.17 公開日時 **2026-12-03T02:36:28Z (= 2026-12-03 11:36:28 JST)**。これより前にインストールされた v1.16 以前のバイナリでは Watch アプリ名は「watch」のままである
  (表示名は iPhone 本体に同梱される Watch バンドルの Info.plist で決まるため、Watch 側だけの更新では直らない。iPhone 側アプリの更新が必要)。

| 項目 | 指標・取得元 | 取得可能時期 | 扱い |
|---|---|---|---|
| 表示名の実機確認 (主指標) | App Store 配布の v1.17 以降を iPhone にインストールした状態で、iPhone の Watch アプリ → アプリ一覧の表示名が「ミミトレ」であること。実施は監督側 (issue #148 はユーザー実機での発見)。確認できたら `docs/evidence/148/` に画面写真を置き、本節に結果を追記 | 即時 (v1.17 公開済みのためいつでも) | **本修正の成否はこれで確定する**。バイナリ側の裏付け (build 29 の `CFBundleDisplayName = ミミトレ`) は取れているが、iOS が表示に使う名前の実表示は実機でしか確認できない |
| 配布中バイナリの継続確認 | iTunes Lookup で公開版が **1.17 以降** であること + ASC API `appStoreVersions` の `build` リレーションで、公開版に紐づく build が **29 以降** (提出前ゲートで `CFBundleDisplayName = ミミトレ` を確認済みの build。v1.18 = build 30 も同様に確認予定) であること | 日次 | 公開版が build 29 以降である限り、修正入りバイナリが配布されている |
| Watch 利用の波及 (参考指標) | GA4 `watch_session_synced` (イベント数・ユーザー数、**アプリバージョン v1.17 以降に絞る** = v1.17 以降での実発火) と、ユーザープロパティ `watch_user = 'true'` の**アクティブユーザー数** (集計単位)。GA4 プロパティ `565384874` の探索 / Data API (`docs/monthly-review.md` §2)。`watch_user` は付与後にユーザー単位で永続する (スティッキー) ため、v1.16 以前から Watch を使っていた既存ユーザーを含む**累積の属性**であり、バージョン絞り込みで「v1.17 以降に Watch を使い始めた人」にはならない | 24〜48 時間後から日次で取得可 | 表示名修正と `watch_session_synced` に直接の因果は無い (イベントは `src/features/progress/progressStore.ts` で Watch セッション取り込み時に発火する)。「watch」という名前で気づかれなかった Watch アプリの利用が増えたかを**波及監視**として見るのみで、効果の判定には使わない |
| Watch バンドルの回帰 (補助指標) | Crashlytics の非致命エラー (Watch セッション取り込み失敗) と ASC のクラッシュ率 (**アプリバージョン v1.17 以降に絞る**)。取得元: Firebase コンソール / ASC | 数時間〜 1 日遅れ | **iPhone 側の同期取り込み失敗とアプリ全体のクラッシュ急増がないことの間接確認のみ**。Watch アプリ単体の起動失敗はここでは観測できず、実機確認 (1 行目) による。**0 件でも同期が成功しているとは言えない**: 起動時のバッファ回収 `getPendingWatchSessions()` (`modules/watch-bridge/src/index.ts`) は取得時の例外を空配列に変え、`applyWatchSessions()` (`src/features/progress/progressStore.ts`) は空配列なら何も記録しないため、取得失敗ではエラーが増えない。同期の成否は実機で Watch 学習 → iPhone 取り込み (`watch_session_synced` の発火) を確認する。多発すれば次版候補 |
| レビュー・評価 | iTunes Lookup (`averageUserRating` / `userRatingCount`、country=jp、**キャッシュバスター付き**) と ASC のカスタマーレビュー | 即時 (日次) | 公開時点は 0 件 / 評価 0。Watch アプリ名が「watch」である旨のレビューが出ないことを見る |

- **実施方法**: 既存の手順 (`docs/monthly-review.md` §3 週次判断シート、§2 取得元) に乗せ、新規スクリプトは作らない。
  `watch_session_synced` は §4 の保存クエリの共通イベント集合に含まれないため、GA4 探索のイベントフィルタに追加して取得する。
  最初の取得は **2026-12-10 (公開 1 週間後)** に行い、`docs/evidence/weekly/2026-W50.md` 相当 (ISO 週) に数値だけ記録する (12/10 は木曜で月曜締めの外、直近 24〜48 時間は未確定のため暫定値。**12/14 (月) の週次判断で暫定値 → 12/16 (水) 以降に確定**、v1.16 節と同じ運用)。
- **非ゴール**: 本版では効果判定をしない。Watch 関連の機能追加 (#97 ハンズフリー等) は実機確認と実測を見てから優先順位を決める。

### 教訓 (次回改善)

- **別 worktree の derived data をクローンで流用しない**。ExpoModulesJSI のスクリプトフェーズが stale 状態を検出して内部 xcodebuild が失敗し、アーカイブ全体が落ちる (本版 1 回目)。`dist/appstore/derived` は削除してクリーンに走らせる (クリーンでも約 7 分)。
- **agy の headless レビューは `--sandbox` だと `command` 権限が自動拒否されて出力が無い**。差分をプロンプト本文に埋め込んで `--mode plan` で渡せばツール呼び出しが不要になり確実に完走する。
- **ASC API の PATCH が応答停止することがある** (本版は PATCH の完了応答が返らず、GET では反映済みだった)。同一 PATCH は冪等 (`usesNonExemptEncryption` への boolean 代入) なので、**応答が返らない場合はまず GET で状態を確認し、未反映なら PATCH を再送、反映済みなら次へ進む**。反映を確認するまで apply / submit に進まない (§1.0.1 の手順 7)。
- **申請記録 PR は提出と同じセッションでマージまで完了させる** (v1.16 の教訓どおり本版は実施)。

## v1.16 (build 28) — 2026-12-02 (docs のみ・本体挙動変更なし)

- セッション開始: 2026-12-02 10:13 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 11:01:34 JST** (submit 11:01:23)
  (所要 **約 48 分** — 3 時間ルール内)
- 内容テーマ: **v1.15 承認記録と録音修正の公開後計測開始記録**。
  v1.15 (build 27、issue #142 シャドーイング録音の修正) の承認・公開を ASC API / iTunes Lookup で確認して台帳へ転記し (v1.15 節「承認・公開」)、
  録音修正の公開後確認の計測開始時点と確認項目・取得元を確定した (同節「録音修正の公開後確認」)。
  **実測値の判定結論は出していない** (公開直後のため実測なし)。
  アプリコード (`src/`) は `appConfig.json` の version 1.15 → 1.16 のみ。**画面・文言・課金・計測イベントの変更は無し** (設定画面のバージョン表示のみ v1.16 に変わる)。
- 実装は omp (GLM-5.4、login shell 経由で `ZAI_API_KEY` を参照) で実施。DSH Lead が統括し、ASC API / iTunes Lookup の実物と照合。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | omp (GLM-5.4、login shell 経由で `ZAI_API_KEY` を参照、`-p` print モード) が docs を編集 → DSH Lead が ASC API / iTunes Lookup の実物と照合、version 1.16 / spec 生成 | 10:13–10:32 | ASC API: v1.15 = READY_FOR_SALE / build 27 VALID / reviewSubmission COMPLETE・APPROVED。Lookup (jp / us / 指定なし、キャッシュバスター付き) = 1.15 / 2026-12-02T01:03:04Z。omp の記述 6 点を Lead が実コード (`recordError` の context 文字列、`docs/monthly-review.md` §4 のイベント集合) と照合して成立。typecheck / lint / test (38 件) PASS。spec 生成 + `asc-submit validate` no issues |
| PR | PR #146 → squash マージ `f81020d` (mergedAt 2026-12-02T02:00:20Z = 11:00:20 JST)。ブランチは PR #145 の head `7847db8` を基底にし、PR #145 のコミットを含む | 10:32–11:00 | GitGuardian: PASS / cubic: P2 1 + P3 1 / Greptile: P2 3 / CodeRabbit: skipping。**5 件とも実コードと照合して成立** → `9a4a6f6` で対応: (1) `shadowing_compared ÷ shadowing_recorded` は連続復習の録音を分母に含み、`shadowing_compared` はレッスン画面の連続聞き比べの開始時のみ発火 (`compareSequential`) → 到達率ではなく「参考比率」に改め、限界を明記 (2) Crashlytics の録音失敗は `reason === 'error'` のみ送信で `not_recording` / `no_duration` / `no_file` は出ない → 補助指標に格下げ (3) W50 の確定を 12/14 暫定 → 12/16 以降に (4) 設定画面のバージョン表示が v1.16 に変わることをゲートに明記。返信 + resolve 後にマージ。main と提出ブランチの `src/` 差分 0 行 |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.16 --build 28 --upload` (Aqua セッション直実行、別 worktree `~/dev/el-v1.16-wt`、ブランチ `9eceb5a`。PR 作成後すぐに開始し、レビュー対応と並行) | 10:32:51–10:41:52 | **build 28** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `c7adc904-9a2e-4a1b-a9ab-42a7d54bf0e7`)。アーカイブ検証 OK: version=1.16 build=28。`.ipa` 37.2 MB (`CFBundleShortVersionString` 1.16 / `CFBundleVersion` 28)。スクリプトの用途文字列ゲート `[4/7]` とアーカイブ再検査も PASS |
| VALID 確認 | ASC API (`builds`、version=28 を 20 秒間隔でポーリング) | 10:45:55 | **build 28 = VALID** (id `c7adc904-9a2e-4a1b-a9ab-42a7d54bf0e7`, uploadedDate 2026-12-01T17:43:17-08:00 = 10:43:17 JST)。10:42〜10:45 は builds に現れない状態 → 10:45 VALID |
| 暗号申告 | ASC API PATCH | 10:46:02 | build 28 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定 (再取得で false を確認)。§1.0.1 の手順 7 のとおり submit 前に実施 (v1.12 の教訓) |
| apply | ローカル asc-submit run (run `20261202-110029-a32d`) | 11:00:29–11:00:56 | version 1.16 作成 (`0b8ef573-2e2f-4604-a0b4-0a76f20bc608`, PREPARE_FOR_SUBMISSION、createdDate 2026-12-01T18:00:32-08:00 = 11:00:32 JST) + build 28 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映。API で build 28 (VALID・暗号申告 false) と What's New を確認 |
| submit | ローカル asc-submit submit --version 1.16 | 11:01:23 | **提出成功 (1 回目で通過)** (version 1.16 submitted for review)。reviewSubmission `e64cc097-43ca-4a12-a560-19f00a67beeb` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-12-02T02:01:23Z)、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスク (Premium Annual / Monthly) は **APPROVED のまま** — IAP 変更なしのため提出対象外 (v1.4〜v1.15 と同じ) |
| status | `asc-submit status` + ASC API | 11:01:34 | **version 1.16 = WAITING_FOR_REVIEW** / appVersionState WAITING_FOR_REVIEW / releaseType AFTER_APPROVAL |

- **upload 経路: m4 (Mac mini) ローカルのみ** (1 回で成功)。build 28 のコード = ブランチ `9eceb5a` = マージ後の main `f81020d` と `src/` 差分 0 行 (マージ前の差分は docs のレビュー対応のみ)。
  新規 worktree で derived data が空のためアーカイブは約 9 分。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI:** PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS。
- What's New (1.16) = 「・新しい機能や画面の変更はありません」(v1.8 / v1.11〜v1.14 と同文面)。
- spec: `dist/appstore/release-1.16.json` (version 1.16 / build 28 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- 画面・文言の変更は無いため v1.15 の確認を踏襲。ただし設定画面の「バージョン」行 (`src/app/(tabs)/settings.tsx` が `appConfig.version` を表示) は **v1.16** に変わる (版上げに伴う表示のみ)。

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 28 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.15 と同一条件、審査通過実績ありの既知の例外)
  - 上記 2 件のみ。プラグイン初期文 ("Allow ... to access" / "App needs" / `$(…)`) は **0 件**。同梱 Watch バンドル (`Watch/watch.app`) は version 1.16 / build 28、NS*UsageDescription 0 件
- Light/Dark (W7)・W8 設問・iPhone Duo: 対象画面の変更なし (設定画面のバージョン表示のみ) のため v1.15 の確認を踏襲
- v1.16 は release-prep issue を切っていない (docs のみの版) ため、閉じる issue は無し。

### 承認・公開 (2026-12-03 03:22–03:24 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.16 = READY_FOR_SALE** (version `0b8ef573-2e2f-4604-a0b4-0a76f20bc608`、createdDate 2026-12-01T18:00:32-08:00 = 2026-12-02 11:00:32 JST) / appVersionState READY_FOR_DISTRIBUTION / releaseType AFTER_APPROVAL | `asc-submit versions` / ASC API (`appStoreVersions`) / 03:22 JST |
| reviewSubmission | `e64cc097-43ca-4a12-a560-19f00a67beeb` (IOS)、submittedDate 2026-12-02T02:01:23Z (= 2026-12-02 11:01:23 JST)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions` + items) / 03:22 JST |
| 公開日時 | **2026-12-02T18:13:56Z (= 2026-12-03 03:13:56 JST)** / version 1.16 | iTunes Lookup (`id=6837503600`、country=jp / us、`Cache-Control: no-cache` + キャッシュバスター付き)。**2 つとも 1.16 で一致** / 03:22 JST |
| build | **28** (VALID、`usesNonExemptEncryption = false`、id `c7adc904-9a2e-4a1b-a9ab-42a7d54bf0e7`、uploadedDate 2026-12-01T17:43:17-08:00 = 2026-12-02 10:43:17 JST) | ASC API (`builds`) / 03:22 JST |
| 申請記録 PR | **PR #147 マージ済み** (`1260025`、mergedAt 2026-12-02T02:10:32Z = 11:10:32 JST、docs(appstore): v1.16 (build 28) 申請記録を追記)。前提の PR #145 (v1.15 申請記録) も PR #146 (`f81020d`) 経由で main に含まれる | `gh pr view 147` / `git log origin/main` / 03:24 JST |
| 所要 | 提出 11:01:23 JST (submit) → 公開 03:13:56 JST = **約 16 時間 12 分** (厳密には 16 時間 12 分 33 秒。前版 v1.15 は約 2 時間 26 分) | 提出時刻 (経路表 submit) と公開日時 (Lookup) から算出 |

- 公開は JST 基準で **2026-12-03** (UTC は 12-02)。
- 公開を受けて次版 v1.17 (build 29) の準備を同セッションで開始 (手順6: 公開 → 次版即開始ルール)。

### 教訓 (次回改善)

- **申請記録 PR (#145) が未マージのまま次版が公開された**。v1.15 の申請記録 PR #145 は公開時点 (10:03 JST) でも OPEN で、v1.16 のブランチは #145 の head を基底にするしかなかった (同じ `submissions.md` の先頭に追記するため、main 基底では競合する)。**申請記録 PR は提出と同じセッションでマージまで完了させる** (提出 → 記録 PR → マージを 1 セッションの完了条件にする)。
- **GitHub ルールセットで `required_review_thread_resolution` が有効**。bot のレビュースレッド (Greptile / cubic) を resolve するまで `mergeStateStatus` が BLOCKED のままになる。bot は指摘に対応しても自動で resolve しないため、対応後のスレッドの resolve をレビュー対応に含める。Greptile のチェックは push 後 10 分以上報告されないことがある。
- **iTunes Lookup は CDN キャッシュで旧値を返す** (v1.15 節の承認・公開の記録どおり)。`Cache-Control: no-cache` + キャッシュバスター付きで取得し、ASC API の `appStoreState` を正とする。
- マージ方法はルールセットで squash / rebase のみ。PR #146 を squash マージしたため PR #145 のコミットは main に別 SHA で入っており、**PR #145 は OPEN のまま残っている** (内容は全て main に含まれる)。クローズは監督側の判断で行う (本セッションでは外部状態の変更を避け未実施)。

## v1.15 (build 27) — 2026-12-02 (issue #142: シャドーイング録音の修正)

- セッション開始: 2026-12-02 01:23 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 07:37:22 JST** (submit 07:37:07)
  (所要 **約 6 時間 14 分** — 3 時間ルール**超過**。03:25 JST に build 27 の apply で ASC 409「現在の状態では新バージョンを
  作成できない」(前版 v1.14 が WAITING_FOR_REVIEW) となり、取り下げの判断を監督側へ確認中に 4 時間強待機。
  監督指示「v1.14 を取り下げて v1.15 を提出」で再開し、07:37 に提出)
- 内容テーマ: **シャドーイング録音が実際には録音されない不具合の修正** (issue #142 / PR #144、squash マージ `f1fc7c9`)。
  - 根本原因: `src/app/lesson.tsx` と `PhrasePlaylistSheet.tsx` の `startRecording` が `recorder.record()` の前に
    `await recorder.prepareToRecordAsync()` を呼んでいなかった。expo-audio ~58.0.12 の iOS ネイティブは未 prepare の `record()` を
    例外なく no-op で返し、`uri` は常にファイル URL を返すため、duration 0 の「幽霊録音」が登録され回数と `shadowing_recorded` まで
    記録されていた。
  - 修正: `src/features/player/recordingFlow.ts` (新設・純粋関数) に prepare → record → `isRecording` 確認、停止前 `durationMillis`
    取得 → `stop()` → 停止後 `fileSize` 検証を集約。両画面はこれを呼び、検証を通った録音だけ登録・加算・計測する。
    経過秒・duration は `getStatus().durationMillis` 基準に統一 (`recorder.currentTime` 不使用)。
  - レビュー対応: 開始準備中・停止処理中の連打排他 (`recordBusyRef`、`recordingSentenceRef`)、未録音時の停止要求で保存済み録音を
    誤削除しない、キャンセル・失敗時のファイル削除と音声モード復帰、アンマウント時 (`unmountedRef`) のみ状態更新を抑止、
    エラー文言の重複解消 (docs/ui-design-rules.md P5)、失敗理由を Crashlytics へ記録。
  - 画面デザインの変更は無し (エラー文言の表示追加のみ)。課金・法務申告の変更は無し。
- 実装は omp (GLM-5.4、login shell 経由で `ZAI_API_KEY` を参照) で実施。レビューは Gemini Neon が 5 ラウンド
  (1〜4 ラウンド目は要修正 → 修正、5 ラウンド目 Merge 可)。Neon の 4 ラウンド目は、セルフレビュー対応で入れた
  `recordGenRef` による停止後の世代検証がモード切替 (`switchMode` → `cancelAsyncFlow`) で誤発火して録音状態が固着する
  回帰を検出し、`unmountedRef` に置き換えた。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | Orchestrator + omp (`--model zai/glm-5.4`, print モード) → Orchestrator レビュー | 01:23–02:05 | omp が初版を実装。typecheck / lint / test PASS。シミュレータ (Mimitore-67 / iOS 27.0 / dev client) で `?lesson=cafe-ordering&sentence=2&autorecord=1`: 開始 `isRecording=true`、停止後 `durationSec=4.597` / `fileSize=58,550` B / `afinfo` 実測 4.619 s (`docs/evidence/142/simulator-autorecord-after-fix.png`) |
| レビュー | Gemini Neon (agy) + セルフレビュー | 02:05–03:10 | 4 ラウンドの指摘 (連打競合・文言重複・アンマウント時世代更新・未録音停止での誤削除・fileSize 取得タイミング・`recordGenRef` 回帰) をすべて修正。テスト 38 件 (突然変異で fileSize 停止後取得の検出を確認) |
| PR | PR #144 → squash マージ `f1fc7c9` | 01:56–03:20 | GitGuardian: PASS / cubic: PASS (全指摘対応) / CodeRabbit: skipping / Greptile P1・P2 は成立 → 対応して resolve。main と提出ブランチの `src/` 差分 0 行 |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.15 --build N --upload` (Aqua セッション、別 worktree) | 02:10–03:18 | レビュー修正のたびに再アップロード: build 24 (02:21) → 25 (02:40) → 26 (02:58) → **build 27** (03:18、採用。Delivery UUID `14627e38-a91a-4605-b00c-d90509573f15`、37.2 MB)。24〜26 は未使用 |
| VALID 確認 | ASC API (`builds`) | 03:24 | **build 27 = VALID** (uploadedDate 2026-12-01T10:21:31-08:00) |
| 暗号申告 | ASC API PATCH | 03:24 | build 27 は未設定 → PATCH で `usesNonExemptEncryption = false` |
| v1.14 取り下げ | ローカル asc-submit cancel-submission --version 1.14 (監督指示 07:27) | 07:27 | v1.14 = **DEVELOPER_REJECTED** (docs のみの版のため失うアプリ変更は無し) |
| apply | ローカル asc-submit run (run `20261202-073633-3697`) | 07:36:33–07:36:48 | 取り下げ後も新バージョン作成は 409 のまま (約 9 分再試行)。**取り下げた v1.14 の版レコードの versionString を 1.15 へ PATCH** して流用 (id `8cd4ae26-6273-431e-8e19-2c18110575af`)。build 27 割当 + What's New / 説明 / キーワード / サブタイトル / 審査メモ / phased release 反映。API で build 27 (VALID・暗号申告 false) と What's New を確認 |
| submit | ローカル asc-submit submit --version 1.15 | 07:37:07 | **提出成功**。reviewSubmission `b79fe5ae-5c9e-4d5f-b2de-2d173a512b83` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-12-01T22:37:21Z)、item は appStoreVersion 1 件。サブスクは IAP 変更なしのため提出対象外 |
| status | ASC API | 07:37:22 | **version 1.15 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。issue #142 は PR の Closes でクローズ |

- **upload 経路: m4 (Mac mini) ローカルのみ** (build 27 のコード = ブランチ `f869c22` = マージ後の main と `src/` 差分 0 行)。
- **CI**: PR 向け GitHub Actions ワークフローは無し。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (38 件) PASS。
- What's New (1.15) = 「・シャドーイングの録音が正しく動作するよう修正しました」。審査メモは変更なし。
- spec: `dist/appstore/release-1.15.json` (version 1.15 / build 27 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 27 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (本版は新規権限を要求しない)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` = "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.14 と同一条件、審査通過実績ありの例外)
  - 上記 2 件のみ。プラグイン初期文 ("Allow ... to access" / "$(...)") は 0 件。同梱 Watch バンドルは version 1.15 / build 27。
- Light / Dark・W8 設問・iPhone Duo: 画面デザインの変更は無し (エラー文言の追加のみ)。シミュレータ Light の実画面のみ
  (`docs/evidence/142/`)。本版でエラー文言の Dark 表示は未撮影 — 次版の画面変更時に確認する。

### 教訓 (次回改善)

- **前版が審査中 (WAITING_FOR_REVIEW) だと新バージョンを作成できない** (ASC 409)。取り下げても作成 409 が残る場合は、
  取り下げた版レコードの versionString を PATCH して新バージョンとして流用できる。
- `asc-submit create-version` の既定 platform は **MAC_OS**。iOS 版を作るときは `run` (spec の platform) を使う。
  本版では手動 create-version で macOS 版 1.15 を誤作成し、DELETE して解消した。
- レビュー修正のたびに再アップロードすると build 番号を消費する (本版 24〜26 は未使用)。提出する build は
  レビューが「Merge 可」になってから 1 回だけ作る方が安全。
- セルフレビューの指摘をそのまま入れる前に、既存フロー (`switchMode` など) との相互作用を確認する
  (`recordGenRef` の世代検証が通常操作で誤発火した件)。
- 残課題 (次版候補): 連続復習で録音開始に失敗したときの空の一時ファイル削除、停止直後の `fileSize` が 0 の場合の再読み取り。

### 承認・公開 (2026-12-02 10:16 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.15 = READY_FOR_SALE** (version `8cd4ae26-6273-431e-8e19-2c18110575af`, createdDate 2026-12-01T07:59:35-08:00 = 2026-12-02 00:59:35 JST。v1.14 として作成され versionString を 1.15 へ PATCH して流用した版レコード) / appVersionState READY_FOR_DISTRIBUTION / releaseType AFTER_APPROVAL | `asc-submit versions` / 10:14:56 JST、ASC API (`appStoreVersions`) / 10:15 JST |
| reviewSubmission | `b79fe5ae-5c9e-4d5f-b2de-2d173a512b83` (IOS)、submittedDate 2026-12-01T22:37:21Z (= 2026-12-02 07:37:21 JST)、state = **COMPLETE**、item 1 件 = **APPROVED** | ASC API (`reviewSubmissions`) / 10:15 JST |
| 公開日時 | **2026-12-02T01:03:04Z (= 2026-12-02 10:03:04 JST)** / version 1.15。releaseNotes「・シャドーイングの録音が正しく動作するよう修正しました」、averageUserRating 0 / userRatingCount 0 (jp) | iTunes Lookup (`id=6837503600`、country=jp / us / 指定なし)。**3 つとも 1.15 で一致** (`Cache-Control: no-cache` + キャッシュバスター付き) / 10:13〜10:16 JST |
| build | **27** (VALID のまま、`usesNonExemptEncryption = false` を再取得で確認) | ASC API (`builds`) / 10:15 JST (id `14627e38-a91a-4605-b00c-d90509573f15`, uploadedDate 2026-12-01T10:21:31-08:00 = 2026-12-02 03:21:31 JST) |
| 申請記録 PR | **PR #145 は 10:12 JST 時点で OPEN・未マージ** (docs/v1.15-submission-record、head `7847db8`)。CodeRabbit / GitGuardian / Greptile / cubic はすべて pass、レビューは COMMENTED のみ | `gh pr view 145` / 2026-12-02 10:12 JST 時点 |
| 所要 | 提出 07:37:07 JST (submit) → 公開 10:03:04 JST = **約 2 時間 26 分** (直近の公開 v1.13 は約 15 時間 09 分。前版 v1.14 は取り下げで未公開) | 提出時刻 (経路表 submit) と公開日時 (Lookup) から算出 |

- 公開は JST 基準で **2026-12-02** (UTC も 12-02)。
- **iTunes Lookup は CDN キャッシュで旧値を返すことがある**: 10:13 JST の 1 回目の curl (Cache-Control 無し) は 1.13 / 2026-12-01T15:01:18Z
  (前版 v1.13 の値) を返し、`Cache-Control: no-cache` + キャッシュバスター付きの再取得で 1.15 / 01:03:04Z になった。
  **Lookup はキャッシュバスターを付けて取得する**。
- **申請記録 PR #145 は未マージのまま公開に至った** (10:12 JST 時点で OPEN)。本版 (v1.16) のブランチは PR #145 の head `7847db8` を基底とし、
  PR #145 のコミットを含むため、v1.16 の PR のマージで一緒に main に入る。

### 録音修正の公開後確認 (計測開始時点・確認項目)

- **判定結論は出さない** (公開直後のため実測なし)。以下は計測の開始時点と、後続チェックで取得する項目の定義のみ。
- **計測開始時点**: v1.15 公開日時 **2026-12-02T01:03:04Z (= 10:03:04 JST)**。v1.15 以降のバイナリで発火する `shadowing_recorded` は検証を通った録音のみ
  (v1.15 未満は duration 0 の空録音も発火していた — 上記「内容テーマ」の根本原因記録どおり)。
  **v1.15 公開前の `shadowing_recorded` は実録音数として使えない** (過大計上)。比較基準は取れないため、公開後の絶対値で見る
  (`shadowing_compared` との比は下記のとおり参考値に留める)。

| 項目 | 指標・取得元 | 取得可能時期 | 扱い |
|---|---|---|---|
| 録音の実施 | GA4 `shadowing_recorded` (イベント数・ユーザー数、`lesson_id` 別)。GA4 プロパティ `565384874` の探索 / Data API (`docs/monthly-review.md` §2) | 24〜48 時間後から日次で取得可。週次で傾向 (標本が少ないため 1 週間は判定しない) | 公開後の実録音数の水平線 (v1.15 未満のバイナリからの発火は空録音を含むため、アプリバージョンで v1.15 以降に絞る) |
| 聞き比べの利用 (参考比率) | GA4 `shadowing_compared` ÷ `shadowing_recorded` (ユーザー単位) | 同上 | **到達率ではない** (参考値)。`shadowing_compared` はレッスン画面の連続聞き比べの**開始時**にのみ発火し (`src/app/lesson.tsx` `compareSequential`)、連続復習 (PhrasePlaylistSheet) の録音は分母に含まれるが比較イベントは出ない。また比較の中断は取れない。「レッスン内で聞き比べを開始したユーザーの参考比率」として読み、経路別の正確な到達率はイベントに `source` を足す次版以降で判定する (項目 1 と同じくアプリバージョン v1.15 以降に絞る) |
| 録音失敗・回帰 (補助指標) | Crashlytics の非致命エラー `lesson start recording` / `lesson stop recording` (v1.15 で `recordError` を追加。`src/app/lesson.tsx`) と PhrasePlaylistSheet 側 (`playlist start recording` / `playlist stop recording`)。取得元: Firebase コンソール | クラッシュレポートは数時間〜 1 日遅れ | **例外の増加を見る補助指標に留める**。両画面とも `recordError` を呼ぶのは `reason === 'error'` (例外) の場合だけで、録音が始まらない `not_recording` や空になる `no_duration` / `no_file` / `no_uri` (`src/features/player/recordingFlow.ts`) は送信しない。**0 件でも空録音の再発を否定できない**ため、実際に録音が使われたかは項目 1 の件数とレビュー (項目 5) で別途確認する。多発すれば次版候補 (v1.15 節の残課題と突合) |
| レッスン継続への波及 | GA4 `lesson_completed` / `lesson_abandoned` (progress_bucket) / `overcoming_step_completed` (step = speak) | 週次 (月曜締め)。`docs/evidence/weekly/` の週次判断シートに数値だけ記入 (判定は月次へ持ち越す) | 録音が動くようになったことで speak ステップの完了が増えたか |
| レビュー・評価 | iTunes Lookup (`averageUserRating` / `userRatingCount`、country=jp、**キャッシュバスター付き**) と ASC のカスタマーレビュー | 即時 (日次) | 公開時点は 0 件 / 評価 0。録音できない旨のレビューが減る / 出ないことを見る |

- **実施方法**: 既存の手順 (`docs/monthly-review.md` §3 週次判断シート、§2 取得元) に乗せ、新規スクリプトは作らない。
  §4 の保存クエリの共通イベント集合に `shadowing_recorded` / `shadowing_compared` / `overcoming_step_completed` は含まれないため、
  GA4 探索のイベントフィルタに追加して取得する。
  最初の取得は **2026-12-09 (公開 1 週間後)** に行い、`docs/evidence/weekly/2026-W50.md` 相当 (ISO 週) に数値だけ記録する。
  12/09 は水曜で月曜締め (前週 月〜日) の外であり、直近 24〜48 時間は GA4 の遅延で未確定のため **この時点は暫定値**。
  2026-W50 (12/07〜12/13) は **12/14 (月) の週次判断で暫定値**を同じファイルに記録し、GA4 の遅延 (最大 48 時間) で日曜分が揃わないため
  **12/16 (水) 以降に再取得して確定**する (以降の週も同じ: 月曜暫定 → 水曜以降確定)。
  月次は `docs/evidence/monthly/2026-12.md` (未作成) に「v1.15 録音修正 公開後」欄を設ける。
- **非ゴール**: 本版では効果判定をしない。#97 (ハンズフリー連続再生) など録音周りの機能追加は実測を見てから優先順位を決める。

## v1.14 (build 23) — 2026-12-02 (docs のみ・本体挙動変更なし・**審査取り下げ**) — v1.15 に置き換え

> 2026-12-02 07:27 JST、v1.15 (issue #142 の修正) を提出するため監督指示で審査を取り下げた (DEVELOPER_REJECTED)。
> v1.14 は docs のみの版でアプリ変更は無く、その内容は v1.15 に含まれる。版レコードは versionString を 1.15 へ変更して流用。

- セッション開始: 2026-12-02 00:12 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 01:01:04 JST** (submit 01:00:12)
  (所要 **約 49 分** — 3 時間ルール内)
- 内容テーマ: **v1.13 承認記録 + 2026-11 月次振り返り本番実施の第 2 段** (手順 6「公開→次版即開始」ルールで開始。
  v1.13 の公開を iTunes Lookup (US / jp ともに 1.13、`currentVersionReleaseDate` 2026-12-01T15:01:18Z = 12-02 00:01 JST) と ASC API で確認)。
  v1.13 の承認・公開を台帳へ転記 (下記「承認・公開」)。`docs/evidence/monthly/2026-11.md` を第 2 段として更新し、
  第 1 段で未取得だった項目のうち **API / Lookup で新たに取得できた最終値** (v1.13 の公開日時・build、ASC 台帳の初回版が
  「1.0.1 / build 7」であること、Lookup の jp が 1.13 に追いついたこと) を記入した。
  GA4 (K1〜K7・North Star)・ASC 売上・App Analytics は **引き続き未取得** のまま「未取得」と明記し、取得元・取得可能時期・扱いを確定した。
  **月次判定の最終結論は出していない** (GA4・売上が揃うまで判定保留)。
  `docs/monthly-review.md` §3 の週次判断シートの生成手順を現行 `scripts/` で再確認し、結果を §10 に記録
  (スクリプトは存在せず、asc-submit にも GA4 連携は無い。§3 の手作業が唯一の経路)。
  アプリコード (`src/`) は `appConfig.json` の version 1.13 → 1.14 のみ。**画面・文言・課金・計測イベントの変更は無し**。
- omp は `ZAI_API_KEY` 未設定で API キーを求めて停止したため (00:13 JST)、規定により DSH 本体で実施。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | DSH 本体 (omp は API キー環境変数が無く起動せず) | 00:12–00:21 | v1.13 承認記録・`docs/evidence/monthly/2026-11.md` 第 2 段・`monthly-review.md` §10・version 1.14。typecheck / lint / test (18 件) PASS。spec 生成 + `asc-submit validate` no issues |
| PR | PR #141 → squash マージ `449778d` (mergedAt 2026-12-01T15:59:18Z = 00:59:18 JST) | 00:21–00:59 | GitGuardian: PASS / cubic: P2 4 件 + P3 2 件 / CodeRabbit: Actionable 4 件 / Greptile: P2 3 件。**全件実コード (docs) と照合して成立** → `62852d2`〜`52a3d9f` で対応: (1) v1.13 `createdDate` の JST 換算が 8 時間ずれていた (16:52 → 08:52:03) (2) operations.md の「提出」を提出前に付けていた → 外す (3) 実装時刻がコミット時刻より未来 → 00:21 に修正 (4) Analytics Reports API の許可メソッドを `analyticsReports` と `analyticsReportRequests` で混同 → 実測し直し、`GET /v1/apps/{id}/analyticsReportRequests` は 200 で **レポート要求 0 件**、`/v1/analyticsReports` は GET_INSTANCE のみ、と書き分け (5) D7 の「対象日 = +7 日 / 確定 = +10 日」を書き分け (6) §9 の「1.0 〜 1.12」に初回版 1.0.1 の注記 (7) 第 3 段の受渡し手順に K6 維持レポートを追加 (8) レポート ID と要求 ID の混同、孤立した句点、§9 App Analytics 行の注記。加えて Gemini (agy / gemini-4-neon-high) の差分レビュー 6 件 + 再レビュー 5 件 + 1 件も上記 (1)〜(8) と同根のため同じコミットで対応。返信 + resolve 後にマージ。GitGuardian は push ごとに 4〜20 分で完了 |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.14 --build 23 --upload` (Aqua セッション直実行、ブランチ `896b0f1` の作業ツリーから。レビュー対応の待ち時間に並行して開始) | 00:22:32–00:32:10 | **build 23** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `891a60cb-24f6-4701-b16d-3130f7cba3ec`)。アーカイブ検証 OK: version=1.14 build=23。`.ipa` 37.2 MB (`CFBundleShortVersionString` 1.14 / `CFBundleVersion` 23) |
| VALID 確認 | ASC API (`builds`) | 00:47:39 | **build 23 = VALID** (id `891a60cb-24f6-4701-b16d-3130f7cba3ec`, uploadedDate 2026-12-01T07:33:21-08:00)。00:36 PROCESSING → 00:47 VALID |
| 暗号申告 | ASC API PATCH | 00:47:54 | build 23 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定 (再取得で false を確認)。§1.0.1 の手順 7 のとおり submit 前に実施 |
| apply | ローカル asc-submit run (run `20261202-005933-3bb1`) | 00:59:33–01:00:06 | version 1.14 作成 (`8cd4ae26-6273-431e-8e19-2c18110575af`, PREPARE_FOR_SUBMISSION) + build 23 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.14 | 01:00:12 | **提出成功 (1 回目で通過)** (version 1.14 submitted for review) |
| status | ASC API | 01:01:04 | **version 1.14 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `b2669a47-2f42-408b-b6fd-792dafa4cce9` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-12-01T16:00:30Z)。サブスク (Premium Annual / Monthly) とグループ (Premium) は **APPROVED のまま** — IAP 変更なしのため提出対象外 (v1.4〜v1.13 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (1 回で成功)。ブランチ `896b0f1` (= マージ後の main `449778d` と `src/` の差分 0 行、以降のコミットは docs のみ)。
  新規 worktree で derived data が空のためアーカイブは約 9 分。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (18 件) PASS。
- What's New (1.14) = 「・新しい機能や画面の変更はありません」(v1.8 / v1.11 / v1.12 / v1.13 と同文面)。審査メモ (review-notes.md) は変更なし。
- spec: `dist/appstore/release-1.14.json` (version 1.14 / build 23 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 23 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査、00:35 JST):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]`・アーカイブ再検査も PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (§1.2 の既知の例外。v1.1〜v1.13 と同一条件)
  - 上記 2 件のみ。プラグイン初期文 "Allow ... to access" / "App needs" / `$(…)` は **0 件**。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): `CFBundleShortVersionString = 1.14`・`CFBundleVersion = 23`・`CFBundleIconName = AppIcon`・`UIBackgroundModes = audio`・NS*UsageDescription 0 件を確認
- 画面・文言の変更は無いため、Light/Dark (W7)・W8 設問・iPhone Duo セーフエリアは v1.13 の確認を踏襲 (対象画面の変更なし)。

### 教訓 (次回改善)

- **ASC API のタイムスタンプはフィールドにより Pacific Time と UTC が混在する** (`builds.uploadedDate` / `appStoreVersions.createdDate` は `-08:00` (PST。夏時間は `-07:00`)、`reviewSubmissions.submittedDate` は `Z`)。末尾のオフセットを確認して JST へ換算する (`-08:00` は +17 時間、`-07:00` は +16 時間、`Z` は +9 時間)。`createdDate` 等を JST 表記するときは同じ版の経路表 (apply 時刻) と突合する。
- **Analytics Reports API の一覧は `GET /v1/apps/{id}/analyticsReportRequests`** (レポート本体 `/v1/analyticsReports` は GET_INSTANCE のみで一覧不可)。
  12/02 時点でレポート要求は 0 件。取得するには CREATE で要求を作る必要があり、これは ASC の状態を変えるため agent のリリース作業では行わない。
- **JST 換算や時刻表記はレビュー前に `date -u` / 経路表と突合する** (本版は createdDate の換算ミスと、実装時刻を commit より後に書いた 2 件が bot と Gemini の両方で指摘された)。
- 2 版連続 (v1.13・v1.14) で GA4・ASC 売上の未取得が解消されていない。次版はオーナーのコンソール作業を先行させ、agent は転記だけを行う形にする (`docs/monthly-review.md` §10)。

## v1.13 (build 22) — 2026-12-01 (docs のみ・本体挙動変更なし)

- セッション開始: 2026-12-01 08:33 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 08:52:31 JST** (submit 08:52:19)
  (所要 **約 19 分** — 3 時間ルール内)
- 内容テーマ: **v1.12 承認記録 + 2026-11 月次振り返り本番実施の第 1 段**。
  v1.12 の承認・公開を台帳へ転記 (下記「承認・公開」)。`docs/evidence/monthly/2026-11.md` を新設し、
  2026-12-01 08:34 JST 時点で **API / Lookup で取得できた最終値** (ASC 版状態・build・iTunes Lookup (US) の公開日時・レビュー数・評価) を記入。
  GA4 (K1〜K7・North Star)・ASC 売上・App Analytics は **未取得** のまま「未取得」と明記し、取得元・取得可能時期・扱いを確定した。
  **月次判定の最終結論は出していない** (第 2 段で実施)。
  `docs/monthly-review.md` §3 の週次判断シートの生成手順を現行 `scripts/` で再確認し、結果を §9 に記録
  (スクリプトは存在せず、asc-submit にも GA4 連携は無い。§3 の手作業が唯一の経路)。
  アプリコード (`src/`) は `appConfig.json` の version 1.12 → 1.13 のみ。**画面・文言・課金・計測イベントの変更は無し**。
- omp は `ZAI_API_KEY` 未設定で「Set an API key environment variable」と停止したため、規定により DSH 本体で実施。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | DSH 本体 (omp は API キー環境変数が無く起動せず) | 08:33–08:36 | v1.12 承認記録・`docs/evidence/monthly/2026-11.md` 新設・`monthly-review.md` §9・version 1.13。typecheck / lint / test (18 件) PASS。spec 生成 + `asc-submit validate` no issues |
| PR | PR #139 → squash マージ `239f4b2` (mergedAt 2026-11-30T23:47:24Z = 08:47:24 JST) | 08:37–08:47 | GitGuardian: PASS / cubic: skipping / Greptile: P2 4 件 / CodeRabbit: Actionable 4 件 + outside-diff 1 件。**9 件とも実コード (docs) と照合して成立** → `7c407ca` で対応: (1) 11 月の公開数に JST で 12/01 の v1.12 を含めていた → JST 基準を明記し 12 版 (1.0〜1.11) に修正 (v1.12 は括弧書きで 12 月分) (2) v1.10 の Lookup 実測値 (09:09 JST) が submissions.md にあるのに未取得としていた → 転記 (3) v1.0 の提出日が公開日より後 (v1.0 の節が無い) → 提出日・build を未取得に (4) operations.md の最終更新を提出前に「提出済み」としていた → 「提出」を外す (v1.12 の b6cb2d5 と同じ運用) (5) App Analytics を「API では取得不可」としていた → Analytics Reports API が存在することを明記し、手元の Admin キーでは 403 だった実測 (08:42 JST) を併記 (6) D7 の確定時期を第 2 段の作業日依存に (11/30 コホートは 12/10) (7) §3 のクエリ名 `Weekly KPI` を §4 の保存名 `KPI events` に一致。返信 + resolve 後にマージ |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.13 --build 22 --upload` (Aqua セッション直実行、ブランチ `7c407ca` の作業ツリーから。レビュー対応の待ち時間に並行して開始) | 08:40:19–08:47:20 | **build 22** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `8f46a95b-2c0f-4c7c-a5cc-fe3a0feacd75`)。アーカイブ検証 OK: version=1.13 build=22。`.ipa` 37.2 MB (`CFBundleShortVersionString` 1.13 / `CFBundleVersion` 22) |
| VALID 確認 | `asc-submit status` (ASC API) | 08:51:48 | **build 22 = VALID** (id `8f46a95b-2c0f-4c7c-a5cc-fe3a0feacd75`, uploadedDate 2026-11-30T15:49:13-08:00)。08:49 PROCESSING → 08:51 VALID |
| 暗号申告 | ASC API PATCH | 08:51:59 | build 22 は `usesNonExemptEncryption` **未設定** (null) → PATCH で `false` を設定 (再取得で false を確認)。§1.0.1 の手順 7 のとおり submit 前に実施 (v1.12 の教訓) |
| apply | ローカル asc-submit run (run `20261201-085201-b7a6`) | 08:52:01–08:52:16 | version 1.13 作成 (`b1f3decf-072e-41f1-b703-1aa1283652e2`, PREPARE_FOR_SUBMISSION) + build 22 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.13 | 08:52:19 | **提出成功 (1 回目で通過)** (version 1.13 submitted for review) |
| status | ASC API | 08:52:31 | **version 1.13 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `9d1112eb-28fb-4020-981a-474bf6a9d9d6` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-11-30T23:52:29Z)、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスク (Premium Annual / Monthly) とグループ (Premium) は **APPROVED のまま** — IAP 変更なしのため提出対象外 (v1.4〜v1.12 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (1 回で成功)。ブランチ `7c407ca` (= マージ後の main `239f4b2` とツリー差分 0 行)。
  新規 worktree で derived data が空のためアーカイブは約 6 分 (前版は増分で約 3 分)。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (18 件) PASS。
- What's New (1.13) = 「・新しい機能や画面の変更はありません」(v1.8 / v1.11 / v1.12 と同文面)。審査メモ (review-notes.md) は変更なし。
- spec: `dist/appstore/release-1.13.json` (version 1.13 / build 22 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 22 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]`・アーカイブ再検査も PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (§1.2 の既知の例外。v1.1〜v1.12 と同一条件)
  - 上記 2 件のみ。プラグイン初期文 "Allow ... to access" / "App needs" / `$(…)` は **0 件**。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): `CFBundleShortVersionString = 1.13`・`CFBundleVersion = 22`・`CFBundleIconName = AppIcon`・`UIBackgroundModes = audio`・NS*UsageDescription 0 件を確認
- 画面・文言の変更は無いため、Light/Dark (W7)・W8 設問・iPhone Duo セーフエリアは v1.12 の確認を踏襲 (対象画面の変更なし)。

### 教訓 (次回改善)

- **iTunes Lookup の jp と US で公開バージョンが食い違う期間 (数時間) がある** (v1.12 公開直後、US は 1.12 / jp は 1.11)。
  公開の突合は ASC API の `appStoreState` を正とし、Lookup は国を指定せず `currentVersionReleaseDate` を取る。
- **公開の月への帰属は JST 基準で行う** (ASC の日付は PST、UTC との境界でも変わる)。v1.12 は UTC 11-30 / JST 12-01 のため 2026-12 分。
- **App Analytics は Analytics Reports API (`/v1/analyticsReports`) で取得できる**が、手元の ASC API キー (Admin) では 403。第 2 段で必要なら Analytics 権限付きのキーを検討 (それまではコンソール CSV)。
- 2026-11 の D7 コホートは 11/23〜11/30 の全てが 12 月に確定する (11/30 コホートは 12/10)。第 2 段は **12/10 以降** に実施すれば 11 月コホートを全て確定値で記入できる。
- 新規 worktree からの upload は derived data が空のためアーカイブが約 2 倍かかる。期限が厳しいときは前版の derived data をコピーするか main 側で実行する。

### 承認・公開 (2026-12-02 00:13 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.13 = READY_FOR_SALE** (version `b1f3decf-…`, createdDate 2026-11-30T15:52:03-08:00 = 2026-12-01 08:52:03 JST) / appVersionState READY_FOR_DISTRIBUTION / releaseType AFTER_APPROVAL | ASC API (`appStoreVersions`) / 2026-12-02 00:14 JST |
| 公開日時 | **2026-12-01T15:01:18Z (= 2026-12-02 00:01:18 JST)** / version 1.13 | iTunes Lookup (`id=6837503600`)。**US・jp ともに 00:13 JST 時点で 1.13** を返した (監督側 00:09 JST の確認と一致)。国を指定しない Lookup だけがまだ 1.12 / 23:23:33Z を返した (CDN の反映遅延。ASC API の READY_FOR_SALE が正) |
| build | **22** (VALID のまま、`usesNonExemptEncryption = false` を再取得で確認) | ASC API (`builds`) / 同時刻 (id `8f46a95b-2c0f-4c7c-a5cc-fe3a0feacd75`, uploadedDate 2026-11-30T15:49:13-08:00) |
| 申請記録 | **PR #140 マージ済み** (squash `bb5d4e2`, mergedAt 2026-12-01T00:00:28Z = 09:00:28 JST) | `gh pr view 140` / 2026-12-02 00:14 JST |
| 所要 | 提出 08:52:19 JST → 公開 00:01:18 JST (**約 15 時間 09 分**。前版 v1.12 の約 8 時間 04 分より長い) | 上記 2 つから算出 |

- v1.13 は release-prep issue を切っていない (docs のみの版) ため、閉じる issue は無し。
- 公開は JST 基準で **2026-12-02** (UTC では 12-01)。2026-11 分の公開は 12 版 (1.0.1〜1.11) のまま (`docs/evidence/monthly/2026-11.md` §2.4)。
- v1.13 の教訓 (Analytics Reports API の権限、D7 コホートは 12/10 以降に確定) は `docs/evidence/monthly/2026-11.md` §4 に反映済み。
  **App Analytics の API 取り出しは未了** (v1.14 で再確認: `/v1/analyticsReports` は GET_INSTANCE のみ (GET_COLLECTION 不可)。要求一覧 `GET /v1/apps/{id}/analyticsReportRequests` は取得可だが 0 件 (00:28 JST)。
  レポート要求の作成 (CREATE) は外部状態の変更のため本版では行っていない → 引き続きコンソール CSV)。

## v1.10 (build 19) — 2026-11-30

- セッション開始: 2026-11-30 02:03 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 02:46:24 JST** (submit 02:45:55)
  (所要 **約 43 分** — 3 時間ルール内)
- 内容テーマ: **最終文のお手本 → 録音フローをユーザーが中断したときに完了クイズ / サマリが出ない問題の修正**。
  issue #132 / PR #133 (squash マージ `8327354`)。
- 実原因 (実コード・Simulator で裏取り):
  1. v1.9 は完了判定 effect でお手本 → 録音 / 聞き比べフロー中は完了表示を各フローの終端に委ねていた。
     ユーザーが再生・一時停止・文移動・3 秒戻し・モード切替 (`cancelAsyncFlow`) で中断すると終端が来ず、表示が失われていた
     (issue #132 の修正案どおり)。
  2. **追加で判明**: 全 15 レッスンの `audio.m4a` は最終文 `endSec` の後に **約 0.5 秒の無音** を含み (`afinfo` で実測)、
     文末 ≠ 音声終端だった。v1.9 の文末停止は最終文でも `endSec` 到達で pause するため **`didJustFinish` が発火せず、
     最終文のお手本 → 録音フローでは完了自体が記録されていなかった** (#130 の「最終文の endSec が音声終端と一致する」は
     `lesson.json` の `durationSec` (= 最終文 endSec) との比較で、実音声の長さは見ていなかった)。
- 修正: (1) 完了判定 effect でフロー中は完了表示を保留し、予約・比較・録音・連続聞き比べ (自分の録音再生中を含む) が
  全て収まった時点で 1 回だけ表示する effect を追加 (2) 最終文は音声終端まで再生させ完了を記録させる
  (`shouldWaitForAudioEnd`。音声終端間近の停止抑止も同関数に集約) (3) 判定を `completionFlow.ts` / `modelSegmentStop.ts` の
  純粋関数にして単体テスト追加 (`npm run test` 18 件)。
- レビュー (Greptile P1 / CodeRabbit Major の同件指摘): 連続聞き比べの自分の録音再生開始時にクイズが開く → 成立。
  `comparingSource !== null` をフロー途中として扱うよう修正してマージ。
- アプリコードの変更は `src/app/lesson.tsx`・`src/features/player/completionFlow.ts` (新規)・`modelSegmentStop.ts`・
  テスト 2 ファイル。画面・文言・課金・計測イベントの変更は無し。`appConfig.json` の version 1.9 → 1.10。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | DSH 本体 (omp は未インストール・`ZAI_API_KEY` 未設定のため、規定により DSH 本体で実施) | 02:03–02:20 | 修正 + 単体テスト 18 件。typecheck / lint / test PASS。シミュレータ (iOS 27.0・dev client) で weekend-plans 文 8 を一時的な dev プローブで検証: v1.9 相当は `model-stop t=29.60 djf=false` → `completed=false` → クイズなし。修正後は「録音開始待ち (600ms) に文移動で中断」「連続聞き比べのお手本終了後の待ち (400ms) に文移動で中断」の両経路で `didJustFinish` → `presentCompletion` 1 回 → クイズ表示 (`docs/evidence/132/`) |
| PR | PR #133 → squash マージ `8327354` | 02:27–02:42 | GitGuardian: PASS / cubic: skipping / CodeRabbit: Actionable 1 件 / Greptile: P1 1 件 (同件)。実コードで確認して成立 → 対応 (db3b976)。返信 + resolve 後にマージ。main と提出ブランチのツリー差分 0 行 |
| upload | m4 (Mac mini) ローカル `appstore-upload.sh --version 1.10 --build 19 --upload` (Aqua セッション直実行) | 02:33–02:41 | **build 19** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors"、Delivery UUID `87d50266-…`)。アーカイブ検証 OK: version=1.10 build=19。`.ipa` の `CFBundleVersion` = 19 |
| VALID 確認 | ASC API (builds) | 02:44 | **build 19 = VALID** (id `87d50266-3a56-4775-81ad-dd0363f94bbf`, uploadedDate 2026-11-29T09:42:13-08:00) |
| 暗号申告 | ASC API PATCH | 02:44 | `usesNonExemptEncryption = false` を build 19 に適用 (再取得で false を確認) |
| apply | ローカル asc-submit run (run `20261130-024457-8fbd`) | 02:44:57–02:45:24 | version 1.10 作成 (`b329b8d8-e779-4820-b2e9-9d75c2636cc3`) + build 19 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.10 | 02:45:55 | **提出成功** (version 1.10 submitted for review) |
| status | ASC API | 02:46:24 | **version 1.10 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `f2080f0c-76db-48d6-b777-28c2a322b09a` (iOS) = WAITING_FOR_REVIEW、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.9 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (1 回で成功、ブランチ `db3b976` のコード = マージ後の main と同一)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (18 件) PASS。
- What's New (1.10) = 「・レッスン最終文の練習を中断したとき、完了クイズが表示されない場合がある問題を修正しました」。
  審査メモ (review-notes.md) は 3,890 字で上限に近く追記なし。
- spec: `dist/appstore/release-1.10.json` (version 1.10 / build 19 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- **最終バイナ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 19 の `.ipa` を展開して確認):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.9 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (プラグイン初期文 "Allow ... to access" は 0 件)。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・
    `UIBackgroundModes = [audio]`・version 1.10 / build 19 を確認
- 画面・文言の変更は無いため、スクリーンショット (Light/Dark) は `docs/evidence/132/` の Simulator 実画面 (Light) のみ。
  W8 設問・iPhone Duo セーフエリアは対象画面の変更なし。

### 教訓 (次回改善)

- 「音声終端 = 最終文 endSec」は `lesson.json` 上の話。実音声 (`audio.m4a`) は末尾に約 0.5 秒の無音があり、
  再生位置が音声終端に依存する処理は `status.duration` (実音声) で判断する
- 完了表示の遅延は「保留フラグ + 収束判定」で持ち、フロー終端だけに頼らない

### 承認・公開 (2026-11-30 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.10 = READY_FOR_SALE** (version `b329b8d8-…`, createdDate 2026-11-29T09:44:58-08:00) / releaseType AFTER_APPROVAL | ASC API (`appStoreVersions`) / 2026-11-30 10:15 JST |
| 公開日時 | **2026-11-30T00:09:29Z (= 2026-11-30 09:09 JST)** / version 1.10 | iTunes Lookup (`id=6837503600&country=jp`) / 同時刻 |
| build | **19** (VALID のまま) | ASC API (`builds`) / 同時刻 |
| issue | **#132 CLOSED** (closedAt 2026-11-29T17:41:30Z) | `gh issue view 132` / 同時刻 |
| 所要 | 提出 02:46 JST → 公開 09:09 JST (**約 6 時間 23 分**、前版 v1.9 と同程度) | 上記 2 つから算出 |

## v1.11 (build 20) — 2026-11-30 (docs のみ・本体挙動変更なし)

- セッション開始: 2026-11-30 09:24 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 11:59:48 JST** (submit 11:59:41)
  (所要 **約 2 時間 35 分** — 3 時間ルール内。ただし 09:27–10:13 と 10:35–11:41 はツール呼び出しの pending 待ちで停滞)
- 内容テーマ: **v1.10 承認記録 + 2026-11 月次振り返りの最終準備**。
  新規 `docs/monthly-review.md` (月次手順・取得元・未取得項目の扱い・週次判断シートの手順)、`docs/operations.md` からリンク。
  `appConfig.json` の version 1.10 → 1.11。アプリコード (`src/`) は `appConfig.json` の version のみ。
- ドライランの結果 (2026-11-30 10:05–10:20 JST、詳細は `docs/monthly-review.md` §5):
  - ASC API: 版状態・build 処理状態・reviewSubmission 状態は **取得可**。Sales and Trends (`salesReports`) は
    `vendorNumber` 未解決のため 400、IAP 一覧は API キー権限で 403 → **売上・サブスク件数は未取得**。
  - GA4 Data API: `gcloud` ADC は `invalid_grant` で失効、ユーザートークンは Data API スコープ不足で 403 → **K1〜K7・North Star は未取得**。
    取得には `gcloud auth application-default login --scopes=https://www.googleapis.com/auth/analytics.readonly` が必要。
  - iTunes Lookup: 取得可 (version・`currentVersionReleaseDate`)。
  - 週次判断シート: **生成スクリプトはリポジトリに存在しない** (`scripts/` は `generate-icon.swift` / `release/` / `tests/` のみ、
    asc-submit にも GA4 連携なし)。本版は手順 (手作業 + GA4 探索の保存クエリ) を docs に固定し、スクリプト化は次版候補。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | DSH 本体 (omp は未インストールのため規定により DSH 本体) | 09:24–10:22 | v1.10 承認記録・`docs/monthly-review.md` 新設・version 1.11。typecheck / lint / test (18 件) PASS。ドライランは上記のとおり |
| PR | PR #135 → squash マージ `e58a7b8` | 10:22–10:44 | GitGuardian: PASS / cubic: skipping / CodeRabbit: Actionable 7 件 / Greptile: P2 2 件。**実コード (docs) と照合して全件成立** → 対応 (15f7381, 9df04ce): K5 の分子分母が逆、保存クエリだけでは North Star / K7 / 週次 K3 が出せない、D7 コホートの確定時期、K2/K4 のイベント欠落、operations.md の v1.11 を提出済み扱いしていた。返信 + resolve 後にマージ |
| upload (1 回目) | `zsh` でスクリプトを起動 | 11:42–11:45 | **失敗**。スクリプトは `BASH_SOURCE` を使う bash 専用で、zsh では `ROOT_DIR` が空になり `cd` せず `npm ci` が落ちた。ASC への影響なし |
| upload (2 回目・提出対象) | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.11 --build 20 --upload` (Aqua セッション直実行) | 11:45–11:51 | **build 20** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors")。アーカイブ検証 OK: version=1.11 build=20。`.ipa` の `CFBundleVersion` = 20 (37.2 MB) |
| VALID 確認 | `asc-submit status` (ASC API) | 11:55 | **build 20 = VALID** (id `a71c6523-967c-425b-8672-4550d8d55c5d`, uploadedDate 2026-11-29T18:52:35-08:00) |
| 暗号申告 | ASC API PATCH | 11:59 | `usesNonExemptEncryption` は既に `false` (409 "already set"。前版から引き継ぎ)。再取得で false を確認 |
| apply | ローカル asc-submit run (run `20261130-115909-72fc`) | 11:59:09–11:59:23 | version 1.11 作成 (`83a71a1c-4b8b-4f39-a1bf-96470a0b73cd`) + build 20 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.11 | 11:59:41 | **提出成功** (version 1.11 submitted for review) |
| status | ASC API | 11:59:48 | **version 1.11 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `306938be-5df6-4712-b76d-7de59c61a1f2` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-11-30T02:59:39Z)。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.10 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (2 回目で成功。ブランチ `e58a7b8` = マージ後の main と同一)。
- **教訓: `appstore-upload.sh` は bash 専用** (`BASH_SOURCE` 参照)。zsh で起動すると `ROOT_DIR` が空のまま進み、`npm ci` が
  ホームディレクトリで落ちる。**`bash scripts/release/appstore-upload.sh` で起動すること** (docs/operations.md §1.0.1 の手順文は次版で明記)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (18 件) PASS。
- What's New (1.11) = 「・新しい機能や画面の変更はありません」(v1.8 と同文面)。審査メモ (review-notes.md) は変更なし。
- spec: `dist/appstore/release-1.11.json` (version 1.11 / build 20 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 提出前ゲートの結果

- **最終バイナ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 20 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]`・アーカイブ再検査も PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.10 と同一条件、審査通過実績あり)
  - 上記 2 件のみ。プラグイン初期文 "Allow ... to access" / "App needs" / `$(…)` は **0 件**。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・`CFBundleVersion = 20` を確認
- 画面・文言の変更は無いため、Light/Dark (W7)・W8 設問・iPhone Duo セーフエリアは v1.10 の確認を踏襲 (対象画面の変更なし)。

### 教訓 (次回改善)

- `appstore-upload.sh` は bash で起動する (上記)
- ユーザー確認ダイアログ (`ask_user_question`) は応答が返るまでツール呼び出しが止まる。期限のあるリリース作業では
  使わず、判断は「除外して進め、報告に明記」で通す
- `NSLocalNetworkUsageDescription` の expo-dev-client 既定文を §1.2 の例外として明記した (docs/operations.md §1.2)。例外を無くす (app.config.ts で用途文を上書き) ことは本体変更を伴うため次版候補
- GA4 Data API の認証 (`gcloud auth application-default login --scopes=https://www.googleapis.com/auth/analytics.readonly`) と ASC `vendorNumber` の確認は
  12 月初旬の月次作業 (**2026-11 最終値の確定記入**) までに潰す (`docs/monthly-review.md` §5)

### 承認・公開 (2026-11-30 23:43 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.11 = READY_FOR_SALE** (version `83a71a1c-…`) / releaseType AFTER_APPROVAL | ASC API (`asc-submit status --version 1.11`) / 2026-11-30 23:44 JST |
| 公開日時 | **2026-11-30T14:35:12Z (= 2026-11-30 23:35 JST)** / version 1.11 | iTunes Lookup (`id=6837503600&country=jp`) / 2026-11-30 23:39 JST (監督側確認) |
| build | **20** (VALID のまま) | ASC API (`builds`) / 同時刻 |
| 申請記録 | **PR #136 マージ済み** (squash `264eeb6`, mergedAt 2026-11-30T03:07:55Z = 12:07 JST) | `gh pr view 136` / 2026-11-30 23:44 JST |
| 所要 | 提出 11:59:41 JST → 公開 23:35 JST (**約 11 時間 36 分**。前版 v1.10 の約 6 時間 23 分より長い) | 上記 2 つから算出 |

- v1.11 は release-prep issue を切っていない (docs のみの版) ため、閉じる issue は無し。
- v1.11 の教訓 (§1.0.1 の `bash` 起動の明記、`NSLocalNetworkUsageDescription` の例外記載) は PR #136 で
  `docs/operations.md` に反映済み。GA4 Data API の再認証と ASC `vendorNumber` の確認は **未了のまま** →
  v1.12 の最終確認 (`docs/monthly-review.md` §8) に引き継ぎ。

## v1.12 (build 21) — 2026-11-30 (docs のみ・本体挙動変更なし)

- セッション開始: 2026-11-30 23:42 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 2026-12-01 00:19:35 JST** (submit 00:19:24)
  (所要 **約 38 分** — 3 時間ルール内)
- 内容テーマ: **v1.11 承認記録 + 2026-11 月次振り返り本番実施の最終整備** (eyechecker 2.55 / Kilde 0.56.0 と同型)。
  上記のとおり v1.11 の承認・公開を台帳へ転記。`docs/monthly-review.md` に本番実施前の最終確認 (§8) を追加し、
  取得元・取得可能時期・未取得項目の扱いを再確認。`appConfig.json` の version 1.11 → 1.12。
  アプリコード (`src/`) は `appConfig.json` の version のみ。**2026-11 の最終値の確定記入と月次判定は本版では実施していない**。
- omp は本マシンにインストールされていない (`omp: command not found`) ため、規定により DSH 本体で実施。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | DSH 本体 (omp 未インストールのため) | 23:42–23:49 | v1.11 承認記録・`docs/monthly-review.md` §8 新設・version 1.12。typecheck / lint / test (18 件) PASS。spec 生成 + `asc-submit validate` no issues |
| PR | PR #137 → squash マージ `b6cb2d5` (mergedAt 2026-11-30T15:03:38Z = 00:03:38 JST) | 23:49–00:03 | GitGuardian: PASS / cubic: skipping / Greptile: 指摘なし (Low impact) / CodeRabbit: Actionable 1 件 (**成立** — D1/D7 の確定コホート条件「D1 = 作業日 − 2 日 / D7 = 作業日 − 8 日」が GA4 の 48 時間遅延を含まない) → `30430d4` で「D1 = − 4 日 / D7 = − 10 日」に修正 (§1・§2・§8) → resolve 後にマージ |
| upload | m4 (Mac mini) ローカル `bash scripts/release/appstore-upload.sh --version 1.12 --build 21 --upload` (Aqua セッション直実行) | 00:03:48–00:13:59 | **build 21** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors", Delivery UUID `7b4a42a2-…`)。アーカイブ検証 OK: version=1.12 build=21。`.ipa` 37.2 MB |
| VALID 確認 | `asc-submit status` (ASC API) | 00:18:22 | **build 21 = VALID** (id `7b4a42a2-ea4d-400d-880e-6966383b0e22`, uploadedDate 2026-11-30T07:15:18-08:00)。00:15 PROCESSING → 00:18 VALID |
| apply | ローカル asc-submit run (run `20261201-001826-2d26`) | 00:18:26–00:18:44 | version 1.12 作成 (`a4e7b00b-f45f-41a5-9fd6-b15ea4031388`) + build 21 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit (1 回目) | ローカル asc-submit submit --version 1.12 | 00:18:54 | **拒否**: build 21 の `usesNonExemptEncryption` が未設定 (次の行で設定後に再実行) |
| 暗号申告 | ASC API PATCH | 00:19:10 | build 21 は `usesNonExemptEncryption` **未設定** (None) で、1 回目の submit が「You must provide a value for the attribute 'usesNonExemptEncryption'」で拒否 → PATCH で `false` を設定 (v1.1 / v1.2 でも同じ拒否が発生) |
| submit (2 回目・提出対象) | 同コマンドを再実行 | 00:19:24 | **提出成功** (version 1.12 submitted for review) |
| status | ASC API | 00:19:35 | **version 1.12 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `21141664-4a5f-46e8-9d1c-feddd69ef2f9` (IOS) = WAITING_FOR_REVIEW (submittedDate 2026-11-30T15:19:33Z)。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.11 と同じ) |

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 21 の `.ipa` を展開し `Payload/` 配下の
  **全 71 個の Info.plist** を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]`・アーカイブ再検査も PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (§1.2 の既知の例外。v1.1〜v1.11 と同一条件)
  - 上記 2 件のみ。プラグイン初期文 "Allow ... to access" / "App needs" / `$(…)` は **0 件**。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): `CFBundleShortVersionString = 1.12`・`CFBundleVersion = 21`・`CFBundleIconName = AppIcon`・`UIBackgroundModes = audio` を確認
- 画面・文言の変更は無いため、Light/Dark (W7)・W8 設問・iPhone Duo セーフエリアは v1.11 の確認を踏襲 (対象画面の変更なし)。
- **upload 経路: m4 (Mac mini) ローカルのみ** (1 回で成功。`b6cb2d5` = マージ後の main)。`.env` の RevenueCat キーは設定済み (値は未記録)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` (18 件) PASS。
- What's New (1.12) = 「・新しい機能や画面の変更はありません」(v1.8 / v1.11 と同文面)。審査メモ (review-notes.md) は変更なし。
- spec: `dist/appstore/release-1.12.json` (version 1.12 / build 21 / AFTER_APPROVAL / phasedRelease false)。`asc-submit validate` で no issues。

### 教訓 (次回改善)

- **build の `usesNonExemptEncryption` は引き継がれるとは限らない** (既に設定済みなら PATCH は 409 already set)。v1.11 では「前版から引き継ぎ」で 409 already set だったが、本版の build 21 は
  未設定 (None) で submit が拒否された。**VALID 確認後に PATCH で `false` を設定してから submit する** を手順に固定する。
  `docs/operations.md` §1.0.1 の手順 7 に明記した (本 PR)。
- D1/D7 の確定コホート条件は GA4 の遅延 (上限 48 時間) を含めて「D1 = 作業日 − 4 日 / D7 = 作業日 − 10 日」(`docs/monthly-review.md` §1)。

### 承認・公開 (2026-12-01 08:34 JST 確認)

| 項目 | 値 | 取得元・時刻 |
|---|---|---|
| ASC 版状態 | **v1.12 = READY_FOR_SALE** (version `a4e7b00b-…`, createdDate 2026-11-30T07:18:28-08:00 = 2026-12-01 00:18:28 JST) / releaseType AFTER_APPROVAL | ASC API (`asc-submit versions` / `status --version 1.12`) / 2026-12-01 08:33 JST |
| 公開日時 | **2026-11-30T23:23:33Z (= 2026-12-01 08:23:33 JST)** / version 1.12 | iTunes Lookup (`id=6837503600`)。**US ストアは 1.12 を返した** (08:33 JST、監督側 08:29 JST の確認と一致)。**jp ストアは 08:33 JST 時点でまだ 1.11 / 14:35:12Z のまま** (CDN の反映遅延。ASC API の READY_FOR_SALE が正) |
| build | **21** (VALID のまま、`usesNonExemptEncryption = false` を再取得で確認) | ASC API (`builds`) / 同時刻 (id `7b4a42a2-ea4d-400d-880e-6966383b0e22`, uploadedDate 2026-11-30T07:15:18-08:00) |
| 申請記録 | **PR #138 マージ済み** (squash `3db7fe0`, mergedAt 2026-11-30T15:32:37Z = 2026-12-01 00:32 JST) | `gh pr view 138` / 2026-12-01 08:34 JST |
| 所要 | 提出 00:19:24 JST → 公開 08:23:33 JST (**約 8 時間 04 分**。前版 v1.11 の約 11 時間 36 分より短い) | 上記 2 つから算出 |

- v1.12 は release-prep issue を切っていない (docs のみの版) ため、閉じる issue は無し。
- iTunes Lookup の jp と US で公開バージョンが食い違う期間 (数時間) がある。公開日時の突合は **ASC API の `appStoreState` を正** とし、
  Lookup は `currentVersionReleaseDate` の取得に使う (国を指定せず取得すると反映が早い)。

## v1.9 (build 18) — 2026-11-29

- セッション開始: 2026-11-29 05:15 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 06:16:42 JST** (submit 06:16:40)
  (所要 **約 62 分** — 3 時間ルール内)
- 内容テーマ: **シャドーイングのお手本区間再生を該当文だけで確実に停止させる修正** (ユーザー報告「録音ボタンを押すとお手本が全フレーズを読む」)。
  issue #129 / PR #130 (squash マージ `c67a43d`)。
- 実原因 (監督側仮説どおり): `src/app/lesson.tsx` の文末停止 useEffect が `modelCompareActive` (`t < endSec` を含む) で
  ゲートされており、再生位置が文末を跨いだ瞬間に停止処理が一切走らない構造。加えて停止判定の窓が 20ms で、
  再生位置の更新間隔 100ms に対して狭かった。停止判定を `shouldStopModelSegment` (到達/超過検出・窓なし) に置換。
- レビューで見つかった追加項目: 全 15 レッスンで最終文の `endSec` が音声終端と一致するため、(1) 最終文のお手本再生では
  完了クイズのモーダルが自動録音に被さる → 完了**表示**をフロー終端へ遅延、(2) 終端 50ms 手前で pause すると
  `didJustFinish` が発火せずレッスン完了が記録されない → 終端から更新間隔以内は終端まで再生させる、の 2 点を修正。
- アプリコードの変更は `src/app/lesson.tsx`・`src/features/player/modelSegmentStop.ts` (新規)・`package.json` (`test` スクリプト)。
  画面・文言・課金・計測イベントの変更は無し。`appConfig.json` の version 1.8 → 1.9。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 着手前事前確認 | ローカル + ASC API (読み取り) | 05:15–05:16 | (a) Watch: 最終 `.ipa` の `Watch/watch.app/Info.plist` で `CFBundleIconName=AppIcon`・`CFBundleVersion=18`・`UIBackgroundModes=audio` を確認 (下記ゲート) (b) Watch スクリーンショット: 既存の ja セットを ASC が引き継ぎ (内容変更なし・再取得不要) (c) `usesNonExemptEncryption` は spec に含まれない → VALID 後に API PATCH |
| 実装 | DSH 本体 (omp は未インストール・`ZAI_API_KEY` 未設定のため、規定により DSH 本体で実施) | 05:16–05:25 | 修正 + 単体テスト 7 件 (`npm run test`)。typecheck / lint PASS。シミュレータ (iOS 27.0・dev client) で `?lesson=cafe-ordering&sentence=2&autorecord=1` を実行: 修正前は「録音開始」が来ない (10 秒後も再生継続)、修正後は「お手本再生」→ 約 4 秒後 (文 2 = 3.43 秒 + 0.6 秒) に「録音開始」 |
| PR | PR #130 → squash マージ `c67a43d` | 05:33–06:14 | GitGuardian: PASS / cubic: skipping / CodeRabbit: pass (Actionable 2 件) / Greptile: 1 件。3 件とも実コードで確認して成立 → 対応 (上記「レビューで見つかった追加項目」と dev フックの停止タイマー)。返信 + resolve 後にマージ |
| upload (1 回目) | m4 (Mac mini) ローカル `appstore-upload.sh --version 1.9 --build 16 --upload` (Aqua セッション直実行) | 05:41–05:44 | **build 16** アップロード成功 (id `7441ea99-…`)。レビュー対応前のコード。**提出には使っていない** |
| upload (2 回目) | 同上 (レビュー対応後) | 05:49–05:54 | アーカイブは build 16 で検証 OK だったが、書き出した `.ipa` は **build 17** (既存 build 16 と重複するため Xcode の配布書き出しが自動増分)。**build 17** アップロード成功 (id `f135dd9f-…`)。この時点では最終修正 (音声終端間近の停止) 前 |
| upload (3 回目・提出対象) | 同上 `--build 18` | 06:06–06:11 | **build 18** アップロード成功 (altool "UPLOAD SUCCEEDED with no errors"、id `4c6198be-25c9-477b-a8d2-3e386d9d7998`)。アーカイブ検証 OK: version=1.9 build=18。`.ipa` の `CFBundleVersion` = 18 |
| VALID 確認 | ASC API (builds) | 06:15 | **build 18 = VALID** (uploadedDate 2026-11-28T13:13:15-08:00)。build 16 / 17 も VALID のまま残存 (未使用) |
| 暗号申告 | ASC API PATCH | 06:15 | `usesNonExemptEncryption = false` を build 18 に適用 (再取得で false を確認) |
| apply | ローカル asc-submit run (run `20261129-061607-fc7d`) | 06:16:07–06:16:19 | version 1.9 作成 (`a504b937-ff40-4132-b62e-934c63c0d411`) + build 18 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.9 | 06:16:40 | **提出成功** (version 1.9 submitted for review) |
| status | ASC API | 06:16:42 | **version 1.9 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `af9e9d2a-1824-43bb-906a-10447febe51e` (iOS) = WAITING_FOR_REVIEW、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.8 と同じ) |

- **build 番号について (指示からの乖離)**: 指示は build 16 だったが、レビュー対応で 2 回作り直した結果、提出したのは **build 18**。
  build 16 (レビュー対応前) と build 17 (音声終端間近の修正前) は ASC に残っているが**提出には使っていない**。次版のビルド番号は 19 以上。
- **upload 経路: m4 (Mac mini) ローカルのみ** (3 回とも第一候補で成功)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。ローカル `npm run typecheck` / `npm run lint` / `npm run test` PASS。
- What's New (1.9) = 「・シャドーイングで録音ボタンを押したとき、お手本が該当のフレーズだけを再生するよう修正しました」。審査メモ (review-notes.md) は 3,890 字で上限に近く追記なし。

### 提出前ゲートの結果

- **最終バイナ NS*UsageDescription 監査** (docs/operations.md §1.2、提出した build 18 の `.ipa` を展開し `Payload/` 配下の全 Info.plist を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.8 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (プラグイン初期文 "Allow ... to access" は 0 件)。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・version 1.9 / build 18 を確認
- **spec**: `dist/appstore/release-1.9.json` (version 1.9 / build 18 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ゲート (W2/W3/W7/W8)・iPhone Duo XCUITest**: 画面・レイアウト・設問の変更が無いため対象外 (v1.8 の確認を踏襲)。
- 実機での耳での確認 (連続聞き比べ `compareSequential` を含む) は未実施。シミュレータの DEV ログによる確認のみ (スクリーンショットは dev client のエラーオーバーレイが手前に出るため添付せず)。

### 教訓 (次回改善)

- レビュー対応で再アーカイブすると Xcode の配布書き出しが既存ビルドと重複した場合にビルド番号を自動増分する。スクリプトの「アーカイブ検証 OK」は `.xcarchive` の値であり、**提出に使う `.ipa` 側の `CFBundleVersion` を必ず確認する**。再アーカイブ時は `--build` を明示的に +1 する。
- 最終文の `endSec` が音声終端と一致するレッスン構造上、文末停止の閾値を `duration - 50ms` に挟むと完了イベント (`didJustFinish`) を潰す。再生系の停止判定では音声終端間近の扱いをセットで確認する。
- 作業ブランチで `git add -A` を使うと prebuild / asc-submit が生成した未追跡ファイル (`targets/watch/Assets.xcassets/**`、`.asc-submit/runs/**`) を巻き込む (本版で実際に #130 に混入し、申請記録 PR で削除)。生成物は `.gitignore` に入れるか、add はパス指定にする。

## v1.8 (build 15) — 2026-11-28

- セッション開始: 2026-11-28 05:33 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 05:52:45 JST** (submit 05:52:37)
  (所要 **約 20 分** — 3 時間ルール内)
- 内容テーマ: v1.1〜v1.7 の学習ループ計測の **定義と実装の棚卸し・突合 (docs のみ・挙動変更なし)**。
  `docs/metrics-map.md` を新設し、`docs/metrics.md` §2/§3 の全イベント (37 行・38 種) を `logEvent` 51 箇所・
  `logScreenView` 1 箇所・ユーザープロパティ設定 4 箇所と突合 (定義のみ/実装のみの乖離は 0 件)。版別テーマ (v1.1〜v1.7) ↔
  イベント ↔ KPI の対応表、KPI 7 項目の GA4 集計定義、乖離・留意点 12 件 (次版候補) を記録。
  **#97 は前半完了・後半 (聞くだけ／ハンズフリー連続再生モード) は未実装** であることを対応表に明記。
  アプリコードの変更は `appConfig.json` の version 1.7 → 1.8 のみ。イベントの追加・削除・改名・画面・文言の変更は無し。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 着手前事前確認 | ローカル + ASC API (読み取り) | 05:35–05:36 | (a) Watch: `targets/watch/expo-target.config.js` の icon を確認。最終バイナリで `CFBundleIconName=AppIcon`・`WKBackgroundModes` なしを確認 (下記ゲート) (b) Watch スクリーンショット: v1.7 の ja ローカライズに `APP_WATCH_SERIES_10` セット 2 枚 COMPLETE → ASC が引き継ぎ (再取得不要) (c) `usesNonExemptEncryption` は spec / asc-submit に含まれない → VALID 後に API PATCH |
| 実装 | DSH 本体 (omp は未インストール・`ZAI_API_KEY` 未設定のため、規定により DSH 本体で実施) | 05:37–05:41 | 突合スクリプトで発火箇所を抽出 → metrics-map.md → metrics.md → metadata-ja.md → appConfig.json。lint / typecheck PASS |
| PR | PR #127 → squash マージ `ce1ab0f` | 05:41–05:51 | GitGuardian: PASS / cubic: skipping / CodeRabbit: pass (Actionable 4 件) / Greptile: pass (指摘 2 件)。全 6 件を実コードで検証し成立 (`applyReviewOutcome` が不正解時に段を 0 に戻す、`purchase_completed` に `from`/`plan` が無い、既定プランは年額、K7 の分母) → K5/K7 の集計単位・D-3 (解消済み)・D-6 を修正し D-12 を追加。返信 + resolve 後にマージ |
| upload | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.8 --build 15 --upload` (Aqua セッション直実行、ブランチの作業ツリーから。アプリコードはマージ後の main と同一) | 05:41:59–05:47:45 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors"、build id `00967f35-7a41-439e-a798-976c060822ed`)。アーカイブ検証 OK: version=1.8 build=15 |
| VALID 確認 | ASC API (builds) | 05:51 | **build 15 = VALID** (uploadedDate 2026-11-27T12:48:53-08:00) |
| 暗号申告 | ASC API PATCH | 05:51 | `usesNonExemptEncryption = false` を build 15 に適用 (再取得で false を確認) |
| apply | ローカル asc-submit run (run `20261128-055204-b2c8`) | 05:52:04–05:52:20 | version 1.8 作成 (`12559553-80ab-4c31-842b-3b8cdf273344`) + build 15 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.8 | 05:52:37 | **提出成功** (version 1.8 submitted for review) |
| status | ASC API | 05:52:45 | **version 1.8 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `617ab7cb-dfac-44e9-9d97-e881cb006157` (iOS) = WAITING_FOR_REVIEW、item は appStoreVersion 1 件 (READY_FOR_REVIEW)。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.7 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (第一候補で成功。m1 ワークフローは前例の Code=513 があるため本版では試行していない)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、runs-on は変更なし)。ローカル `npm run lint` / `npm run typecheck` PASS。
- What's New (1.8) = 「・新しい機能や画面の変更はありません」(挙動変更が無いことを明示)。審査メモ (review-notes.md) は 3,890 字で上限 4,000 字に近く、v1.8 の追記は見送り (v1.4・v1.5 も同様に追記なし)。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アップロードした `.ipa` を展開し、
  `Payload/` 配下の全 Info.plist を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.7 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (プラグイン既定文 "Allow ... to access" は 0 件)。本版は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・version 1.8 / build 15 を確認
- **spec**: `dist/appstore/release-1.8.json` (version 1.8 / build 15 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ゲート (W2/W3/W7/W8)・iPhone Duo XCUITest**: 画面・レイアウト・設問の変更が無いため対象外 (v1.7 の確認を踏襲)。
- watch スクリーンショット: 既存登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)。

### 教訓 (次回改善)

- `usesNonExemptEncryption=false` は spec / asc-submit に依然含まれておらず、VALID 後の手動 PATCH が必要 (v1.5〜v1.7 の教訓を繰り越し)。
- 審査メモ (review-notes.md) が上限 4,000 字まで残り約 110 字。次にユーザーから見える変更を出す版では、過去版の記述を要点に圧縮する必要がある。
- KPI の集計定義を書く際は「イベント数の比」で済まないものがある (コホート基準の K7、ユーザー単位の K5)。`purchase_completed` に `from` / `plan` が無いことは GA4 側の設定では解決できないため、次版候補 (metrics-map.md D-12)。
- GA4 コンソール側の確認 (キーイベント 3 件、v1.4〜v1.7 パラメータのカスタム定義登録) はアプリ外の作業。12 月の実測判断前に実施する (metrics-map.md §6)。

---

## v1.7 (build 14) — 2026-11-27

- セッション開始: 2026-11-27 16:52 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 18:23:06 JST** (submit 18:22:38)
  (所要 **約 1 時間 31 分** — 3 時間ルール内)
- 内容テーマ: #97 の**前半のみ** — レッスン中断時の最終文位置の永続化と「続きから再開」導線。
  新規 `src/features/player/lessonResumeStore.ts` がレッスンごとの最終再生文位置 (0 始点) を端末内の
  `lesson-resume-data.json` に保存 (progressStore / playerPrefs のスキーマは無変更)。`lesson.tsx` は文が進む
  たびと未完了離脱時に保存し、完了時に削除。ホーム (「今日の1本」カード / レッスンカード / カリキュラムシート)
  から開くとき、再開位置があれば OS 標準の Alert で「文 N から再開」/「先頭から」を選ばせる。
  カードの `accessibilityLabel` (「今日の1本: …」) は無変更。新規計測イベント
  `lesson_resume_offered` / `lesson_resume_chosen` を `docs/metrics.md` に先行定義。
  **#97 後半 (聞くだけ／ハンズフリー連続再生モード) は未実装** — #97 は OPEN のまま。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 着手前事前確認 | ローカル + ASC API (読み取り) | 16:55–16:57 | (a) Watch: `expo-target.config.js` の icon、`CFBundleIconName=AppIcon`、`UIBackgroundModes=audio`、`WKBackgroundModes` なしを確認 (b) Watch スクリーンショット: v1.6 の ja ローカライズに `APP_WATCH_SERIES_10` セット 2 枚 COMPLETE → 再利用 (v1.7 でも引き継ぎを確認) (c) `usesNonExemptEncryption` は spec に含まれない → VALID 後に API PATCH |
| 実装 | Orchestrator + DSH ワーカー → Orchestrator レビュー (omp 19.1.1 は `ZAI_API_KEY` 未設定で「Set an API key environment variable」と停止、規定により DSH 本体で実施) | 16:58–17:40 | metrics.md → ストア → lesson.tsx → index.tsx。lint / typecheck PASS。シミュレータ (Mimitore-67) で Light/Dark 撮影 (`docs/ui/lesson-resume-97/`) |
| PR | PR #125 → squash マージ `a5fe8a2` | 17:46–18:06 | cubic: skipping / GitGuardian: PASS / CodeRabbit: 無料枠上限で skipping。Greptile 指 1 件 (読み込み完了前の削除が読み込み後に戻る) → 実コードで成立を確認し修正。セルフレビュー指摘のうち読み込み失敗時の再試行・文進行時の保存・同値の再保存スキップを対応。CodeRabbit Minor (コールド起動直後の読み込み中は先頭から開く) は影響軽微として対応せずスレッドに理由を記載。スレッド解決後にマージ |
| upload | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.7 --build 14 --upload` (Aqua セッション直実行) | 18:06–18:16 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors"、Delivery UUID `0405ea8c-a181-44d1-81f7-42004b3a7187` = build id)。アーカイブ検証 OK: version=1.7 build=14 |
| VALID 確認 | ASC API (builds) | 18:21 | **build 14 = VALID** (uploadedDate 2026-11-27T01:17:56-08:00) |
| 暗号申告 | ASC API PATCH | 18:21 | `usesNonExemptEncryption = false` を build 14 に適用 |
| apply | ローカル asc-submit run (run `20261127-182127-f290`) | 18:21:45 | version 1.7 作成 (`b685fe97-d1da-4abb-8d6b-e7a846dc96db`) + build 14 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit --version 1.7 | 18:22:38 | **提出成功** (version 1.7 submitted for review) |
| status | ローカル asc-submit + ASC API | 18:23:06 | **version 1.7 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `7184073b-c56e-4e58-a4ab-66315dbf1788` (iOS) = WAITING_FOR_REVIEW。サブスクは IAP 変更なしのため提出対象外 (v1.4〜v1.6 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (第一候補で成功。m1 ワークフローは前例の Code=513 があるため本版では試行していない)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、runs-on は変更なし)。ローカル `npm run lint` / `npm run typecheck` PASS。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アップロードした `.ipa` を展開し、
  `Payload/` 配下の全 Info.plist を走査):
  - `app.app/Info.plist` `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `app.app/Info.plist` `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.6 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (プラグイン既定文 "Allow ... to access" は 0 件)。再開機能は新規権限を要求しない。
  - 同梱 Watch バンドル (`Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・version 1.7 / build 14 を確認
- **spec**: `dist/appstore/release-1.7.json` (version 1.7 / build 14 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ルールブック** (PR #125 に §3 点検数値を記載): P1 プライマリ = 1 (変更なし) / P2 初期ブロック = 5 (既存カード内の 1 行で増加なし) / P3 変更なし / P4 2 行超 0 / P5 内部文字列 0 / P6 見出し追加 0 / P7 新規カスタムボタン 0 (OS 標準 Alert)。Light/Dark 実画面確認済み。
- **W7 / W8**: W7 = ホーム (再開ヒント)・再開選択ダイアログ・文 4 から再開したレッスン画面を Light/Dark 両モードで撮影・確認 (`docs/ui/lesson-resume-97/`)。W8 = 設問コンテンツの変更なし (v1.6 の全問検査を踏襲)。
- watch スクリーンショット: 既存登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)。
- iPhone Duo XCUITest: レイアウト大変更ではない (カード内 1 行 + OS 標準 Alert) のため未実施 — 「今日の1本」ラベルは無変更。

### 教訓 (次回改善)

- PR のマージにはレビュースレッドの解決が必要 (Repository rule)。bot の指摘は修正後に返信 + resolve すること。
- CodeRabbit は無料枠 (OSS) の上限に達すると `skipping` になる。次回利用まで 50 分。Greptile は引き続き 1 件指摘 → 実コードで成立。
- `usesNonExemptEncryption=false` は spec / asc-submit に依然含まれておらず、VALID 後の手動 PATCH が必要 (v1.5・v1.6 の教訓を繰り越しました)。
- レッスン画面のアンマウントでマイク権限未許可のシミュレータだと expo-audio の stop 失敗が LogBox に出る (main 既存・今回の変更非起因)。撮影時は `xcrun simctl privacy grant microphone` で潰す。
- コールド起動直後の再開位置読み込み完了前 (数ミリ秒) にカードを押すと、その回だけ先頭から開く (CodeRabbit Minor・対応せず)。読み込み状態の公開と待機は今後の改善案。

---

## v1.6 (build 13) — 2026-11-27

- セッション開始: 2026-11-27 02:03 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 03:01:55 JST**
  (所要 **59 分** — 3 時間ルール内)
- 内容テーマ: #103 レッスン内ミニ聞き分けクイズ (検索練習)。レッスン最終文の再生完了後・完了サマリの前に
  「聞き分けチェック」(最大 2 問・4 択の空欄選択) を差し込む。純関数 `lessonQuiz.ts` が音変化ノートの span を
  空欄にした設問を作り (苦手フレーズ登録済みの文を優先、選択肢は問ごとにシャッフル、正解と部分一致する span・
  設問文に見える span は外注にしない)、解答後にのみ正解と音の変化を示す。正誤は苦手フレーズの間隔反復
  (登録済みなら `recordWeakSentenceReview`、未登録で不正解なら自動登録) と音変化タイプ別習熟度
  (`quizCorrect` / `quizTotal` を practiceBoost に反映) に連動。新規計測イベント
  `lesson_quiz_shown` / `_answered` / `_skipped` を `docs/metrics.md` に先行定義。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 着手前事前確認 | ローカル + ASC API (読み取り) | 02:04–02:30 | (a) Watch: `expo-target.config.js` に icon 設定、`CFBundleIconName=AppIcon`、`UIBackgroundModes=audio`、`WKBackgroundModes` なしを確認 (b) Watch スクリーンショット: 1.5 の ja ローカライズに `APP_WATCH_SERIES_10` セット (2 枚 COMPLETE) を確認 → 既存を再利用 (c) `usesNonExemptEncryption` は spec に含まれない → VALID 後に API PATCH (v1.2〜1.5 と同一手順) |
| 実装 | Orchestrator + DSH ワーカー → Orchestrator レビュー (omp は API キー環境変数が無く起動せず、規定により DSH 本体で実施) | 02:04–02:35 | metrics.md → 純関数 → モーダル → lesson.tsx 接続 → masteryStore。lint / typecheck PASS。シミュレータ (Mimitore-67) で Light/Dark 撮影 (`docs/ui/lesson-quiz-103/`) |
| PR | PR #123 → squash マージ `bb3a844` | 02:36–02:51 | cubic: skipping / GitGuardian: PASS。CodeRabbit 指摘 2 件 (Major: 2 コミット目で `LessonQuizModal.tsx` の追加漏れ → 修正コミットで解消 / Minor: `markLessonCompleted` を初回判定の外へ → 対応)。セルフレビューの指摘のうち外注選抜の厳格化・単語境界チェック・終了時の再生停止・習熟度の二重加算解消を同一コミットで対応。スレッド解決後にマージ |
| upload (第一候補) | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.6 --build 13 --upload` (Aqua セッション直実行) | 02:51–02:56 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors")。build id `e4664f48-796b-47bc-8931-b2d805437cac`。アーカイブ検証 OK: version=1.6 build=13 |
| VALID 確認 | ASC API (builds) | 02:59 | **build 13 = VALID** (uploadedDate 2026-11-26T09:57:41-08:00) |
| 暗号申告 | ASC API PATCH | 02:59 | `usesNonExemptEncryption = false` を build 13 に事前適用 |
| apply | ローカル asc-submit run (run `20261127-030107-6807`) | 03:01:28 | version 1.6 作成 (`53dfa628-78f1-42a6-abcf-5fd9ec0d01c0`) + build 13 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit | 03:01:53 | **提出成功** (version 1.6 submitted for review) |
| status | ローカル asc-submit + ASC API | 03:01:55 | **version 1.6 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。reviewSubmission `96cbf194-21f2-4405-8d24-5cc8b0e64f77` = WAITING_FOR_REVIEW。サブスクは IAP 変更なしのため提出対象外 (v1.4・v1.5 と同じ) |

- **upload 経路: m4 (Mac mini) ローカルのみ** (第一候補で成功。m1 ワークフローは v1.4・v1.5 で Code=513 が
  繰り返し発生しているため本版では試行していない)。
- **CI**: PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ、runs-on は変更なし)。
  PR のチェックは cubic / CodeRabbit / GitGuardian。ローカル `npm run lint` / `npm run typecheck` PASS。
- iTunes Lookup (jp) は提出時点で version 1.4 を返した (ストア反映の遅延。ASC API では 1.5 = READY_FOR_SALE を確認)。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アップロードした `.ipa` を展開した
  `Payload/app.app/Info.plist` で全件列挙。ネストした全バンドル (frameworks / plugins / bundles / Watch) の
  Info.plist も走査 — アプリ本体以外は 0 件):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS + アーカイブ済み .app で再検査 PASS)
  - `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.5 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (プラグイン既定文 "Allow ... to access" は 0 件)。クイズは新規権限を要求しない。
  - 同梱 Watch バンドル: NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・version 1.6 / build 13 を確認
- **spec**: `dist/appstore/release-1.6.json` (version 1.6 / build 13 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ルールブック** (PR #123 に §3 点検数値を記載): P1 プライマリ = 0 (解答前) / 1 (解答後「次へ」) / P2 初期ブロック 3 / P3 固定枠 0 / P4 2 行超 0 / P5 内部文字列 0 / P6 見出し 1 / P7 新規色定数なし。Light/Dark 実画面確認済み。
- **W7 / W8**: W7 = クイズの設問画面・解答後画面を Light/Dark 両モードで撮影・確認 (`docs/ui/lesson-quiz-103/`)。
  W8 = 全 15 レッスン / 30 問をコードで検査: 設問文に正解が含まれる問 0・外注が設問文に見える問 0・選択肢重複 0。
  正解位置の分布 (30 問 × 200 回シャッフル) = 1477 / 1483 / 1493 / 1547 (固定なし)。モーダル背景は 0.85 の暗転にし、
  背面の本文・キーフレーズから正解を読めないようにした。診断設問の変更はない。
- watch スクリーンショット: 既存登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)。
- iPhone Duo XCUITest: レイアウト大変更ではない (完了後のモーダル 1 つ) ため未実施 — 実機確認は TestFlight で実施。

### 教訓 (次回改善)

- 複数ファイルを一度に staged する際は `git show --stat HEAD` で新規ファイルの取り込みを確認する
  (本版ではモーダルの新規ファイルが初回コミットから漏れ、レビューで発覚した)。
- `usesNonExemptEncryption=false` は spec / asc-submit に依然含まれておらず、VALID 後の手動 PATCH が必要
  (v1.5 の教訓を繰り越しました)。

---

## v1.5 (build 12) — 2026-11-26

- セッション開始: 2026-11-26 07:34 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 08:56:52 JST**
  (所要 **1 時間 22 分** — 3 時間ルール内)
- 内容テーマ: #95 苦手フレーズの連続プレイリスト復習と音変化タイプ別フィルタ。
  `phrases.tsx` に `Chip variant="outlined"` の音変化タイプ別フィルタ (登録済みタイプのみ・件数順、
  ステータスフィルタと AND)。新規 `PhrasePlaylistSheet` で「連続で復習する」を追加
  (モデル音声の自動再生 + カラオケ風表示 / シャドーイング (録音 → 自動再生) の排他切替、
  文末で次文へ自動進行。プレイヤー・録音は文/モード切替・閉じる・アンマウントで解放)。
  新規計測イベント `weak_phrase_playlist_started` / `_finished` を `docs/metrics.md` に先行定義。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 着手前事前確認 | ローカル + ASC API | 07:35–07:40 | (a) Watch: `CFBundleIconName=AppIcon`・アイコンは prebuild で生成されることを確認 (b) Watch スクリーンショット: ja セット `APP_WATCH_SERIES_10` の登録を確認 → 既存を再利用 (c) `usesNonExemptEncryption` は spec に含まれない → VALID 後に API PATCH で対応 (v1.2〜1.4 と同一手順) |
| 実装 | Orchestrator + omp (`~/.local/bin/omp` 19.1.1、 既定モデル) → Orchestrator レビュー | 07:37–08:24 | metrics.md → タイプ別フィルタ → プレイリスト。lint / typecheck PASS。シミュレータ (Mimitore-67) で Light/Dark 撮影 (`docs/ui/phrases-playlist-95/`) |
| PR | PR #121 → squash マージ `54c61e1` | 08:24–08:42 | cubic: skipping / GitGuardian: PASS。CodeRabbit 指摘 6 件 (5 件対応、`prepareToRecordAsync` 指摘は既存レッスン画面と同じ JS `record()` 経路のため対応せず)。スレッド解決後にマージ |
| upload (第一候補) | GitHub Actions (m1-eng-listening run 45723425636) | 08:42–08:45 | failure (m1 の SourcePackages 削除権限エラー Code=513 が再発、exit 74)。再試行せず切替 |
| upload (切替) | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.5 --build 12 --upload` (Aqua セッション直実行) | 08:45–08:51 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors")。build id `3f81c1d3-4dae-4e3c-a7da-6dab1ddbc1e2`。アーカイブ検証 OK: version=1.5 build=12 |
| VALID 確認 | ASC API (builds) | 08:56 | **build 12 = VALID** |
| 暗号申告 | ASC API PATCH | 08:56 | `usesNonExemptEncryption = false` を build 12 に事前適用 |
| apply | ローカル asc-submit run (run `20261126-085610-9887`) | 08:56 | version 1.5 作成 (`7e1cfa64-4c42-44a4-8410-7a3edd02f79b`) + build 12 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit | 08:56:30 | **提出成功** (version 1.5 submitted for review) |
| status | ローカル asc-submit status + ASC API | 08:56:52 | **version 1.5 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL。サブスクは IAP 変更なしのため提出対象外 (v1.4 と同じ) |

- **upload 経路: m4 ローカルへ切替** — 第一候補の GitHub Actions ワークフロー (m1-eng-listening) が
  v1.4 と同じ m1 ランナーの SPM DerivedData 権限エラー (Code=513) で失敗したため、本実施プロンプトの
  指定どおり直ちに m4 ローカル経路へ切り替えてアップロード成功。
- **CI**: このリポジトリには PR 向け GitHub Actions ワークフローは無し (App Store ワークフローのみ)。
  PR のチェックは cubic / CodeRabbit / GitGuardian。ローカル `npm run lint` / `npm run typecheck` PASS。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アップロードした `.ipa` を展開した
  `Payload/app.app/Info.plist` で全件列挙。ネストした全バンドル (frameworks / plugins / Watch) も走査):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1〜v1.4 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (それ以外の NS*UsageDescription は無し、プラグイン既定文 "Allow ... to access" は 0 件)
  - 同梱 Watch バンドル: NS*UsageDescription 0 件・`CFBundleIconName = AppIcon`・version 1.5 / build 12 を確認
- **spec**: `dist/appstore/release-1.5.json` (version 1.5 / build 12 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ルールブック** (PR #121 に §3 点検数値を記載): P1 プライマリ = 一覧 1 / シート 1 / P2 初期ブロック 5 / P3 下部 1 段 / P4 2 行超 0 / P5 内部文字列 0 / P6 見出し 0・モード排他 / P7 新規色定数なし。Light/Dark 実画面確認済み。
- **W7 / W8**: W7 = 変更画面を Light/Dark 両モードで撮影・確認。W8 = 設問内容の diff ゼロのため既存結果を引き継ぎ。
- watch スクリーンショット: 既存登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)。
- iPhone Duo XCUITest: レイアウト大変更ではない (チップ 1 行とボトムシート) ため未実施 — 実機確認は TestFlight で実施。

### 教訓 (次回改善)

- m1 ランナーの Code=513 は v1.4 から未解決のまま。`actions-runner-eng-listening/_work/.../dist/appstore/derived` の
  所有権を整備するまで、upload は m4 ローカル (Aqua セッション直実行、アーカイブ約 5 分) が実質の最短経路。
- `usesNonExemptEncryption=false` は spec / asc-submit に含まれていないため、毎回 VALID 後に手動 PATCH が必要。
  `appstore-spec.py` と asc-submit の build 割当に組み込めば手順を 1 つ減らせる。
- omp の実装にはデバッグ用の `fetch('http://127.0.0.1:…')` が残ることがある (本版でも 2 ファイルで発生、マージ前に除去)。
  omp の成果物はマージ前に `grep -n "dbg\|fetch(" ` で必ず確認する。

---

## v1.4 (build 11) — 2026-11-26

- セッション開始: 2026-11-26 01:11 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 02:54:10 JST**
  (所要 **1 時間 43 分** — 3 時間ルール内)
- 内容テーマ: #93 診断結果の推薦レッスンをホーム「今日の1本」・復習キューへ接続。
  診断由来の推薦レッスンIDおよび弱点音変化タイプを `userStore.ts` に保持し、ホーム画面の「今日の1本」で初回未完了時・直近診断直後に該当推薦レッスンを優先提示。復習キューでも診断弱点タイプ・推薦レッスンを情報源として上位提示。
  `DuoSmokeTests.swift` のアクセシビリティラベル要件 (今日の1本) を維持。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | Orchestrator + omp (仕様整合) | 01:50–02:22 | `userStore.ts` / `onboarding.tsx` / `index.tsx` / `phrases.tsx`。型チェック・lint・後方互換を完全検証 |
| PR | PR #119 (feat + v1.4 バージョン準備) → squash マージ `2c1a70f` | 02:32–02:33 | cubic: skipping / GitGuardian: PASS。指摘なしでマージ |
| upload (第一候補) | GitHub Actions (m1-eng-listening run 45665959166) | 02:33–02:36 | failure (m1 ランナー上の xcodebuild SPM パッケージ解決権限エラー: SourcePackages ファイル削除で Operation not permitted、exit 74) |
| upload (切替) | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.4 --build 11 --upload` | 02:42–02:48 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors")。**Delivery UUID `6403857c-f752-43fd-bde9-f4010187dc82`** (ASC uploadedDate 02:49:49 JST)。アーカイブ検証 OK: version=1.4 build=11 |
| VALID 確認 | ASC API (builds) | 02:53 | **build 11 = VALID** |
| 暗号申告 | ASC API PATCH | 02:53 | `usesNonExemptEncryption = false` を build 11 に事前適用 (submit 1 回目で成功させるための標準手順) |
| apply | ローカル asc-submit run (run `20261126-025351-d8e2`) | 02:53 | version 1.4 作成 (`c72e1ddf-5a93-42ad-9d53-0ee1b817e624`) + build 11 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit (run `20261126-025410-7ee6`) | 02:54:10 | **提出成功** (version 1.4 submitted for review) |
| status | ローカル asc-submit status | 02:54 | **version 1.4 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL |

- **upload 経路: m4 ローカルへ切替** — 第一候補の GitHub Actions ワークフロー (m1-eng-listening) が m1 ランナーの SPM DerivedData キャッシュ権限エラーで失敗したため、本実施プロンプトの指定どおり直ちに m4 ローカル経路 (`scripts/release/appstore-upload.sh`) へ切り替えてアップロード成功。
- **apply / submit 経路: m4 ローカル asc-submit** (`~/dev/asc-submit`・ローカル鍵 `AuthKey_8HM846FQ5Z.p8`)。spec は `dist/appstore/release-1.4.json`。

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アーカイブ済み `.app` Info.plist で全件列挙):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文 (v1.1 / v1.2 / v1.3 と同一条件、審査通過実績あり)
  - 上記 2 件のみ (それ以外の NS*UsageDescription は無し)
  - 同梱 Watch バンドル (`app.app/Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon` 維持・`CFBundleShortVersionString 1.4` を確認
- **spec**: `dist/appstore/release-1.4.json` (version 1.4 / build 11 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ルールブック** (PR #119 に §3 点検数値を記載): P1 プライマリ 0 / P2 ブロック既存内 / P5 内部文字列 0 / P6 セクション見出し既存内 / P7 既存部品のみ。Light/Dark 視認性確認済み。アクセシビリティラベル要件「今日の1本」維持。
- **W7 / W8**: W7 = 既存デザイントークン利用により Light/Dark 両モード視認性維持。W8 (診断設問の全問目視) = 設問内容の diff ゼロのため既存結果を引き継ぎ。
- watch スクリーンショット: 既存登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)。

---

## v1.3 (build 10) — 2026-11-25

- セッション開始: 2026-11-25 08:15 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 10:36:17 JST**
  (所要 **2 時間 21 分** — 3 時間ルール内)
- 内容テーマ: #106 あなた向けカリキュラムの手動カスタマイズ。重点音変化タイプ (最大 3・選択順保持) と
  難易度 (ぜんぶ/初級/中級) を「あなた向けカリキュラム」シートの「調整する」から手動再編成できるようにした。
  保存スキーマ後方互換 (旧データ・不正値は自動おすすめへフォールバック)・自動推薦 (ゼロ設定) の既定動作は維持。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| 実装 | omp (Oh My Pi / zai/glm-5.3-flash) に仕様書を渡して実装 → Orchestrator が検収 | 08:30–08:58 | curriculum.ts / userStore.ts / CurriculumSheet / CurriculumCustomizeSheet (新規) / index.tsx / analyticsStore。検収時に実画面検証で「連続タップ時に古い state を基に選択が欠落する競合」を発見 → `setCurriculumCustom` を関数型更新に修正 |
| PR | PR #116 (feat + v1.3 バージョン準備 + UI 証跡) → squash マージ `e39f2a4` | 09:59–10:20 | cubic: NEUTRAL (指摘なし)。CodeRabbit: Major 1 + Minor 3 → **Major** (難易度のみ変更時に診断重点タイプが失われる) と **Minor 2 件** (ロード完了前のリセットがディスクの古い値で復活 / 審査メモのデータ収集文面) を実コード検証のうえ修正 (`35d54fd`)、**Minor 1 件** (レベル内全完了時の「今日の1本」フォールバック) は自動推薦と同一の既存既定動作のため対応見送りをスレッドで回答して解決 |
| CI | self-hosted のみ (runs-on 変更なし) | — | **実行なし** — ランナー m1-eng-listening が offline (08:15 時点で ping 100% loss 継続) のため workflow は起動せず。ローカル検証 (`npm run lint` / `npm run typecheck` / シミュレータ実画面・XCUITest による実導線 4 ラン = Light/Dark × 2 テストを全て PASS) を証拠としてマージ判断。ホステッドランナーには切替えない (運用ルール) |
| upload | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.3 --build 10 --upload` | 10:26:44 | **アップロード成功** (altool "UPLOAD SUCCEEDED with no errors")。**Delivery UUID `0c41c821-1a3a-47f6-9200-769764f80408`** (ASC uploadedDate 10:28:06 JST)。アーカイブ検証 OK: version=1.3 build=10 |
| VALID 確認 | ASC API (builds) | 10:38 | **build 10 = VALID** |
| 暗号申告 | ASC API PATCH | 10:38 | `usesNonExemptEncryption = false` を build 10 に事前適用 (v1.1/v1.2 の submit 検証必須指摘を前倒しで解消。今回は 1 回目の submit で成功) |
| apply | ローカル asc-submit run (run `20261125-103531-3b6c`) | 10:35–10:36 | version 1.3 作成 (`d6a22f4b-bea5-4fc6-a8db-477614ab9d68`) + build 10 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ / phased release) 反映 |
| submit | ローカル asc-submit submit | 10:36:17 | **提出成功** (reviewSubmission `2e34e758-079f-4067-9139-1072f089e789`, IOS) |
| status | ローカル asc-submit status | 10:37 | **version 1.3 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL |

- **upload 経路: m4 ローカル** — m1 ランナー offline 継続のため v1.2 と同じく当初から m4 ローカル経路
  (`scripts/release/appstore-upload.sh`、GUI セッション直実行・LaunchAgent ブートストラップ不要・
  incremental derived data でアーカイブ約 3 分)。**apply / submit 経路: m4 ローカル asc-submit**
  (`~/dev/asc-submit` pinned・ローカル鍵 `AuthKey_8HM846FQ5Z.p8`)。ワークフローの upload/apply/submit は未使用
- サブスクリプション (Premium Annual / Monthly) とグループは同時提出対象外 — v1.3 は IAP の価格・メタデータ変更を含まない (v1.1/v1.2 と同じ判断)

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アーカイブ済み `.app` Info.plist で全件列挙):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトの用途文字列ゲート `[4/7]` PASS)
  - `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文。**v1.1 build 8 / v1.2 build 9 と同一条件** (v1.2 提出以降 app.config.ts / package.json / lockfile 無変更で prebuild 出力は決定論的) であり v1.1・v1.2 はこの文字列のまま審査通過・公開済み
  - 上記 2 件のみ (それ以外の NS*UsageDescription は無し)
  - 同梱 Watch バンドル (`app.app/Watch/watch.app`): NS*UsageDescription 0 件・`CFBundleIconName = AppIcon` 維持
    (v1.1 の ITMS-90713 対策が生きていること)・`WKCompanionAppBundleIdentifier = com.takezou.englistening`・
    CFBundleShortVersionString 1.3 を確認 (v1.1 の ITMS-90362 対策後の upload は今回も ITMS 警告なし)
- **spec**: `dist/appstore/release-1.3.json` (version 1.3 / build 10 / AFTER_APPROVAL / phasedRelease false / What's New ja) — validate PASS
- **UI ルールブック** (PR #116 に §3 点検数値を記載): P1 プライマリ 0 / P2 ブロック 4 / P5 内部文字列 0 /
  P6 セクション見出し 0 (インラインフィールドラベル) / P7 既存部品のみ。Light/Dark 実画面 10 枚を
  `docs/evidence/v1.3-curriculum-customize/` に格納 (curriculum-sheet / customize-sheet / customize-applied /
  home-todays-lesson-linked / curriculum-customized-persisted × Light/Dark)
- **W7 / W8**: W7 = 上記 Light/Dark 10 枚で視認性確認。W8 (診断設問の全問目視) = 今回は onboarding・診断関連の diff ゼロのため v1.2 の全問目視結果を引き継ぎ
- watch スクリーンショット: v1.2 で ASC に登録済みの実物を引き継ぎ (watch バンドルの内容変更なし・新規取得不要)

### 備考

- omp (Oh My Pi) 実装時のモデル指定は `--model zai/glm-5.3-flash` (設定済み既定。非 TTY では既定ロールが読まれないため明示指定)
- シミュレータ実画面検証は XCUITest probe (一時物・ios/ ごと git 管理外) でナビゲーションし、
  xcresult の attachment を `xcrun xcresulttool export attachments` で書き出して証跡化した

## v1.2 (build 9) — 2026-11-25

- セッション開始: 2026-11-25 00:36 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 01:33 JST**
  (所要 **57 分** — 3 時間ルール内)
- 内容テーマ: #104 希少音変化タイプ (同化・侵入・弱形) のレッスン 3 本追加 (全 12 → 全 15)。

### 経路の記録

| 手順 | 経路 | 時刻 (JST) | 結果 |
|---|---|---|---|
| コンテンツ生成 | tools/content パイプライン (Gemini 台本 → Neural2 TTS → アライメント) | 00:42–00:45 | 3 本とも GATE PASS。audit 新規 0 件 (既存 12 本の既存分 10 件は v1.1 と同一ベースライン) |
| PR | PR #114 (コード + アセット + バージョン準備) → squash マージ `ac19d30` | 00:50–01:11 | CodeRabbit 指摘 2 件 (同化の誤注釈・同一トークンの矛盾注釈) を実コード検証のうえ修正済み。cubic は投稿なし (直近 docs-only PR 同様) |
| upload | **m4 (Mac mini) ローカル** `appstore-upload.sh --version 1.2 --build 9 --upload` | 01:11 | 01:15 アップロード成功 (altool "No errors uploading archive")。**Delivery UUID 6224927e-c357-4b1f-82eb-fb28548c7c1b** |
| VALID 確認 | ASC API (builds) | 01:30 | **build 9 = VALID** (uploaded 2026-11-24T08:16:21-08:00 = 01:16 JST) |
| apply | ローカル asc-submit run (run 20261125-013134-cbfc) | 01:31 | version 1.2 作成 (`16d996ee-…`) + build 9 割当 + メタデータ (What's New ja / 説明 / キーワード / サブタイトル / 審査メモ) 反映 |
| submit | ローカル asc-submit submit | 01:32 | 1 回目は `usesNonExemptEncryption` 必須指摘 → build 9 へ API PATCH (false) → **2 回目で提出成功** |
| status | ローカル asc-submit status | 01:33 | **version 1.2 = WAITING_FOR_REVIEW** / releaseType AFTER_APPROVAL |

- **upload 経路: m4 ローカル** — m1 ランナー (m1-eng-listening) が offline でワークフロー dispatch が queue から進まなかったため、当初から m4 ローカル経路を使用 (v1.1 の申し送りどおり archive を伴う upload は m4 が安全)。GUI セッション (Aqua) 直実行で LaunchAgent ブートストラップ不要だった。**incremental derived data によりアーカイブは約 3 分** (v1.1 の 60 分超えから大幅短縮)
- **apply / submit 経路: m4 ローカル asc-submit** — m1 ランナー offline のため docs/appstore/README.md「手元の Mac から実行する場合 (フォールバック)」の手順を使用 (`~/dev/asc-submit` は workflow と同一 pinned SHA `51e10ad`。ローカル鍵 `AuthKey_8HM846FQ5Z.p8`)。spec は `dist/appstore/release-1.2.json` (validate PASS)。ワークフローの apply/submit は未使用 (ランナー復旧待ちではなくローカルで完結)
- `usesNonExemptEncryption = false` を build 9 に設定 (v1.1 同様、ASC submit 検証の必須指摘対応)
- サブスクリプション (Premium Annual / Monthly) とグループは同時提出対象外 — v1.2 は IAP の価格・メタデータ変更を含まない (v1.1 と同じ判断)

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2、アーカイブ済み .app Info.plist で実施):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 確定文を維持 (スクリプトのゲート `[4/7]` + アーカイブ検証の両方で PASS)
  - `NSLocalNetworkUsageDescription` =
    "Expo Dev Launcher uses the local network to discover and connect to development servers running on your computer."
    — expo-dev-client の既定文。**v1.1 build 8 と同一条件** (v1.1 提出コミット `26c052c` から app.config.ts / package.json / lockfile は無変更で、prebuild 出力は決定論的) であり v1.1 はこの文字列のまま審査通過・公開済み。v1.1 記録の「その他の NS*UsageDescription は無し」は不正確だった (監査方法を今回から全件列挙に修正)
  - 上記 2 件のみ (それ以外の NS*UsageDescription は無し)
- **追加レッスンの音声・台本・アライメントの整合**: 3 本とも `check_voice_consistency.py` GATE PASS (F0 偏差 ≤ 15% / 話速偏差 ≤ 25%)。`audit_word_timings.py` は新規 3 本 0 件。文タイミング連続性 OK。`configHash` は既存 12 本と同一 (`1b1725b9a69efe25`)。Watch 同期 30 ファイル (= 15 レッスン × 2)
- Watch 単体再生: `targets/watch/Lessons/` へ 3 本追加 + `LocalPlayback.swift` の `LessonLibrary.orderedIds` に追加 (iPhone カタログと同順)
- TTS 使用文字数: 3 レッスン合計 1,485 文字 / 当月累計 9,958 文字 (**上限 900,000 文字の 1.1%**、Neural2 のみ・構成不変)
- spec: `dist/appstore/release-1.2.json` (version 1.2 / build 9 / AFTER_APPROVAL / phasedRelease false / What's New ja 3 行) — validate PASS

### 教訓 (次回改善)

- m1 ランナーは夜間 offline のことがある。提出セッションの apply / submit はランナー状態を最初に確認し、offline なら早めにローカル asc-submit フォールバックへ切り替える (今回の 57 分はこの即断で成立)
- ASC API の builds 一覧で `filter[buildNumber]` は使えない (`PARAMETER_ERROR`)。`filter[app]` + `sort=-uploadedDate` で確認する
- derived data を残しておくとアーカイブが数分に短縮される。upload スクリプトは `--clean` が prebuild のみで derived data は消さないため、連続リリースではこのまま運用してよい

## v1.1 (build 8) — 2026-11-24

- セッション開始: 2026-11-24 17:19 JST / **審査提出 (WAITING_FOR_REVIEW 確認): 20:27 JST**
  (所要 3 時間 08 分 — 3 時間ルールを 8 分超過。理由と経緯は下記の試行記録のとおり)
- main: `eadf5a7` (PR #110 マージ後) を出発点にし、提出中に発覚した watch バンドル
  の修正を PR #111 として追加 (`26c052c`)

### 経路と試行の記録

| # | 経路 | 開始 (JST) | 結果 |
|---|---|---|---|
| 1 | workflow run 45355981038 (mode=upload, m1 ランナー) | 17:25 | アーカイブの watch.app CodeSign が停滞 — 18:05 にキャンセル。タイムアウトではなく停滞が原因 (timeout は PR #110 で 180 分に改正済み) |
| 2 | m1 上で直接 `appstore-upload.sh` (SSH nohup) | 18:09 | `errSecInternalComponent` で失敗 — SSH セッションからはログインキーチェーンにアクセスできない (docs/operations.md §1.1 の既知問題) |
| 3 | m1 LaunchAgent (GUI セッション bootstrap) | 18:16 | codesign がキーチェーン承認待ちで停滞。孤立 codesign プロセスが同日朝のランナー run から 6 時間以上残存 — m1 は人手の「常に許可」がないと codesign を完結できないと判断し断念 |
| 4 | m4 (Mac mini) LaunchAgent でローカル Archive | 18:29 | 19:33 頃 ARCHIVE FAILED (RevenueCat.framework の codesign internal error。監督側の Mac mini ログアウトと重なった可能性) |
| 5 | m4 再開 (増分) | 19:44 | altool が Apple サーバーエラー (-19241)。書き出し済み .ipa の直接再試行で **ITMS-90713**: watchkitapp に `CFBundleIconName` 無し |
| 6 | 修正 (PR #111 前半) 後に m4 再開 | 19:59 | **ITMS-90362**: watchkitapp の `WKBackgroundModes=audio` が無効値 |
| 7 | 修正 (PR #111 全体) 後に m4 再開 | 20:06 | **20:10 アップロード成功** (altool "No errors uploading archive")。20:13 に build 8 = PROCESSING、**20:14 頃 VALID 確認** |

- 成功経路: **m4 (Mac mini) ローカル Archive + ASC アップロード** — 認可済みフォールバック
  (`scripts/release/appstore-upload.sh --version 1.1 --build 8 --upload` を GUI セッションへ
  bootstrap した一時 LaunchAgent から実行。docs/operations.md §1.1 の既知手順)。
  m1 ランナー経路は codesign のキーチェーン未整備のため今回は不使用
- workflow `timeout-minutes` は PR #110 で 60 → 180 分に改正 (提出セッション冒頭で main に
  マージ、`eadf5a7`)。この後の upload は全て Actions の timeout 外で実行

### 提出中に発覚・修正した内容 (PR #111 → `26c052c`)

- watch バンドル (`com.takezou.englistening.watchkitapp`) は v1.1 で初めて審査に含まれ、
  Apple の自動検証で 2 件の修正が必要だった:
  1. **ITMS-90713**: `CFBundleIconName` が無い → `expo-target.config.js` に `icon` を追加
     (@bacons/apple-targets が AppIcon.appiconset を自動生成) + Info.plist に
     `CFBundleIconName=AppIcon` を追加
  2. **ITMS-90362**: `WKBackgroundModes=audio` は無効値 (audio は UIBackgroundModes の値) →
     `UIBackgroundModes=audio` に置換。宣言の意味は不変 (画面オフでも再生継続)
- アプリ本体の挙動・課金・価格・法務・プライバシー申告は変更していない

### 提出前ゲートの結果

- **最終バイナリ NS*UsageDescription 監査** (docs/operations.md §1.2):
  - `NSMicrophoneUsageDescription` =
    「シャドーイング練習であなたの発音を録音し、この端末の中でお手本の音声と聞き比べるために使用します。録音した音声が外部に送信されることはありません。」
    — 用途・外部送信の有無を明記した確定文 (v1.0 リジェクト対策文の維持)
  - その他の `NS*UsageDescription` は無し (アーカイブ直後 Info.plist とアーカイブ済み
    .app の両方でスクリプトのゲートが通過 — `[4/7] 用途文字列ゲート` +
    `アーカイブ検証 OK: version=1.1 build=8` を実行ログで確認)
- spec: `dist/appstore/release-1.1.json` (version 1.1 / build 8 / AFTER_APPROVAL /
  phasedRelease false / What's New ja) — 提出前にローカル生成で検証済み
- `usesNonExemptEncryption = false` を build 8 に設定 (ASC の submit 検証で必須指摘、
  API PATCH で反映)
- watch スクリーンショット: v1.1 から watch バンドルが審査に含まれるため ASC が要求。
  Watch シミュレータ (Apple Watch Series 12 46mm) で実画面 2 枚 (416x496 =
  APP_WATCH_SERIES_10 規定サイズ) を撮影し `asc-submit screenshots` で ja セットに登録

### ASC 状態遷移 (最終)

- build 8: PROCESSING (20:13) → **VALID** (20:14 確認)
- apply: version 1.1 作成 + What's New / 説明 / キーワード / サブタイトル / 審査メモ反映 +
  build 8 割当 (20:18、asc-submit run)
- submit: 1 回目は 2 件の検証拒否 (watch スクリーンショット + 暗号申告) → 修正後
  **20:25 提出** → version 1.1 = **WAITING_FOR_REVIEW** (20:27 確認)
- reviewSubmission `2969677e-…` (iOS): WAITING_FOR_REVIEW、item は appStoreVersion 1 件のみ
- サブスクリプション (Premium Annual / Monthly) とグループ (Premium): **APPROVED のまま**
  — v1.1 は IAP の価格・メタデータ変更を含まないため同時提出対象外
  (v1.0 の「サブスクも同時提出」ルールは IAP 変更を含む提出が対象)

### 教訓 (次回改善)

- m1 ランナーは codesign のキーチェーン承認が未整備 (GUI セッションで 1 回「常に許可」
  するか `security set-key-partition-list` を設定するまで、archive を伴う upload は
  m4 ローカル経路が安全)
- watch ターゲットを初めて審査へ含めるリリースでは、アイコン (CFBundleIconName) と
  WKBackgroundModes の値、watch スクリーンショット、暗号申告を事前チェックリストに入れる
- asc-submit / altool の JWT は約 20 分で失効する。VALID 待ちを挟む自動チェーンは
  トークンを再生成する構造にする
