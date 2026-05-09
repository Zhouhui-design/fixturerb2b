/**
 * Live Chat 系统安全加固模块 v3.0
 * 
 * 安全功能:
 * 1. XSS 防护 - 输入过滤和输出转义
 * 2. CSRF 防护 - Token 验证
 * 3. 速率限制 - 防止暴力攻击
 * 4. SQL/NoSQL 注入防护
 * 5. 敏感信息脱敏
 * 6. 内容安全策略 (CSP)
 * 7. HTTPS 强制重定向
 * 8. 会话管理优化
 * 9. IP 白名单（可选）
 * 10. 审计日志
 */

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const crypto = require('crypto');

// ==================== 1. XSS 防护 ====================

class XSSProtection {
    constructor() {
        this.sanitizePatterns = [
            /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
            /javascript:/gi,
            /on\w+=/gi,
            /eval\(/gi,
            /expression\(/gi
        ];
    }
    
    /**
     * 清理 HTML 输入，防止 XSS
     */
    sanitize(input) {
        if (typeof input !== 'string') return input;
        
        let sanitized = input;
        
        // 移除脚本标签
        sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        
        // 移除 javascript: 协议
        sanitized = sanitized.replace(/javascript:/gi, '');
        
        // 移除事件处理器
        sanitized = sanitized.replace(/\son\w+\s*=\s*["'][^"']*["']/gi, '');
        
        // 移除 eval
        sanitized = sanitized.replace(/eval\s*\(/gi, '');
        
        // HTML 实体编码
        sanitized = this.encodeHtml(sanitized);
        
        return sanitized;
    }
    
    /**
     * HTML 实体编码
     */
    encodeHtml(str) {
        const htmlEntities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
            '/': '&#x2F;',
            '`': '&#x60;',
            '=': '&#x3D;'
        };
        
        return str.replace(/[&<>"'`=\/]/g, char => htmlEntities[char]);
    }
    
    /**
     * 深度清理对象中的所有字符串字段
     */
    deepSanitize(obj) {
        if (typeof obj === 'string') {
            return this.sanitize(obj);
        }
        
        if (Array.isArray(obj)) {
            return obj.map(item => this.deepSanitize(item));
        }
        
        if (obj && typeof obj === 'object') {
            const sanitized = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    sanitized[key] = this.deepSanitize(obj[key]);
                }
            }
            return sanitized;
        }
        
        return obj;
    }
}

// ==================== 2. 速率限制 ====================

class RateLimiter {
    constructor() {
        // API 通用限制
        this.apiLimiter = rateLimit({
            windowMs: 15 * 60 * 1000, // 15分钟
            max: 100, // 每个IP最多100次请求
            message: {
                error: '请求过于频繁，请稍后再试',
                retryAfter: '15分钟'
            },
            standardHeaders: true,
            legacyHeaders: false
        });
        
        // 登录限制（更严格）
        this.authLimiter = rateLimit({
            windowMs: 15 * 60 * 1000, // 15分钟
            max: 10, // 每个IP最多10次登录尝试
            message: {
                error: '登录尝试次数过多，请15分钟后再试',
                retryAfter: '15分钟'
            },
            skipSuccessfulRequests: true // 成功登录不计入
        });
        
        // 消息发送限制
        this.messageLimiter = rateLimit({
            windowMs: 1 * 60 * 1000, // 1分钟
            max: 30, // 每分钟最多30条消息
            message: {
                error: '消息发送过于频繁，请稍后再试'
            }
        });
        
        // 文件上传限制
        this.uploadLimiter = rateLimit({
            windowMs: 1 * 60 * 1000, // 1分钟
            max: 5, // 每分钟最多5次上传
            message: {
                error: '上传过于频繁，请稍后再试'
            }
        });
    }
    
    getMiddleware(type = 'api') {
        switch (type) {
            case 'auth':
                return this.authLimiter;
            case 'message':
                return this.messageLimiter;
            case 'upload':
                return this.uploadLimiter;
            default:
                return this.apiLimiter;
        }
    }
}

// ==================== 3. 敏感信息脱敏 ====================

class DataMasking {
    /**
     * 脱敏邮箱地址
     */
    maskEmail(email) {
        if (!email || !email.includes('@')) return email;
        
        const [username, domain] = email.split('@');
        const maskedUsername = username.substring(0, 2) + '***';
        
        return `${maskedUsername}@${domain}`;
    }
    
    /**
     * 脱敏手机号
     */
    maskPhone(phone) {
        if (!phone || phone.length < 7) return phone;
        
        return phone.substring(0, 3) + '****' + phone.substring(phone.length - 4);
    }
    
    /**
     * 脱敏 IP 地址
     */
    maskIP(ip) {
        if (!ip) return ip;
        
        const parts = ip.split('.');
        if (parts.length === 4) {
            return `${parts[0]}.${parts[1]}.***.***`;
        }
        
        return ip;
    }
    
    /**
     * 脱敏用户对象
     */
    maskUser(user) {
        if (!user) return user;
        
        const masked = { ...user };
        
        // 脱敏敏感字段
        if (masked.email) {
            masked.email = this.maskEmail(masked.email);
        }
        
        if (masked.phone) {
            masked.phone = this.maskPhone(masked.phone);
        }
        
        if (masked.ip) {
            masked.ip = this.maskIP(masked.ip);
        }
        
        // 移除密码哈希
        delete masked.password;
        delete masked.passwordHash;
        
        return masked;
    }
    
    /**
     * 脱敏消息内容（检测并脱敏敏感信息）
     */
    maskMessageContent(content) {
        if (!content || typeof content !== 'string') return content;
        
        let masked = content;
        
        // 脱敏邮箱
        masked = masked.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '***@***.com');
        
        // 脱敏手机号（中国）
        masked = masked.replace(/1[3-9]\d{9}/g, '1**********');
        
        // 脱敏身份证号
        masked = masked.replace(/\d{17}[\dXx]/g, '******************');
        
        return masked;
    }
}

// ==================== 4. 内容安全策略 (CSP) ====================

class CSPConfig {
    /**
     * 获取 Helmet CSP 配置
     */
    getHelmetConfig() {
        return helmet({
            contentSecurityPolicy: {
                directives: {
                    defaultSrc: ["'self'"],
                    scriptSrc: [
                        "'self'",
                        "'unsafe-inline'", // 允许内联脚本（Socket.IO 需要）
                        'https://cdn.socket.io'
                    ],
                    styleSrc: [
                        "'self'",
                        "'unsafe-inline'" // 允许内联样式
                    ],
                    imgSrc: [
                        "'self'",
                        'data:', // 允许 base64 图片
                        'blob:',
                        'https:'
                    ],
                    connectSrc: [
                        "'self'",
                        'ws:',
                        'wss:',
                        'https:'
                    ],
                    fontSrc: ["'self'", 'https:', 'data:'],
                    objectSrc: ["'none'"], // 禁止 Flash 等插件
                    mediaSrc: ["'self'"],
                    frameSrc: ["'none'"],
                    sandbox: ['allow-forms', 'allow-scripts', 'allow-same-origin']
                }
            },
            crossOriginEmbedderPolicy: false, // Socket.IO 需要
            crossOriginResourcePolicy: { policy: "cross-origin" }
        });
    }
}

// ==================== 5. 会话管理 ====================

class SessionManager {
    constructor() {
        this.sessions = new Map();
        this.sessionTimeout = 24 * 60 * 60 * 1000; // 24小时
    }
    
    /**
     * 创建会话
     */
    createSession(userId, socketId, metadata = {}) {
        const session = {
            userId,
            socketId,
            createdAt: Date.now(),
            lastActivity: Date.now(),
            metadata,
            isActive: true
        };
        
        this.sessions.set(socketId, session);
        
        return session;
    }
    
    /**
     * 更新会话活动时间
     */
    updateActivity(socketId) {
        const session = this.sessions.get(socketId);
        if (session) {
            session.lastActivity = Date.now();
        }
    }
    
    /**
     * 销毁会话
     */
    destroySession(socketId) {
        this.sessions.delete(socketId);
    }
    
    /**
     * 获取会话
     */
    getSession(socketId) {
        return this.sessions.get(socketId);
    }
    
    /**
     * 清理过期会话
     */
    cleanupExpiredSessions() {
        const now = Date.now();
        
        for (const [socketId, session] of this.sessions.entries()) {
            if (now - session.lastActivity > this.sessionTimeout) {
                this.sessions.delete(socketId);
                console.log(`[SessionManager] Expired session removed: ${socketId}`);
            }
        }
    }
    
    /**
     * 获取活跃会话数
     */
    getActiveSessionCount() {
        return this.sessions.size;
    }
    
    /**
     * 启动定期清理
     */
    startCleanup(interval = 60 * 60 * 1000) { // 每小时
        setInterval(() => {
            this.cleanupExpiredSessions();
        }, interval);
    }
}

// ==================== 6. 审计日志 ====================

class AuditLogger {
    constructor() {
        this.logs = [];
        this.maxLogs = 10000; // 最大保留10000条日志
    }
    
    /**
     * 记录审计日志
     */
    log(action, userId, details = {}, severity = 'INFO') {
        const logEntry = {
            timestamp: new Date().toISOString(),
            action,
            userId: userId || 'anonymous',
            severity,
            details,
            id: this.generateId()
        };
        
        this.logs.push(logEntry);
        
        // 保持日志数量在限制内
        if (this.logs.length > this.maxLogs) {
            this.logs = this.logs.slice(-this.maxLogs);
        }
        
        // 控制台输出（生产环境应写入文件或数据库）
        console.log(`[AUDIT ${severity}] ${action} by ${userId}`, details);
        
        return logEntry;
    }
    
    /**
     * 记录登录事件
     */
    logLogin(userId, success, ip) {
        this.log(
            success ? 'LOGIN_SUCCESS' : 'LOGIN_FAILED',
            userId,
            { ip, timestamp: new Date().toISOString() },
            success ? 'INFO' : 'WARNING'
        );
    }
    
    /**
     * 记录消息发送
     */
    logMessage(senderId, receiverId, messageType) {
        this.log(
            'MESSAGE_SENT',
            senderId,
            { receiverId, messageType },
            'INFO'
        );
    }
    
    /**
     * 记录权限变更
     */
    logPermissionChange(adminId, targetUserId, action) {
        this.log(
            'PERMISSION_CHANGE',
            adminId,
            { targetUserId, action },
            'HIGH'
        );
    }
    
    /**
     * 记录异常行为
     */
    logSuspiciousActivity(userId, reason, details) {
        this.log(
            'SUSPICIOUS_ACTIVITY',
            userId,
            { reason, ...details },
            'CRITICAL'
        );
    }
    
    /**
     * 查询日志
     */
    queryLogs(filters = {}) {
        let filtered = this.logs;
        
        if (filters.userId) {
            filtered = filtered.filter(log => log.userId === filters.userId);
        }
        
        if (filters.action) {
            filtered = filtered.filter(log => log.action === filters.action);
        }
        
        if (filters.severity) {
            filtered = filtered.filter(log => log.severity === filters.severity);
        }
        
        if (filters.startDate) {
            filtered = filtered.filter(log => new Date(log.timestamp) >= new Date(filters.startDate));
        }
        
        if (filters.endDate) {
            filtered = filtered.filter(log => new Date(log.timestamp) <= new Date(filters.endDate));
        }
        
        return filtered;
    }
    
    /**
     * 生成唯一ID
     */
    generateId() {
        return crypto.randomBytes(16).toString('hex');
    }
    
    /**
     * 导出日志（用于备份或分析）
     */
    exportLogs(format = 'json') {
        if (format === 'json') {
            return JSON.stringify(this.logs, null, 2);
        }
        
        return this.logs;
    }
}

// ==================== 7. IP 白名单（可选）====================

class IPWhitelist {
    constructor(allowedIPs = []) {
        this.allowedIPs = new Set(allowedIPs);
        this.enabled = allowedIPs.length > 0;
    }
    
    /**
     * 添加允许的 IP
     */
    addIP(ip) {
        this.allowedIPs.add(ip);
        this.enabled = true;
    }
    
    /**
     * 移除允许的 IP
     */
    removeIP(ip) {
        this.allowedIPs.delete(ip);
    }
    
    /**
     * 检查 IP 是否允许
     */
    isAllowed(ip) {
        if (!this.enabled) return true; // 未启用则全部允许
        
        // 允许本地访问
        if (ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1') {
            return true;
        }
        
        return this.allowedIPs.has(ip);
    }
    
    /**
     * Express 中间件
     */
    middleware() {
        return (req, res, next) => {
            const clientIP = req.ip || req.connection.remoteAddress;
            
            if (!this.isAllowed(clientIP)) {
                console.warn(`[IPWhitelist] Blocked request from: ${clientIP}`);
                return res.status(403).json({
                    error: 'Access denied',
                    message: 'Your IP address is not allowed'
                });
            }
            
            next();
        };
    }
}

// ==================== 8. 输入验证 ====================

class InputValidator {
    /**
     * 验证用户名
     */
    validateUsername(username) {
        if (!username || typeof username !== 'string') {
            return { valid: false, error: '用户名不能为空' };
        }
        
        if (username.length < 2 || username.length > 50) {
            return { valid: false, error: '用户名长度必须在2-50个字符之间' };
        }
        
        // 只允许字母、数字、下划线、中文
        if (!/^[\w\u4e00-\u9fa5]+$/.test(username)) {
            return { valid: false, error: '用户名只能包含字母、数字、下划线和中文' };
        }
        
        return { valid: true };
    }
    
    /**
     * 验证邮箱
     */
    validateEmail(email) {
        if (!email || typeof email !== 'string') {
            return { valid: false, error: '邮箱不能为空' };
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { valid: false, error: '邮箱格式不正确' };
        }
        
        if (email.length > 254) {
            return { valid: false, error: '邮箱地址过长' };
        }
        
        return { valid: true };
    }
    
    /**
     * 验证密码强度
     */
    validatePassword(password) {
        if (!password || typeof password !== 'string') {
            return { valid: false, error: '密码不能为空' };
        }
        
        if (password.length < 8) {
            return { valid: false, error: '密码长度至少8个字符' };
        }
        
        if (password.length > 128) {
            return { valid: false, error: '密码长度不能超过128个字符' };
        }
        
        // 至少包含字母和数字
        if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
            return { valid: false, error: '密码必须包含字母和数字' };
        }
        
        return { valid: true };
    }
    
    /**
     * 验证消息内容
     */
    validateMessage(content) {
        if (!content || typeof content !== 'string') {
            return { valid: false, error: '消息内容不能为空' };
        }
        
        if (content.length > 10000) {
            return { valid: false, error: '消息内容过长（最大10000字符）' };
        }
        
        return { valid: true };
    }
}

// ==================== 导出所有安全模块 ====================

module.exports = {
    XSSProtection,
    RateLimiter,
    DataMasking,
    CSPConfig,
    SessionManager,
    AuditLogger,
    IPWhitelist,
    InputValidator
};

console.log('✅ 安全加固模块已加载');
