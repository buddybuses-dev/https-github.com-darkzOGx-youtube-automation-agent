# Deploying 3 channels on the VPS

1. SSH into the VPS.
2. Run `deploy/setup-vps.sh` (clones this repo 3x into /opt/yt-automation/<channel>, copies each .env template, npm installs).
3. For each of the 3 directories, run `npm run walkthrough` — it walks you through: picking an AI provider (Gemini has a free tier), pasting the key (live-tested), and Google/YouTube OAuth login for that channel's account (mizginhassan806@gmail.com / mizginhassan19@gmail.com / buddybuses@gmail.com respectively).
4. Once all 3 have real credentials, start everything with pm2:
   ```
   pm2 start /opt/yt-automation/ai_benefits/deploy/ecosystem.config.js
   pm2 save
   pm2 startup
   ```
5. Dashboards: http://VPS_IP:3456 (Ai Benefits), :3457 (MyMixVault), :3458 (WealthVault).
6. Videos publish to YouTube as PRIVATE by default (DEFAULT_PRIVACY_STATUS=private) — go make them public yourself when ready.
