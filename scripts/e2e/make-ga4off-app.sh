#!/bin/bash
# e2e パイロット用: ビルド済みシミュレータ .app を複製し、GA4 (Firebase Analytics) の
# 収集を無効化した Info.plist を注入する。アプリ本体コード (src/) には触らない。
#
#   使い方: scripts/e2e/make-ga4off-app.sh <元の .app> <出力先 .app>
#   例:     scripts/e2e/make-ga4off-app.sh \
#             /tmp/el-e2e/dd/Build/Products/Release-iphonesimulator/app.app \
#             /tmp/el-e2e/app-ga4off.app
#
# 起動引数 (-FIRAnalyticsCollectionEnabled NO) では無効化できないことを確認済み
# (Firebase Analytics 13.1.1: ログは "Analytics collection enabled" のまま)。
# 有効なのは Info.plist の FIREBASE_ANALYTICS_COLLECTION_ENABLED / _DEACTIVATED。
# 両方を設定する (べき等に上書き)。e2e.config.ts が結果を検査する。
set -euo pipefail

SRC=${1:?元の .app を指定してください}
OUT=${2:?出力先 .app を指定してください}

# 末尾スラッシュをすべて除き、実パスで比較する (/tmp は /private/tmp へのシンボリックリンク)
while [ "$SRC" != "/" ] && [ "${SRC%/}" != "$SRC" ]; do SRC=${SRC%/}; done
while [ "$OUT" != "/" ] && [ "${OUT%/}" != "$OUT" ]; do OUT=${OUT%/}; done
SRC_REAL=$(cd -- "$SRC" 2>/dev/null && pwd -P) || {
  echo "元の .app が見つかりません: $SRC" >&2
  exit 1
}
[ -f "$SRC_REAL/Info.plist" ] || {
  echo "元の .app に Info.plist がありません: $SRC" >&2
  exit 1
}
case "$(basename -- "$OUT")" in
  *.app) ;;
  *)
    echo "出力先は .app で終わるパスにしてください: $OUT" >&2
    exit 1
    ;;
esac
# 出力先の実パスは、親ディレクトリを作らずに既存の最も近い祖先から求める
# (検証前に mkdir すると、不正な出力先でも元の .app 内にディレクトリができてしまう)
resolve_dir() {
  local dir="$1"
  local rel=""
  while [ ! -d "$dir" ]; do
    rel="/$(basename -- "$dir")$rel"
    local parent
    parent=$(dirname -- "$dir")
    [ "$parent" = "$dir" ] && break
    dir="$parent"
  done
  local base_real
  base_real=$(cd -- "$dir" && pwd -P) || exit 1
  # 未存在部分に含まれる "." / ".." を文字列で畳む (畳まないと同一/親子判定をすり抜ける)
  local raw="${base_real}${rel}"
  local -a raw_parts=() parts=()
  IFS=/ read -r -a raw_parts <<< "$raw"
  local seg
  for seg in "${raw_parts[@]}"; do
    case "$seg" in
      "" | ".") continue ;;
      "..")
        if [ "${#parts[@]}" -gt 0 ]; then
          unset "parts[$((${#parts[@]} - 1))]"
        fi
        ;;
      *) parts+=("$seg") ;;
    esac
  done
  if [ "${#parts[@]}" -eq 0 ]; then
    printf '/\n'
  else
    printf '/%s' "${parts[@]}"
    printf '\n'
  fi
}
OUT_DIR=$(resolve_dir "$(dirname -- "$OUT")")
OUT_REAL="${OUT_DIR%/}/$(basename -- "$OUT")"
if [ "$SRC_REAL" = "$OUT_REAL" ] || [ "$SRC" -ef "$OUT" ]; then
  echo "出力先は元の .app と同じです: $OUT" >&2
  exit 1
fi
case "$OUT_REAL/" in
  "$SRC_REAL"/*) echo "出力先を元の .app の中には置けません: $OUT" >&2; exit 1 ;;
esac
case "$SRC_REAL/" in
  "$OUT_REAL"/*) echo "出力先に元の .app を含む場所は指定できません: $OUT" >&2; exit 1 ;;
esac
{ [ -L "$OUT" ] || [ -L "$OUT_REAL" ]; } && {
  echo "出力先がシンボリックリンクです: $OUT" >&2
  exit 1
}

PLIST_BUDDY=/usr/libexec/PlistBuddy
WORK=$(mktemp -d)
trap 'rm -rf "${WORK:?}"' EXIT
STAGING="$WORK/$(basename -- "$OUT")"

cp -Rc "$SRC_REAL" "$STAGING"
# 既存キーがあっても上書きできるよう、一旦削除してから追加する
for KEY in FIREBASE_ANALYTICS_COLLECTION_ENABLED FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED; do
  "$PLIST_BUDDY" -c "Delete :$KEY" "$STAGING/Info.plist" >/dev/null 2>&1 || true
done
"$PLIST_BUDDY" -c "Add :FIREBASE_ANALYTICS_COLLECTION_ENABLED bool false" "$STAGING/Info.plist"
"$PLIST_BUDDY" -c "Add :FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED bool true" "$STAGING/Info.plist"
# Info.plist を書き換えたので、署名付きビルドなら ad-hoc で署名し直す
if [ -d "$STAGING/_CodeSignature" ]; then
  /usr/bin/codesign --force --sign - --timestamp=none --preserve-metadata=entitlements \
    "$STAGING" >/dev/null
fi

# 以降の操作先は正規化済みの実パスに統一する (未正規化の OUT に mkdir すると
# 元の .app の中に空ディレクトリができることがあるため)
mkdir -p -- "$(dirname -- "$OUT_REAL")"
rm -rf -- "${OUT_REAL:?}"
mv -- "$STAGING" "$OUT_REAL"

echo "GA4 収集を無効化した .app を作成しました: $OUT_REAL"
echo "  FIREBASE_ANALYTICS_COLLECTION_ENABLED=$("$PLIST_BUDDY" -c 'Print :FIREBASE_ANALYTICS_COLLECTION_ENABLED' "$OUT_REAL/Info.plist")"
echo "  FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED=$("$PLIST_BUDDY" -c 'Print :FIREBASE_ANALYTICS_COLLECTION_DEACTIVATED' "$OUT_REAL/Info.plist")"
