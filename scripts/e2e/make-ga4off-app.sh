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
set -euo pipefail

SRC=${1:?元の .app を指定してください}
OUT=${2:?出力先 .app を指定してください}

if [ ! -d "$SRC" ] || [ ! -f "$SRC/Info.plist" ]; then
  echo "元の .app が見つかりません: $SRC" >&2
  exit 1
fi
case "$OUT" in
  *.app) ;;
  *)
    echo "出力先は .app で終わるパスにしてください: $OUT" >&2
    exit 1
    ;;
esac
if [ "$SRC" = "$OUT" ]; then
  echo "出力先は元の .app と別のパスにしてください" >&2
  exit 1
fi

rm -rf "${OUT:?}"
cp -Rc "$SRC" "$OUT"
/usr/libexec/PlistBuddy -c "Add :FIREBASE_ANALYTICS_COLLECTION_ENABLED bool false" "$OUT/Info.plist"

STATE=$(/usr/libexec/PlistBuddy -c "Print :FIREBASE_ANALYTICS_COLLECTION_ENABLED" "$OUT/Info.plist")
echo "GA4 収集を無効化した .app を作成しました: $OUT (FIREBASE_ANALYTICS_COLLECTION_ENABLED=$STATE)"
