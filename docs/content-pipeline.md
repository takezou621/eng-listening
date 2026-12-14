# コンテンツ生成パイプライン (TTS)

レッスン台本 JSON から音声付きレッスン (アプリが読む JSON + 音声ファイル) を生成する
パイプライン。音声生成の「仕組み」はアニメ日本史ラボ (`~/dev/anime_japanese_history`
の `tools/audio/`) の YouTube 動画制作と同一で、TTS エンジンだけ Google Cloud
Text-to-Speech に置き換えている (GM 決定: Gemini TTS はアニメ側と 1 日 50 リクエスト枠を
取り合わないため)。

対象 Issue: #2 (TTS 音声合成) / #3 (faster-whisper 単語タイムスタンプ) のスパイク。

## 全体の流れ

```
tools/content/lesson-plan.json       # 53 本計画 (id / type / level / category / situation / speakers / focus?)
        │  ⓪ generate_scripts.py     LLM (Gemini) で台本 JSON を生成 + バリデーション
        ▼
tools/content/lessons/<id>.json      # 入力: 台本 (話者・英文・チャンク・直訳・リンキング注釈)
        │  ① generate_lesson.py      行ごと Cloud TTS 生成 (文字数カウンタ付き)
        ▼
tools/content/build/<id>/lines/*.wav # 中間生成物 (gitignore、削除して再生成できる)
        │  ② check_voice_consistency.py  一貫性ゲート (F0 / words-per-sec)
        ▼
        │  ③ build_lesson.py         連結 → m4a、faster-whisper で単語タイムスタンプ
        ▼
assets/lessons/<id>/                 # 出力: アプリが読む成果物 (コミットする)
  ├ lesson.json                      #   文・単語・チャンクのタイムスタンプ + 注釈
  ├ audio.m4a                        #   連結済み 1 トラック (AAC)
  ├ manifest.json                    #   config hash と生成メタ (混在防止)
  └ voice_consistency_report.json    #   ゲートの測定値と合否
```

アプリ側は `src/features/lesson/registry.ts` が `assets/lessons/<id>/` を require し、
`/lesson` 画面 (`src/app/lesson.tsx`) で再生・カラオケ表示・文シークをする。
`/lesson?lesson=<id>` でレッスンを切り替えられる (既定は cafe-ordering)。

## 台本の LLM 生成 (Issue #1, generate_scripts.py)

53 本計画は `tools/content/lesson-plan.json` (v1.0: 会話 8 本 + モノローグ 4 本の 12 本、
v1.2 #104 第 1 波・v1.22 #104 第 2 波・v1.23 #104 第 3 波: それぞれ希少音変化特化 3 本、v1.26 #104 第 4 波: 同化 3 本 + 侵入 1 本、v1.27 #104 第 5 波: 口蓋化 3 本 + 縮約 1 本、v1.28 #104 第 6 波: 脱落 3 本 + 弱形 1 本、v1.29 #104 第 7 波: 弾音化 2 本 + 縮約 2 本、v1.30 #104 第 8 波: 侵入 2 本 + 同化 2 本、v1.31 #104 第 9 波: 脱落 2 本 + 口蓋化 2 本、v1.32 #104 第 10 波: 侵入 2 本 + 縮約 2 本、v1.33 #104 第 11 波: 同化 3 本 + 侵入 1 本の計 53 本、
シチュエーション重複なし)。cafe-ordering は既存ファイルが正なので再生成しない
(`--force` を付けても常にスキップする)。

```bash
# 全レッスン (既存ファイルはスキップ)
GEMINI_API_KEY=... uv run --project tools/content python tools/content/generate_scripts.py --all
# 1 本だけ (既存があっても再生成)
GEMINI_API_KEY=... uv run --project tools/content python tools/content/generate_scripts.py --lesson <id>
```

- **LLM**: Gemini API (`gemini-3.8-flash`)、Structured Outputs (JSON モード +
  response_schema で台本スキーマを強制)。
- **認証**: mini 上のアニメ日本史ラボのツール群と同じ `GEMINI_API_KEY`
  (~/.zshrc の export。google-genai SDK に渡す)。キーの値をログ・PR・コミットに
  出してはならない。Muse 環境の credential surrogate (/opt/muse/...) は mini に
  存在しないため、この環境でアニメ側が実際に使っている環境変数方式を再利用している。
- **品質ルール (プロンプトで指示 + バリデーションで強制)**:
  - 英文は TOEIC 400〜750 レベル。「知っている単語なのに聞き取れない」音の変化を体験できる
  - linking 注釈は 1 レッスン 6 箇所以上、1 行 1〜2 箇所まで（同一行の重複 span は拒否）
  - 計画に `focus: { type, minCount }` があるレッスンは、指定タイプの注釈を `minCount` 箇所以上含めること（`focus.type` / `minCount` の不正は `SystemExit`、件数不足時は再生成）
  - linking.span は text の部分文字列と完全一致
  - chunks は半角スペース 1 個で連結すると text と一致 (空白正規化のうえ検証)
  - translationJa は文単位の自然な日本語訳
  - IPA は /.../ 形式で音声記号のみ (英単語や絵文字は拒否)
  - 話者ロールは voice_config.json の female / male / narrator のみ
  - 行数: 会話 8〜12、モノローグ 10〜14
- **再生成**: バリデーション失敗のレッスンは自動で再生成 (上限 3 回)。
  3 回失敗すると exit 2 で停止するので、結果を報告してから原因を直す。
  id / category / 行番号は計画から機械的に付与される (LLM 出力に依存しない)。

## ゼロコスト制約 (絶対条件)

- 使う声は **Neural2 系のみ** (無料枠: 月 100 万文字)。Studio / Chirp 等の有料単価の
  高い声は `cloud_tts.py` のガードで拒否する。
- パイプラインは月間文字数カウンタ (`tools/content/usage/monthly-YYYY-MM.json`) を持ち、
  **当月累計が 90 万文字 (monthlyStopChars) に達したら生成を停止**して報告する。
  無料枠超過による課金を未然に防ぐためのマージンである。レッスン別の内訳も記録する。
  カウンタは「予約 → 確定」方式: TTS 送信前に文字数を pendingChars として永続予約し、
  成功時に実績へ確定、失敗時に解放する。プロセスが途中で死んでも予約は上限判定に
  残り続けるため、成功分が未計上のまま無料枠を超過することはない
  (長期間残った孤立予約は手動で確認・解放してよい)。
- 課金が発生する設定変更 (API の追加有効化、予算設定の変更など) は行わない。
  必要になったら作業を止めて GM に報告する。

## 認証とクォータプロジェクト

- 認証はこの PC の既存 gcloud ユーザー認証 (`takezou621@gmail.com`) を使う。
  トークンは `gcloud auth print-access-token` で毎回取得し、**ログ・PR・コミットに
  値を出さない**。
- ユーザー認証トークンで呼ぶ際は `X-Goog-User-Project: muse-gemini-514814` ヘッダが
  必須 (無いと 403)。ヘッダ値は voice_config.json の `quotaProject` が唯一の情報源。
- プロジェクトは muse-gemini-514814 (Cloud TTS API 有効化済み)。設定変更はしない。

## 単一構成固定と設定ハッシュ

- 生成パラメータ (声・言語・話速・ピッチ・エフェクトプロファイル) は
  `tools/content/voice_config.json` **だけ**が正。行ごとの場当たり的な変更をしない。
- 障害時も別エンジン・別声へ切り替えない (待って再開する)。フォールバック実装は
  意図的に持たない。
- `generate_lesson.py` は出力先 `manifest.json` に config hash (SHA-256 先頭 16 文字) を
  記録し、**異なる hash の既存音声が同じ出力先にある場合は生成を中止**する。
  voice_config.json を変更して作り直すときは `assets/lessons/<id>/` と
  `tools/content/build/<id>/` を消してから再実行する。

## ウォッチドッグ

- TTS 呼び出しはタイムアウト 180 秒 (`watchdog.timeoutSec`)。ハングしたら自動で切断し、
  上限付きリトライ (3 回 / バックオフ 15・30・60 秒) の後に諦めてエラー報告する。

## 一貫性ゲート (英語向けの適応)

`check_voice_consistency.py` が行 WAV を測定し、話者ごとの中央値から外れた行を弾く。
基準は本家と同じで、速度だけ英語向けに words/sec にしている:

- F0 (基本周波数) 偏差 > 15%
- 発話速度偏差 > 25% (words/sec)

合否は `voice_consistency_report.json` に記録される。レポートには検査対象 WAV の
ダイジェスト (SHA-256) も保存され、build_lesson.py はビルド時に現在の WAV と照合する
(ゲート実行後に音声が入れ替わっていればビルドを拒否する)。FAIL の場合は:

```bash
rm tools/content/build/cafe-ordering/lines/L03_female.wav   # 該当行を削除
uv run --project tools/content python tools/content/generate_lesson.py --lesson cafe-ordering
uv run --project tools/content python tools/content/check_voice_consistency.py --lesson cafe-ordering
```

## 実行手順 (リポジトリ ルートで)

```bash
# 0) 前提条件
#    - Python 依存 (numpy / faster-whisper / av) は uv が tools/content/pyproject.toml
#      から環境を作るため手動導入は不要 (av は 15.x 系に固定)
#    - 外部コマンド ffmpeg が必要 (build_lesson.py が m4a エンコードに使用)。
#      未導入なら先にインストールして PATH から実行できることを確認する:
#        brew install ffmpeg && ffmpeg -version
python3 tools/content/generate_lesson.py --lesson cafe-ordering

# 2) 一貫性ゲート (FAIL なら上記の再生成フロー)
uv run --project tools/content python tools/content/check_voice_consistency.py --lesson cafe-ordering

# 3) 連結 + faster-whisper で単語タイムスタンプ → アプリ用出力
uv run --project tools/content python tools/content/build_lesson.py --lesson cafe-ordering

# lint / typecheck
npm run lint && npm run typecheck
```

faster-whisper は初回に base.en モデル (~75MB) をダウンロードする。
ビルドは whisper の出力を**タイムスタンプのみ**に使う (文字面は台本が正。
whisper が "nine fifty" を "950." のように書くため、difflib でアラインして
台本の単語に Timing を分配する)。

## バッチ生成の実績 (v1.0 の 12 本・2026-11-20 実行)

手順は上記 3 ステップをレッスンごとに実行するだけ (既存の行 WAV はスキップされ、
再実行は 0 文字)。バッチ実行は 1 レッスンあたり 20〜30 秒 (TTS + ゲート + whisper)。

| レッスン | type | 文数 | TTS 文字数 | ゲート | 所要時間 |
|---|---|---|---|---|---|
| cafe-ordering | 会話 | 10 | 476 | PASS | (前回済) |
| hotel-checkin | 会話 | 10 | 642 | PASS (2 文修正後) | 19+7 秒 |
| asking-directions | 会話 | 10 | 459 | PASS (1 回) | 30 秒 |
| shopping-clothes | 会話 | 9 | 357 | PASS (1 回) | 26 秒 |
| restaurant-order | 会話 | 9 | 695 | PASS (2 文修正後) | 19+8 秒 |
| phone-appointment | 会話 | 10 | 572 | PASS (1 文修正後) | 18+7 秒 |
| at-the-airport | 会話 | 10 | 554 | PASS (1 回) | 29 秒 |
| small-talk-coworker | 会話 | 8 | 528 | PASS (1 回) | 21 秒 |
| my-morning-routine | モノローグ | 12 | 682 | PASS (1 文修正後) | 21+15 秒 |
| weekend-in-kyoto | モノローグ | 10 | 796 | PASS (1 回) | 24 秒 |
| introducing-my-hometown | モノローグ | 11 | 602 | PASS (1 回) | 25 秒 |
| my-favorite-movie | モノローグ | 11 | 526 | PASS (1 文修正後) | 20+15 秒 |

- ゲート FAIL からの修正は台本の文単位の軽微な修正のみ (音の変化の注釈と意味を
  変えない)。Cloud TTS は決定論的 (同じ text + voice + config なら同じ音声) なため、
  速度外れ値の行は再生成では収束せず、文の長さを調整して中央値に寄せた。
- 会話レッスンの F0 中央値: female 212〜224 Hz / male 130〜148 Hz。
  モノローグ (narrator / Neural2-A): 160〜168 Hz。
- 当月累計: 7,962 / 900,000 文字 (無料枠月 100 万の 0.8%)。

## 入力台本 (lessons/<id>.json) の形式

```jsonc
{
  "id": "cafe-ordering",             // 出力ディレクトリ名とも一致させる
  "title": "Ordering at a Café",
  "titleJa": "カフェで注文する",
  "type": "conversation",            // conversation | monologue
  "level": "beginner",
  "category": "cafe",
  "speakerNames": { "female": "Barista", "male": "Customer" },
  "lines": [
    {
      "index": 1,                    // 1 起算。ファイル名 L01_<speaker>.wav に使う
      "speaker": "female",           // voice_config.json の voices キー
      "text": "Hi. I'd like a medium latte, please.",
      "chunks": ["Hi.", "I'd like a medium latte", "please."],  // スラッシュ表示の区切り
      "translationJa": "こんにちは。ミディアムサイズのラテをお願いします。",  // 直訳
      "linking": [                   // 音の変化の注釈 (表示は #7)
        { "span": "I'd like a", "type": "linking", "ipa": "/aɪd laɪk‿ə/",
          "noteJa": "ひと続きで発音する。" }
      ]
    }
  ]
}
```

- 生成単位は「文 (行)」。全行で同一構成の TTS を使い、単語レベルの時間は生成後の
  faster-whisper で付ける (#3)。カラオケ表示 (#6)・文シーク (#9) と接続する。
- monologue レッスンは `speaker: "narrator"` を使う (会話レッスンでは不使用)。

## 声の選定 (2026-11-20 実測)

同一文章 (99 文字) で候補 6 声を合成し、F0 と話速を実測して選んだ
(`_voice_audition` としてカウンタに記録済み):

| 候補 | 用途 | F0 中央値 | 話速 | 採用 |
|---|---|---|---|---|
| en-US-Neural2-F | 女性話者 | 228.6 Hz* | 3.01 w/s* | ○ (GM 第一候補。デモ実績あり) |
| en-US-Neural2-D | 男性話者 | 140.4 Hz | 3.50 w/s | ○ (候補中最低 F0 で男女差が最大、話速も中庸) |
| en-US-Neural2-A | ナレーター | 171.4 Hz | 3.34 w/s | ○ (落ち着いた中音域でナレーション向き。話速は最も安定) |
| en-US-Neural2-J | (比較) | 142.0 Hz | 3.47 w/s | × (D と特性が重複) |
| en-US-Neural2-I | (比較) | 149.5 Hz | 3.65 w/s | × (話速が最も速く D と近い) |
| en-US-Neural2-C / E | (比較) | 175–178 Hz | 3.3–3.4 w/s | × (女性は F を継続) |

\* F は本レッスン 10 文のゲート実測値 (voice_consistency_report.json)。男女の F0 差は
約 94 Hz あり、声の混同がないことをゲートが毎回検証する。

## 使用文字数の実績 (2026-11-20, muse-gemini-514814)

| 用途 | 文字数 | リクエスト数 |
|---|---|---|
| 手動接続確認 | 3 | 1 |
| 声のオーディション (6 声) | 594 | 6 |
| カフェ注文レッスン (10 行) | 476 | 10 |
| **当月累計** | **1,073 / 900,000** | **17** |

無料枠 (月 100 万文字) の 0.1% 未満。カウンタは `tools/content/usage/monthly-2026-11.json`。

## 再実行・量産のときの注意

- 台本を書いたら `--lesson <id>` で上記 3 ステップを実行するだけ。
  途中失敗しても再実行すると**既存の行はスキップ**され、欠けている行だけ再生成される
  (請求は未生成分だけ)。
- 特定行だけ作り直すときは `--line N` (複数指定可)。
- 出力は当面リポジトリ内 `assets/lessons/` に置く (#4 の R2 配信は別 Issue)。
  audio.m4a は 64kbps AAC で 37 秒のレッスンが約 280KB。
- 残り 11 本の量産は型が固まってから別途指示する (本 PR は 1 本のスパイク)。
