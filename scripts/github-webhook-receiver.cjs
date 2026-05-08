#!/usr/bin/env node

/**
 * GitHub Webhook Receiver - Real-time Collaboration Notifier
 * 
 * 功能：
 * 1. 接收 GitHub webhook 事件（push, pull_request等）
 * 2. 检测协作文档的更新
 * 3. 立即发送通知到多个渠道
 * 4. 触发后续 Agent 工作流
 * 
 * 使用方式：
 * node scripts/github-webhook-receiver.js
 * 
 * 端口：3000（可配置）
 */

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// 配置
const PORT = process.env.WEBHOOK_PORT || 3000;
const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET || 'your-secret-key';
const LOG_FILE = path.join(__dirname, '../logs/webhook-receiver.log');

// 确保日志目录存在
const logsDir = path.dirname(LOG_FILE);
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// 日志函数
function log(message, level = 'INFO') {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level}] ${message}\n`;
  console.log(logMessage.trim());
  fs.appendFileSync(LOG_FILE, logMessage);
}

// 验证 GitHub webhook 签名
function verifySignature(payload, signature) {
  if (!signature) return false;
  
  const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
  const digest = 'sha256=' + hmac.update(payload).digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}

// 解析 webhook payload
function parsePayload(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        resolve(payload);
      } catch (error) {
        reject(error);
      }
    });
  });
}

// 检测是否是协作文档更新
function isCollaborationUpdate(payload) {
  if (!payload.commits || payload.commits.length === 0) {
    return false;
  }
  
  const collabFiles = [
    'TASK_HANDOFF_TO_OPENCLAW.md',
    'GEO_SEO_TASKS.md',
    'LINGMA_TO_OPENCLAW',
    'COLLABORATION_NOTIFICATION'
  ];
  
  for (const commit of payload.commits) {
    if (commit.added && commit.added.some(f => collabFiles.some(cf => f.includes(cf)))) {
      return { type: 'added', commit, files: commit.added };
    }
    if (commit.modified && commit.modified.some(f => collabFiles.some(cf => f.includes(cf)))) {
      return { type: 'modified', commit, files: commit.modified };
    }
    if (commit.removed && commit.removed.some(f => collabFiles.some(cf => f.includes(cf)))) {
      return { type: 'removed', commit, files: commit.removed };
    }
  }
  
  return false;
}

// 生成通知消息
function generateNotification(updateInfo, payload) {
  const { type, commit, files } = updateInfo;
  const repo = payload.repository.full_name;
  const author = commit.author.name || commit.committer.name;
  const message = commit.message.split('\n')[0]; // 只取第一行
  
  return {
    title: `🔄 协作文档${type === 'added' ? '新增' : type === 'modified' ? '更新' : '删除'}`,
    content: `
**仓库**: ${repo}
**提交者**: ${author}
**类型**: ${type}
**文件**: ${files.join(', ')}

**Commit 信息**:
\`\`\`
${message}
\`\`\`

**查看变更**: ${payload.compare}
    `.trim(),
    metadata: {
      repo,
      author,
      type,
      files,
      commit_sha: commit.id,
      timestamp: new Date().toISOString()
    }
  };
}

// 发送通知到多个渠道
async function sendNotifications(notification) {
  log(`发送通知: ${notification.title}`);
  
  const promises = [];
  
  // 1. 写入通知队列文件（供其他 Agent 读取）
  promises.push(writeToQueue(notification));
  
  // 2. 发送邮件通知（如果配置了）
  if (process.env.SMTP_HOST) {
    promises.push(sendEmail(notification));
  }
  
  // 3. 发送钉钉通知（如果配置了）
  if (process.env.DINGTALK_WEBHOOK) {
    promises.push(sendDingTalk(notification));
  }
  
  // 4. 创建 GitHub Issue（如果启用）
  if (process.env.CREATE_ISSUE === 'true') {
    promises.push(createGitHubIssue(notification));
  }
  
  // 5. 写入 Redis 或消息队列（如果有）
  if (process.env.REDIS_URL) {
    promises.push(pushToRedis(notification));
  }
  
  await Promise.allSettled(promises);
  log('所有通知已发送');
}

// 写入通知队列文件
function writeToQueue(notification) {
  const queueFile = path.join(__dirname, '../logs/notification-queue.jsonl');
  const entry = JSON.stringify({
    ...notification.metadata,
    title: notification.title,
    content: notification.content,
    processed: false,
    created_at: new Date().toISOString()
  });
  
  fs.appendFileSync(queueFile, entry + '\n');
  log(`通知已写入队列: ${queueFile}`);
}

// 发送邮件通知
async function sendEmail(notification) {
  // 这里可以使用 nodemailer
  log('邮件通知功能待实现');
}

// 发送钉钉通知
async function sendDingTalk(notification) {
  const webhook = process.env.DINGTALK_WEBHOOK;
  
  const message = {
    msgtype: 'markdown',
    markdown: {
      title: notification.title,
      text: `## ${notification.title}\n\n${notification.content}`
    }
  };
  
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
    
    if (response.ok) {
      log('钉钉通知发送成功');
    } else {
      log(`钉钉通知发送失败: ${response.status}`, 'ERROR');
    }
  } catch (error) {
    log(`钉钉通知发送错误: ${error.message}`, 'ERROR');
  }
}

// 创建 GitHub Issue
async function createGitHubIssue(notification) {
  // 使用 GitHub API 创建 Issue
  log('GitHub Issue 创建功能待实现');
}

// 推送到 Redis
async function pushToRedis(notification) {
  // 使用 Redis pub/sub
  log('Redis 推送功能待实现');
}

// HTTP 服务器
const server = http.createServer(async (req, res) => {
  // 只接受 POST 请求
  if (req.method !== 'POST') {
    res.writeHead(405);
    res.end('Method Not Allowed');
    return;
  }
  
  // 检查路径
  if (req.url !== '/webhook' && req.url !== '/github-webhook') {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  
  try {
    // 获取签名
    const signature = req.headers['x-hub-signature-256'] || req.headers['x-hub-signature'];
    
    // 解析 payload
    const payload = await parsePayload(req);
    
    // 验证签名（生产环境必须）
    if (WEBHOOK_SECRET !== 'your-secret-key') {
      const rawBody = JSON.stringify(payload);
      if (!verifySignature(rawBody, signature)) {
        log('签名验证失败', 'WARN');
        res.writeHead(401);
        res.end('Invalid signature');
        return;
      }
    }
    
    // 处理 ping 事件
    if (payload.zen) {
      log('收到 GitHub ping');
      res.writeHead(200);
      res.end('pong');
      return;
    }
    
    // 只处理 push 事件
    if (payload.ref !== 'refs/heads/main') {
      log(`忽略非 main 分支的推送: ${payload.ref}`);
      res.writeHead(200);
      res.end('Ignored');
      return;
    }
    
    // 检测协作文档更新
    const updateInfo = isCollaborationUpdate(payload);
    
    if (updateInfo) {
      log('✅ 检测到协作文档更新！');
      
      // 生成通知
      const notification = generateNotification(updateInfo, payload);
      
      // 发送通知
      await sendNotifications(notification);
      
      res.writeHead(200);
      res.end('Notification sent');
    } else {
      log('非协作文档更新，跳过');
      res.writeHead(200);
      res.end('No collaboration update');
    }
    
  } catch (error) {
    log(`处理 webhook 错误: ${error.message}`, 'ERROR');
    res.writeHead(500);
    res.end('Internal Server Error');
  }
});

// 启动服务器
server.listen(PORT, () => {
  log(`GitHub Webhook Receiver 已启动`);
  log(`监听端口: ${PORT}`);
  log(`Webhook URL: http://localhost:${PORT}/webhook`);
  log(`日志文件: ${LOG_FILE}`);
  log('');
  log('配置 GitHub Webhook:');
  log('1. 访问 https://github.com/your-repo/settings/hooks');
  log('2. 添加 webhook:');
  log(`   Payload URL: http://your-server-ip:${PORT}/webhook`);
  log('   Content type: application/json');
  log(`   Secret: ${WEBHOOK_SECRET}`);
  log('   Events: Just the push event');
});

// 优雅关闭
process.on('SIGTERM', () => {
  log('收到 SIGTERM 信号，正在关闭...');
  server.close(() => {
    log('服务器已关闭');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  log('收到 SIGINT 信号，正在关闭...');
  server.close(() => {
    log('服务器已关闭');
    process.exit(0);
  });
});
