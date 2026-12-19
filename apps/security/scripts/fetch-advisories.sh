#!/usr/bin/env bash
# 拉取公开的 advisory 投影仓库到 .advisories/（content collection 的数据源）。
# 仓库是公开的，克隆无需凭据；已存在时快进更新，失败即构建失败（fail-fast）。
set -euo pipefail
cd "$(dirname "$0")/.."

DEST=".advisories"
REPO="https://github.com/AsterCommunity/security-advisories"

if [ -d "$DEST/.git" ]; then
	git -C "$DEST" fetch origin main
	git -C "$DEST" reset --hard origin/main
else
	git clone --depth 1 --branch main "$REPO" "$DEST"
fi
