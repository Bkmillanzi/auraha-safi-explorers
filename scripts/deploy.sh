#!/usr/bin/env bash
#
# Build and publish aurahasafi.com from this machine.
#
# This is the live path while GitHub Actions is unavailable. It also pulls
# first, so anything the client saved at /admin is included — their edits
# commit to GitHub but nothing publishes them until this runs.
#
#   npm run deploy
#
set -euo pipefail
cd "$(dirname "$0")/.."

TARGET=${DEPLOY_TARGET:-root@varlecon.com}
REMOTE_PATH=/var/www/aurahasafi.com/
SITE=https://aurahasafi.com

echo "==> Collecting edits made at /admin"
if [ -n "$(git status --porcelain)" ]; then
  echo "    working tree has local changes — skipping the pull"
else
  git pull --ff-only
fi

echo "==> Building for the custom domain"
# Deliberately unset: a build carrying the basePath is broken on this domain.
unset NEXT_PUBLIC_BASE_PATH || true
npm run build

echo "==> Checking the build before it replaces a live site"
test -s out/index.html || { echo "    FAILED: out/index.html is missing or empty"; exit 1; }
files=$(find out -type f | wc -l | tr -d ' ')
echo "    $files files"
[ "$files" -ge 40 ] || { echo "    FAILED: only $files files — refusing to rsync --delete"; exit 1; }
# grep -c exits 1 on zero matches, so capture it rather than chaining with &&
leaks=$(grep -c '"/auraha-safi-explorers/' out/index.html || true)
[ "$leaks" = "0" ] || { echo "    FAILED: basePath leaked into the build"; exit 1; }

echo "==> Uploading to $TARGET"
rsync -az --delete out/ "$TARGET:$REMOTE_PATH"

echo "==> Confirming it is actually live"
local_bytes=$(wc -c < out/index.html | tr -d ' ')
live_bytes=$(curl -s --max-time 25 "$SITE/?v=$(date +%s)" | wc -c | tr -d ' ')
echo "    build $local_bytes bytes / live $live_bytes bytes"
[ "$local_bytes" = "$live_bytes" ] || {
  echo "    FAILED: the live page does not match what was just uploaded"
  exit 1
}

echo "==> Published."
