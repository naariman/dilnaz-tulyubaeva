#!/bin/sh
# Пересобирает public/og.png из scripts/og.html через Google Chrome (macOS).
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html"
echo "Готово: public/og.png"
