#!/usr/bin/env bash
set -euo pipefail

LEFTHOOK_GITMESSAGE_FILENAME=".gitmessage"

if is_falsy "${LEFTHOOK_GITMESSAGE_ENABLED:-true}"; then
  log info "gitmessage disabled via LEFTHOOK_GITMESSAGE_ENABLED"
  exit 0
fi

# cSpell:words toplevel
repo_root="$(git rev-parse --show-toplevel)"
if [[ ! -f "$repo_root/$LEFTHOOK_GITMESSAGE_FILENAME" ]]; then
  log info "(skip) no .gitmessage found"
  exit 0
fi

git -C "$repo_root" config --local commit.template "$LEFTHOOK_GITMESSAGE_FILENAME"
log info "commit template configured from .gitmessage"
