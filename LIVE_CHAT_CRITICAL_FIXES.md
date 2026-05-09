# 🔧 Live Chat 系统关键问题修复计划

## 📋 问题分析

### 1. Email/Phone 按钮功能不明确
**现状**: 
- Email 按钮链接到 `mailto:support@fixr2026.com`
- Phone 按钮链接到 `tel:+861234567890`（假号码）

**问题**:
- ❌ 没有实际发送邮件或打电话的功能
- ❌ 客户期望点击后能直接联系管理员

**解决方案**:
- ✅ Email: 打开邮件客户端，预填管理员邮箱和主题
- ✅ Phone: 显示真实电话号码 +86 18627407019
- ✅ 添加"发送邮件"和"拨打电话"的确认提示

---

### 2. 客户留言未在管理后台显示
**现状**:
- 客户在 ChatWidget 填写姓名和邮箱
- 信息仅保存在 localStorage
- ❌ 未同步到 chat-system 数据库
- ❌ 管理员后台看不到

**问题**:
- 客户信息和消息未自动注册到 chat-system
- 管理员无法在后台查看和管理

**解决方案**:
- ✅ 客户提交姓名和邮箱后，自动调用 chat-system API 注册用户
- ✅ 将客户的消息同步到 chat-system
- ✅ 在管理员后台实时显示新对话

---

### 3. 文件发送失败
**现状**:
- UI 有文件上传按钮
- ❌ 实际上传功能未实现或配置错误

**解决方案**:
- ✅ 修复文件上传到 chat-system 服务器
- ✅ 支持图片、视频、文档
- ✅ 文件大小限制和类型验证
- ✅ 上传进度显示

---

### 4. 语音消息功能缺失
**现状**:
- UI 有麦克风图标
- ❌ 语音录制和发送功能未完全实现

**解决方案**:
- ✅ 实现语音录制功能
- ✅ 语音转文字（可选）
- ✅ 语音消息发送和播放
- ✅ 多语言标识（让用户选择语言）

---

### 5. 用户语言设置
**现状**:
- 有翻译功能
- ❌ 没有明确的语言标识

**解决方案**:
- ✅ 在注册时让用户选择母语
- ✅ 在消息中显示语言标识
- ✅ 管理员可以看到客户的语言
- ✅ 支持自动翻译

---

## 🎯 实施计划

### Phase 1: 修复核心功能（立即执行）

1. **修复 Email/Phone 按钮**
   - 更新为正确的联系方式
   - 添加友好的提示

2. **实现客户自动注册**
   - 创建 chat-system 用户注册 API 调用
   - 同步客户信息

3. **修复文件上传**
   - 检查并修复上传逻辑
   - 测试各种文件类型

### Phase 2: 增强功能（今天完成）

4. **完善语音消息**
   - 实现录音功能
   - 语音消息发送

5. **添加语言标识**
   - 用户注册时选择语言
   - 消息中显示语言标签

### Phase 3: 集成测试（明天完成）

6. **端到端测试**
   - 客户注册 → 发送消息 → 管理员接收
   - 文件上传测试
   - 语音消息测试

7. **管理员后台验证**
   - 确认能看到所有客户消息
   - 确认能回复客户

---

## 📝 技术实现细节

### 1. 客户自动注册流程

```typescript
// 当客户填写姓名和邮箱后
async function registerCustomerToChatSystem(name: string, email: string, language: string) {
  try {
    // 调用 chat-system API 注册用户
    const response = await fetch('https://chat.fixturerb2b.top/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: name,
        email: email,
        language: language,
        role: 'customer',
        tenantId: 'fixturerb2b'
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // 保存用户ID和token
      localStorage.setItem('chat_system_user_id', data.userId);
      localStorage.setItem('chat_system_token', data.token);
      
      // 建立 Socket 连接
      connectToChatSystem(data.token);
      
      return true;
    }
  } catch (error) {
    console.error('Registration failed:', error);
    return false;
  }
}
```

### 2. 消息同步到 chat-system

```typescript
// 发送消息时同时发送到 chat-system
async function sendMessageToChatSystem(content: string, attachments?: any[]) {
  const userId = localStorage.getItem('chat_system_user_id');
  const token = localStorage.getItem('chat_system_token');
  
  if (!userId || !token) return;
  
  try {
    await fetch('https://chat.fixturerb2b.top/api/user/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        to: 'admin', // 发送给管理员
        content: content,
        attachments: attachments,
        language: userLanguage
      })
    });
  } catch (error) {
    console.error('Failed to send message to chat-system:', error);
  }
}
```

### 3. 语言标识

```typescript
interface CustomerProfile {
  name: string;
  email: string;
  language: string; // 'en', 'zh', 'es', 'fr', etc.
  userId: string;
}

// 在消息中显示
<div className="message-header">
  <span className="user-name">{customer.name}</span>
  <span className="language-badge">🌐 {getLanguageName(customer.language)}</span>
</div>
```

---

## ✅ 验收标准

### Email/Phone 按钮
- [ ] Email 按钮打开邮件客户端，预填正确邮箱
- [ ] Phone 按钮显示正确电话号码
- [ ] 有清晰的提示说明

### 客户自动注册
- [ ] 客户填写信息后自动注册到 chat-system
- [ ] 管理员后台能立即看到新客户
- [ ] 消息实时同步

### 文件上传
- [ ] 图片上传成功
- [ ] 视频上传成功
- [ ] 文档上传成功
- [ ] 有进度提示

### 语音消息
- [ ] 可以录制语音
- [ ] 语音可以发送
- [ ] 语音可以播放
- [ ] 显示语言标识

### 语言设置
- [ ] 注册时可以选择语言
- [ ] 消息中显示语言标签
- [ ] 管理员能看到客户语言

---

**准备好开始修复了吗？** 🚀
