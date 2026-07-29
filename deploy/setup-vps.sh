#!/usr/bin/env bash
# Run this ONCE on the VPS as root (or a user with sudo) to lay out 3 channel instances.
set -e
REPO="https://github.com/buddybuses-dev/https-github.com-darkzOGx-youtube-automation-agent.git"
BASE=/opt/yt-automation

sudo mkdir -p "$BASE"
sudo chown "$USER":"$USER" "$BASE"

for CH in ai_benefits mymixvault wealthvault; do
  if [ ! -d "$BASE/$CH" ]; then
    git clone "$REPO" "$BASE/$CH"
  fi
  cp "$BASE/$CH/deploy/.env.$CH.example" "$BASE/$CH/.env"
  ( cd "$BASE/$CH" && npm install )
  echo "== $CH ready. Edit $BASE/$CH/.env and run 'npm run walkthrough' inside $BASE/$CH to add keys + YouTube OAuth =="
done

echo "When all 3 are configured: pm2 start $BASE/ai_benefits/deploy/ecosystem.config.js"
