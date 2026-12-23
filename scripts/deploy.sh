#!/usr/bin/env bash
# Выкладка сайта на хостинг по SSH. Запускает владелица в своём терминале:
# пароль спрашивает сам ssh, в проект и агенту он не попадает.
#
#   pnpm release:ssh u1234567@31.31.197.32 www/prologueinvites.com --check
#   pnpm release:ssh u1234567@31.31.197.32 www/prologueinvites.com
#
# Ничего на хостинге не удаляет. Файлы, которые выложил не этот проект, не
# перезаписывает: останавливается и показывает их. С ключом --keep-existing
# такие файлы переименовываются в *.before-prologue и остаются рядом.
set -euo pipefail

usage() {
  echo "Как запускать: pnpm release:ssh <логин@сервер> <папка сайта> [--check] [--keep-existing]" >&2
  exit 2
}

[ $# -ge 2 ] || usage
server=$1
folder=${2#\~/}
shift 2
check_only=0
keep_existing=0
for option in "$@"; do
  case $option in
    --check) check_only=1 ;;
    --keep-existing) keep_existing=1 ;;
    *) usage ;;
  esac
done

case $server in -*) usage ;; esac
if ! printf '%s' "$folder" | grep -Eq '^[A-Za-z0-9_./-]+$' || [ "$folder" = / ] || [ "$folder" = . ]; then
  echo "Нужна папка именно этого сайта, например www/prologueinvites.com (латиница, без пробелов)." >&2
  exit 2
fi

cd "$(dirname "$0")/.."
# Без адреса сервиса письма с формы не доходят: такой сайт не выкладываем (letters/README.md).
if [ "$check_only" = 0 ] && ! grep -Eq "lettersUrl: string \| null = 'https://" src/site.ts; then
  echo "В src/site.ts не указан lettersUrl: письма с сайта некуда отправлять. Выкладка остановлена." >&2
  exit 1
fi
pnpm build

work=$(mktemp -d)
# Одно подключение на весь запуск: пароль спросят один раз.
ssh_options=(-o ControlMaster=auto -o "ControlPath=$work/ssh" -o ControlPersist=120)
trap 'ssh "${ssh_options[@]}" -O exit "$server" >/dev/null 2>&1 || true; rm -rf "$work"' EXIT
remote() { ssh "${ssh_options[@]}" "$server" "$1"; }

(cd dist && find . -type f ! -name .DS_Store | sed 's|^\./||' | LC_ALL=C sort) >"$work/files"

echo
echo "Подключаюсь к $server (пароль спросит ssh)."
remote "echo ok" </dev/null >/dev/null || {
  echo "Не удалось войти по SSH: пароль не принят, SSH не включён на тарифе или сервер закрыл соединение." >&2
  echo "Не повторяй много раз подряд: после нескольких ошибок Reg.ru блокирует SSH." >&2
  exit 1
}

echo "Что сейчас в папке $folder:"
remote "cd '$folder' && ls -A" </dev/null || {
  echo "Войти получилось, но папка не открылась. Путь указан в панели хостинга, столбец «Корень документа»." >&2
  exit 1
}

# Чужие файлы: есть на сервере под нашими именами, но этим проектом не выкладывались.
foreign=$(remote "cd '$folder' && while IFS= read -r f; do
  if [ -e \"\$f\" ] && ! grep -qxF -- \"\$f\" .prologue-manifest 2>/dev/null; then printf '%s\n' \"\$f\"; fi
done" <"$work/files")

if [ -n "$foreign" ]; then
  echo
  echo "Эти файлы на хостинге создал не этот проект:"
  printf '%s\n' "$foreign" | sed 's/^/  /'
  if printf '%s\n' "$foreign" | grep -qx '.htaccess'; then
    echo
    echo "Что написано в нынешнем .htaccess (покажи это перед заменой):"
    remote "cd '$folder' && cat .htaccess" </dev/null
  fi
fi

echo
echo "К выкладке: $(wc -l <"$work/files" | tr -d ' ') файлов."

if [ "$check_only" = 1 ]; then
  echo "Это была проверка: на хостинге ничего не изменено."
  exit 0
fi

if [ -n "$foreign" ]; then
  if [ "$keep_existing" = 0 ]; then
    echo
    echo "Ничего не изменено. Чтобы сохранить эти файлы под именами *.before-prologue и выложить сайт,"
    echo "запусти ту же команду с ключом --keep-existing."
    exit 1
  fi
  printf '%s\n' "$foreign" | remote "cd '$folder' && while IFS= read -r f; do
    if [ -e \"\$f.before-prologue\" ]; then echo \"Уже есть \$f.before-prologue, ничего не трогаю\" >&2; exit 1; fi
    mv -- \"\$f\" \"\$f.before-prologue\"
  done"
fi

# Список пишется до загрузки: если связь оборвётся, повторный запуск узнает свои файлы.
remote "cd '$folder' && { cat; cat .prologue-manifest 2>/dev/null || true; } | LC_ALL=C sort -u >.prologue-manifest.new && mv .prologue-manifest.new .prologue-manifest" <"$work/files"

COPYFILE_DISABLE=1 tar --no-xattrs -czf - -C dist -T "$work/files" | remote "cd '$folder' && tar -xzf -"

echo
echo "Готово. Проверь: pnpm check:live"
