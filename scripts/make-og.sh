#!/bin/sh
# Пересобирает картинки превью public/og.png, og-kk.png и og-en.png
# из scripts/og.html через Google Chrome (macOS).
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

for LANG_CODE in ru kk en; do
  if [ "$LANG_CODE" = "ru" ]; then OUT="public/og.png"; else OUT="public/og-$LANG_CODE.png"; fi
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=1 --window-size=1200,630 \
    --virtual-time-budget=8000 \
    --screenshot="$PWD/$OUT" "file://$PWD/scripts/og.html?lang=$LANG_CODE" >/dev/null 2>&1
  echo "Готово: $OUT"
done
