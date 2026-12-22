#!/bin/sh
set -eu

module="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)/module.mk"

check() {
  expected=$1
  shift
  actual=$(
    printf 'include $(MODULE)\nprobe:\n\t@printf "%%s:%%s" "$${CI+set}" "$${CI-}"\n' |
      env -u CI "$@" make --no-print-directory -s -f - "MODULE=$module" probe
  )
  if [ "$actual" != "$expected" ]; then
    printf 'Expected %s, got %s\n' "$expected" "$actual" >&2
    exit 1
  fi
}

check ':' env
check 'set:' env CI=
check 'set:true' env CI=true
