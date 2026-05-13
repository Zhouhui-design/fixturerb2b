require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const cron = require('node-cron');
const axios = require('axios');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');

// 导入安全模块
const {
    XSSProtection,
    RateLimiter,
    DataMasking,
    CSPConfig,
    SessionManager,
    AuditLogger,
    IPWhitelist,
    InputValidator
} = require('./security');

const User = require('./models/User');
const Message = require('./models/Message');
const Remark = require('./models/Remark');
const Suggestion = require('./models/Suggestion');
const Tenant = require('./models/Tenant');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const suggestionRoutes = require('./routes/suggestion');
const uploadRoutes = require('./routes/upload');
const statsRoutes = require('./routes/stats');
// const voiceRoutes = require('./routes/voice'); // OpenAI Whisper - 已弃用，使用阿里云 ASR
const voiceAliyunRoutes = require('./routes/voice-aliyun');
const translateRoutes = require('./routes/translate');
const emailService = require('./services/emailService');

const { cleanupInactiveUsers } = require('./utils/cleanup');

const app = express();
const server = http.createServer(app);

// ==================== Trust Proxy 配置 ====================
// Nginx反向代理必须配置trust proxy，否则无法正确识别用户IP
app.set('trust proxy', 1); // trust first proxy

// ==================== 安全模块初始化 ====================

// 1. XSS 防护
const xssProtection = new XSSProtection();
console.log('✅ XSS 防护已启用');

// 2. 速率限制
const rateLimiter = new RateLimiter();
console.log('✅ 速率限制已启用');

// 3. 数据脱敏
const dataMasking = new DataMasking();
console.log('✅ 数据脱敏已启用');

// 4. 内容安全策略
const cspConfig = new CSPConfig();
console.log('✅ CSP 策略已配置');

// 5. 会话管理
const sessionManager = new SessionManager();
sessionManager.startCleanup(); // 启动定期清理
console.log('✅ 会话管理已启用');

// 6. 审计日志
const auditLogger = new AuditLogger();
console.log('✅ 审计日志已启用');

// 7. IP 白名单（可选，从环境变量读取）
const allowedIPs = process.env.ALLOWED_IPS ? process.env.ALLOWED_IPS.split(',') : [];
const ipWhitelist = new IPWhitelist(allowedIPs);
if (allowedIPs.length > 0) {
    console.log(`✅ IP 白名单已启用 (${allowedIPs.length} 个IP)`);
} else {
    console.log('⚠️  IP 白名单未启用');
}

// 8. 输入验证器
const inputValidator = new InputValidator();
console.log('✅ 输入验证器已启用');

// ==================== 安全中间件应用 ====================

// Helmet - 设置安全 HTTP 头
app.use(cspConfig.getHelmetConfig());

// MongoDB 注入防护
app.use(mongoSanitize());

// XSS 清理
app.use(xss());

// 防止 HTTP 参数污染
app.use(hpp());

// CORS 配置（更严格）
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' })); // 限制 JSON 大小
app.use(express.static(path.join(__dirname, '../client')));

// Socket.IO 配置（带安全选项）
const io = socketIo(server, {
    cors: {
        origin: process.env.CORS_ORIGIN || '*',
        methods: ['GET', 'POST'],
        credentials: true
    },
    maxHttpBufferSize: 1e6, // 1MB 消息大小限制
    pingTimeout: 60000,
    pingInterval: 25000
});

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chat_system', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', rateLimiter.getMiddleware('auth'), authRoutes);
app.use('/api/user', rateLimiter.getMiddleware('api'), userRoutes);
app.use('/api/suggestions', rateLimiter.getMiddleware('api'), suggestionRoutes);
app.use('/api/upload', rateLimiter.getMiddleware('upload'), uploadRoutes);
app.use('/api/stats', rateLimiter.getMiddleware('api'), statsRoutes);
// app.use('/api/voice', voiceRoutes); // OpenAI Whisper - 已弃用
app.use('/api/voice', rateLimiter.getMiddleware('api'), voiceAliyunRoutes); // 阿里云 ASR
app.use('/api/translate', rateLimiter.getMiddleware('api'), translateRoutes); // 翻译API
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    port: PORT
  });
});

cron.schedule('0 2 * * *', async () => {
  console.log('Running cleanup for inactive users...');
  await cleanupInactiveUsers();
});

io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  const tenantId = socket.handshake.auth.tenantId || 'fixturerb2b';
  const clientIP = socket.handshake.address;
  
  if (!token) {
    auditLogger.log('SOCKET_AUTH_FAILED', 'unknown', { ip: clientIP }, 'WARNING');
    return next(new Error('Authentication required'));
  }
  
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      auditLogger.log('SOCKET_USER_NOT_FOUND', decoded.userId, { ip: clientIP }, 'WARNING');
      return next(new Error('User not found'));
    }
    
    // IP 白名单检查
    if (!ipWhitelist.isAllowed(clientIP)) {
      auditLogger.logSuspiciousActivity(user._id, 'IP_NOT_WHITELISTED', { ip: clientIP });
      return next(new Error('Access denied'));
    }
    
    // 将来源标识绑定到 socket
    socket.tenantId = tenantId;
    socket.userId = user._id;
    socket.user = user;
    socket.clientIP = clientIP;
    
    // 创建会话
    sessionManager.createSession(user._id, socket.id, {
        tenantId,
        ip: clientIP,
        userAgent: socket.handshake.headers['user-agent']
    });
    
    // 记录登录审计日志
    auditLogger.logLogin(user._id, true, clientIP);
    
    next();
  } catch (err) {
    auditLogger.log('SOCKET_AUTH_ERROR', 'unknown', { error: err.message, ip: clientIP }, 'ERROR');
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.userId} from tenant: ${socket.tenantId}`);
  
  User.findByIdAndUpdate(socket.userId, { lastActiveAt: new Date() }).exec();
  
  socket.join(`user_${socket.userId}`);
  socket.join(`tenant_${socket.tenantId}`); // 加入租户频道
  
  socket.on('send_message', async (data) => {
    try {
      const { to, content, originalLang, translatedLang, isFile, fileUrl, fileName, fileType, isAudio } = data;
      
      // 如果to是'admin'，需要解析为实际的管理员用户ID
      let targetUserId = to;
      if (to === 'admin') {
        const adminUser = await User.findOne({ username: 'Admin', tenantId: socket.tenantId, isAdmin: true });
        if (!adminUser) {
          console.error('[send_message] Admin user not found for tenant:', socket.tenantId);
          socket.emit('message_error', { error: 'Admin not found' });
          return;
        }
        targetUserId = adminUser._id.toString();
        console.log(`[send_message] Resolved 'admin' to ${targetUserId}`);
      }
      
      const message = new Message({
        from: socket.userId,
        to: targetUserId,
        content: content,
        originalLang: originalLang || 'auto',
        translatedLang: translatedLang || 'en',
        tenantId: socket.tenantId // 记录消息来源
      });
      await message.save();
      
      io.to(`user_${targetUserId}`).emit('receive_message', {
        id: message._id,
        from: socket.userId,
        fromUsername: socket.user.username,
        content: content,
        timestamp: message.timestamp,
        originalLang: message.originalLang,
        tenantId: socket.tenantId,
        // 传递文件相关字段
        isFile: isFile || false,
        isAudio: isAudio || false,
        fileUrl: fileUrl || null,
        fileName: fileName || null,
        fileType: fileType || null
      });
      
      socket.emit('message_sent', { id: message._id, timestamp: message.timestamp });
      
      // 如果接收者是管理员，发送邮件通知
      const User = require('./models/User');
      const recipient = await User.findById(to);
      if (recipient && recipient.isAdmin) {
        const sender = await User.findById(socket.userId);
        if (sender) {
          // 异步发送邮件，不阻塞消息发送
          emailService.sendNewMessageNotification(
            sender.username,
            content,
            socket.tenantId
          ).catch(err => {
            console.error('Email notification failed:', err);
          });
        }
      }
    } catch (err) {
      console.error('Send message error:', err);
      socket.emit('message_error', { error: 'Failed to send message' });
    }
  });
  
  socket.on('get_history', async (data) => {
    try {
      const { withUser, limit = 50 } = data;
      const messages = await Message.find({
        $or: [
          { from: socket.userId, to: withUser },
          { from: withUser, to: socket.userId }
        ],
        tenantId: socket.tenantId // 只获取当前租户的历史
      }).sort({ timestamp: -1 }).limit(limit).sort({ timestamp: 1 });
      
      socket.emit('history_result', { messages, withUser });
    } catch (err) {
      console.error('Get history error:', err);
    }
  });
  
  socket.on('translate_message', async (data) => {
    try {
      const { text, targetLang } = data;
      const response = await axios.get(`https://api.mymemory.translated.net/get`, {
        params: {
          q: text,
          langpair: `auto|${targetLang}`
        }
      });
      const translatedText = response.data.responseData.translatedText;
      socket.emit('translation_result', { original: text, translated: translatedText, targetLang });
    } catch (err) {
      console.error('Translation error:', err);
      socket.emit('translation_error', { error: 'Translation failed' });
    }
  });
  
  socket.on('video_call', (data) => {
    const { to, signal, callType, fromUsername } = data;
    console.log(`[Server] Video call from ${socket.userId} to ${to}, type: ${callType}`);
    io.to(`user_${to}`).emit('video_call', {
      from: socket.userId,
      fromUsername: fromUsername || socket.user?.username || '用户',
      signal,
      callType: callType || 'video',
      tenantId: socket.tenantId
    });
  });
  
  socket.on('answer_call', (data) => {
    const { to, signal, callType } = data;
    console.log(`[Server] Call answered by ${socket.userId} to ${to}`);
    io.to(`user_${to}`).emit('answer_call', {
      from: socket.userId,
      signal,
      callType
    });
  });
  
  socket.on('call_rejected', (data) => {
    const { to } = data;
    console.log(`[Server] Call rejected by ${socket.userId} to ${to}`);
    io.to(`user_${to}`).emit('call_rejected', {
      from: socket.userId
    });
  });
  
  socket.on('ice_candidate', (data) => {
    const { to, candidate } = data;
    io.to(`user_${to}`).emit('ice_candidate', {
      from: socket.userId,
      candidate
    });
  });
  
  socket.on('end_call', (data) => {
    const { to } = data;
    console.log(`[Server] Call ended by ${socket.userId} to ${to}`);
    io.to(`user_${to}`).emit('end_call', {
      from: socket.userId
    });
  });
  
  // 消息已读回执
  socket.on('message_read', async (data) => {
    try {
      const { messageId } = data;
      
      // 更新消息为已读
      await Message.findByIdAndUpdate(messageId, {
        read: true,
        readAt: new Date()
      });
      
      // 通知发送者
      const message = await Message.findById(messageId);
      if (message) {
        io.to(`user_${message.from}`).emit('message_read_receipt', {
          messageId: messageId,
          readBy: socket.userId,
          readAt: new Date()
        });
      }
    } catch (err) {
      console.error('[Server] Message read error:', err);
    }
  });
  
  // 输入状态指示器
  socket.on('typing_start', (data) => {
    const { to } = data;
    io.to(`user_${to}`).emit('user_typing', {
      userId: socket.userId,
      typing: true
    });
  });
  
  socket.on('typing_stop', (data) => {
    const { to } = data;
    io.to(`user_${to}`).emit('user_typing', {
      userId: socket.userId,
      typing: false
    });
  });
  
  // 消息撤回
  socket.on('recall_message', async (data) => {
    try {
      const { messageId } = data;
      
      // 查找消息
      const message = await Message.findById(messageId);
      if (!message) {
        return socket.emit('error', { message: '消息不存在' });
      }
      
      // 检查权限（只有发送者可以撤回）
      if (message.from.toString() !== socket.userId) {
        return socket.emit('error', { message: '只能撤回自己发送的消息' });
      }
      
      // 检查时间限制（2分钟内可撤回）
      const now = new Date();
      const timeDiff = (now - message.timestamp) / 1000; // 秒
      if (timeDiff > 120) {
        return socket.emit('error', { message: '超过2分钟，无法撤回' });
      }
      
      // 标记为已撤回
      message.isDeleted = true;
      message.deletedAt = now;
      message.deletedBy = socket.userId;
      await message.save();
      
      console.log(`[Server] Message recalled by ${socket.userId}: ${messageId}`);
      
      // 通知双方
      io.to(`user_${message.from}`).emit('message_recalled', {
        messageId: messageId,
        recalledBy: socket.userId,
        recalledAt: now
      });
      
      io.to(`user_${message.to}`).emit('message_recalled', {
        messageId: messageId,
        recalledBy: socket.userId,
        recalledAt: now
      });
      
    } catch (err) {
      console.error('[Server] Recall message error:', err);
      socket.emit('error', { message: '撤回失败' });
    }
  });
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.userId}`);
    
    // 销毁会话
    sessionManager.destroySession(socket.id);
    
    // 记录断开连接日志
    auditLogger.log('USER_DISCONNECTED', socket.userId, {
        ip: socket.clientIP,
        tenantId: socket.tenantId
    }, 'INFO');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
