#!/usr/bin/env bash
# Проверка выложенного сайта. Только читает страницы, ничего не меняет.
set -uo pipefail
site=${1:-https://prologueinvites.com}
host=${site#*://}
failed=0

check() { # название, ожидаемое, полученное
  if [[ $3 == $2 ]]; then echo "  ок     $1"; else echo "  ОШИБКА $1: ждали «$2», пришло «$(printf '%s' "$3" | tr '\n' ' ' | cut -c1-80)»"; failed=1; fi
}
status() { curl -sS -o /dev/null -m 20 -w '%{http_code}' "$1"; }
header() { curl -sSI -m 20 "$1" | tr -d '\r' | awk -v name="$2" -F': ' 'tolower($1) == name { print $2 }' | tail -1; }

for path in / /ru/ /wedding-website/ /ru/work/lake-sevan/ /work/tsaghkadzor-winter/ /work/garden-collection/ /work/garden-mist/ /work/garden-night/ /hy/ /prices/ /ready-to-wear/ /prologue-studio/ /privacy/ /ru/consent/ /hy/terms/ /sitemap.xml /robots.txt; do
  check "открывается $path" 200 "$(status "$site$path")"
done
check "это наш сайт, а не заглушка" '*PROLOGUE*' "$(curl -sS -m 20 "$site/")"
check "своя страница «не найдено»" 404 "$(status "$site/net-takoi-stranitsy/")"
check "на ней наш текст" '*PROLOGUE*' "$(curl -sS -m 20 "$site/net-takoi-stranitsy/")"
check "http ведёт на https" "https://$host/*" "$(header "http://$host/" location)"
check "www ведёт на адрес без www" "https://$host/*" "$(header "https://www.$host/" location)"
check "видео отдаётся как видео" 'video/mp4*' "$(header "$site/video/sevan.mp4" content-type)"

letters=$(sed -n "s|.*lettersUrl: string . null = '\(.*\)/letter'.*|\1|p" "$(dirname "$0")/../src/site.ts")
check "сервис писем отвечает" '*ok*' "$(curl -sS -m 20 "$letters/health")"

exit $failed
