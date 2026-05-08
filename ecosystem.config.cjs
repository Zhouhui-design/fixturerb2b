module.exports = {
  apps: [
    {
      name: 'github-webhook-receiver',
      script: './scripts/github-webhook-receiver.cjs',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        WEBHOOK_PORT: 3000,
        GITHUB_WEBHOOK_SECRET: 'fixr2026-collab-secret-2026',
        DINGTALK_WEBHOOK: '', // 可选：填入钉钉 webhook
        CREATE_ISSUE: 'false',
        REDIS_URL: '' // 可选：Redis URL
      },
      error_file: './logs/webhook-receiver-error.log',
      out_file: './logs/webhook-receiver-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
      min_uptime: '10s',
      max_restarts: 10
    }
  ]
};
