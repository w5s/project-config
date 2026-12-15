# shellcheck shell=bash
prune_empty_parents() {
  local root parent entries
  worktrees_root_path
  root=$(abs_path "$WORKTREES_ABS")
  [ -n "$root" ] || return 0
  parent=$(dirname "$1")
  while [ ! -d "$parent" ] && [ "$parent" != / ]; do
    parent=$(dirname "$parent")
  done
  parent=$(abs_path "$parent")
  case $parent in
    "$root"/*) ;;
    *) return 0 ;;
  esac
  while [ "$parent" != "$root" ]; do
    if ! entries=$(find "$parent" -mindepth 1 -maxdepth 1 -print -quit); then
      warn "could not inspect directory: $parent"
      return 1
    fi
    [ -z "$entries" ] || break
    if ! rmdir "$parent"; then
      warn "could not remove empty directory: $parent"
      return 1
    fi
    parent=$(dirname "$parent")
  done
}
