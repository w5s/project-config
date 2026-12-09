#!/usr/bin/env bash
set -eu -o pipefail

script="$(cd "$(dirname "$0")" && pwd)/version-bump"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

export HOME="$tmp/home"
export GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=test GIT_AUTHOR_EMAIL=test@example.com
export GIT_COMMITTER_NAME=test GIT_COMMITTER_EMAIL=test@example.com
export NODEJS_PACKAGE_MANAGER=pnpm CI=true
mkdir -p "$HOME" "$tmp/bin"
export PATH="$tmp/bin:$PATH"

cat > "$tmp/bin/pnpm" <<'EOF'
#!/usr/bin/env bash
set -eu
case "$1" in
  exec)
    printf 'versioned\n' > version
    git add version
    git commit -qm version
    git tag package@1.0.1
    ;;
  install) ;;
  run) printf 'built\n' > artifact ;;
  *) exit 1 ;;
esac
EOF
chmod +x "$tmp/bin/pnpm"

new_repo() {
  local name="$1"
  mkdir "$tmp/$name"
  git init -q --bare "$tmp/$name/origin.git"
  git init -q -b main "$tmp/$name/repo"
  cd "$tmp/$name/repo"
  git remote add origin "$tmp/$name/origin.git"
  printf 'original\n' > version
  printf 'original\n' > artifact
  git add version artifact
  git commit -qm initial
}

new_repo dirty
printf 'uncommitted\n' > artifact
if bash "$script" > "$tmp/dirty.log" 2>&1; then
  echo 'Expected a dirty checkout to fail' >&2
  exit 1
fi
grep -q 'Working tree is not clean' "$tmp/dirty.log"
test "$(cat artifact)" = uncommitted
test "$(cat version)" = original

new_repo commit-hook
cat > .git/hooks/pre-commit <<'EOF'
#!/usr/bin/env bash
if git diff --cached --name-only | grep -qx artifact; then
  echo 'artifact commit rejected' >&2
  exit 1
fi
EOF
chmod +x .git/hooks/pre-commit
if bash "$script" > "$tmp/commit-hook.log" 2>&1; then
  echo 'Expected the artifact commit hook to reject the release' >&2
  exit 1
fi
grep -q 'artifact commit rejected' "$tmp/commit-hook.log"
test "$(git log -1 --format=%s)" = version

new_repo push-hook
cat > .git/hooks/pre-push <<'EOF'
#!/usr/bin/env bash
echo 'push rejected' >&2
exit 1
EOF
chmod +x .git/hooks/pre-push
if bash "$script" > "$tmp/push-hook.log" 2>&1; then
  echo 'Expected the push hook to reject the release' >&2
  exit 1
fi
grep -q 'push rejected' "$tmp/push-hook.log"
test -z "$(git --git-dir="$tmp/push-hook/origin.git" show-ref)"

new_repo success
bash "$script" > "$tmp/success.log" 2>&1
test "$(git --git-dir="$tmp/success/origin.git" rev-parse refs/heads/main)" = "$(git rev-parse HEAD)"
test "$(git --git-dir="$tmp/success/origin.git" rev-parse 'refs/tags/package@1.0.1^{}')" = "$(git rev-parse HEAD)"
echo 'Release workflow tests passed'
