// pm2 ecosystem config — one youtube-automation-agent instance per channel.
// Each channel gets its own directory (own node_modules, config/credentials.json,
// database, uploads) because the app only supports one YouTube account per instance.
//
// Usage on the VPS, after running deploy/setup-vps.sh:
//   pm2 start deploy/ecosystem.config.js
//   pm2 save
//   pm2 startup

module.exports = {
  apps: [
    {
      name: 'yta-ai_benefits',
      script: 'index.js',
      cwd: '/opt/yt-automation/ai_benefits',
      env_file: '/opt/yt-automation/ai_benefits/.env',
      env: { PORT: 3456 },
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000
    },
    {
      name: 'yta-mymixvault',
      script: 'index.js',
      cwd: '/opt/yt-automation/mymixvault',
      env_file: '/opt/yt-automation/mymixvault/.env',
      env: { PORT: 3457 },
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000
    },
    {
      name: 'yta-wealthvault',
      script: 'index.js',
      cwd: '/opt/yt-automation/wealthvault',
      env_file: '/opt/yt-automation/wealthvault/.env',
      env: { PORT: 3458 },
      autorestart: true,
      max_restarts: 10,
      restart_delay: 5000
    }
  ]
};
