#!/bin/sh
# Собирает сайт и выкладывает его на GitHub Pages (ветка gh-pages).
# Запуск: npm run deploy
set -e
cd "$(dirname "$0")/.."

REMOTE=$(git remote get-url origin)
# https://github.com/ЛОГИН/РЕПОЗИТОРИЙ.git → ЛОГИН и РЕПОЗИТОРИЙ
SLUG=$(printf '%s' "$REMOTE" | sed -E 's#^(https://github\.com/|git@github\.com:)##; s#\.git$##')
OWNER=${SLUG%%/*}
REPO=${SLUG##*/}

export SITE_URL="${SITE_URL:-https://$OWNER.github.io}"
export BASE_PATH="${BASE_PATH:-/$REPO}"

echo "Сборка для $SITE_URL$BASE_PATH/"
npm run build

NAME=$(git config user.name)
EMAIL=$(git config user.email)

# Отдельный временный git-каталог: в dist ничего лишнего не появляется.
export GIT_DIR="$(mktemp -d)"
export GIT_WORK_TREE="$PWD/dist"
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -q -f "$REMOTE" gh-pages

echo "Готово: $SITE_URL$BASE_PATH/ (обновится в течение минуты-двух)"
