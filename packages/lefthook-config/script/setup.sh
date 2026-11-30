#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=env.sh
source "$root_dir/env.sh"
# shellcheck disable=SC1091
source "$root_dir/setup/git_setup_commit-template.sh"
