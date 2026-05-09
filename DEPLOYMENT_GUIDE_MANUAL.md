# 🚀 Live Chat 系统部署指南

**日期**: 2026-04-23  
**状态**: ⚠️ 需要手动部署（Cloudflare阻挡SSH）

---

## ⚠️ 当前问题

### 问题描述
- **域名**: `fixr2026.com` 使用 Cloudflare CDN
- **SSH端口**: 22被Cloudflare阻挡，无法直接SSH连接
- **影响**: 自动化部署脚本 (`deploy.sh`) 无法执行

### 解决方案
有两种选择：

---

## 方案A: 临时关闭Cloudflare代理（推荐用于首次部署）

### 步骤1: 登录Cloudflare Dashboard
1. 访问 https://dash.cloudflare.com
2. 选择 `fixr2026.com` 域名
3. 进入 **DNS** 设置

### 步骤2: 暂停代理
找到A记录 `@` (fixr2026.com) 和 `www`:
- 点击 **Proxy status** 旁边的橙色云图标
- 将其变为 **灰色云** (DNS only)
- 等待5分钟让DNS生效

### 步骤3: 执行部署
```bash
cd /home/sardenesy/projects/fixturerb2b
./deploy.sh
```

### 步骤4: 恢复代理
部署完成后，重新将云图标变回橙色（启用CDN）

---

## 方案B: 手动部署（无需修改Cloudflare）

### 前置条件
需要有服务器的SSH访问权限（非Cloudflare代理的IP）

### 步骤1: 构建项目
```bash
cd /home/sardenesy/projects/fixturerb2b
npm run build
```

### 步骤2: 压缩构建产物
```bash
cd dist
tar -czf ../fixturerb2b-dist.tar.gz *
cd ..
```

### 步骤3: 上传到服务器
**如果您有服务器的真实IP地址**：
```bash
scp fixturerb2b-dist.tar.gz root@YOUR_SERVER_IP:/tmp/
```

**如果只有chat-system服务器访问权限**：
```bash
# 先上传到chat-system服务器
scp fixturerb2b-dist.tar.gz root@167.99.134.217:/tmp/

# 然后通过chat-system服务器转发到主站服务器
ssh root@167.99.134.217 "scp /tmp/fixturerb2b-dist.tar.gz root@MAIN_SERVER_IP:/tmp/"
```

### 步骤4: SSH连接到服务器并部署
```bash
ssh root@YOUR_SERVER_IP

# 备份当前版本
cp -r /var/www/fixr2026.com /var/www/fixr2026.com.backup.$(date +%Y%m%d_%H%M%S)

# 解压新版本
cd /var/www/fixr2026.com
rm -rf *
tar -xzf /tmp/fixturerb2b-dist.tar.gz

# 设置权限
chown -R www-data:www-data /var/www/fixr2026.com
chmod -R 755 /var/www/fixr2026.com

# 重载Nginx
systemctl reload nginx

# 清理临时文件
rm /tmp/fixturerb2b-dist.tar.gz
```

---

## 方案C: 使用FTP/SFTP客户端

### 推荐工具
- **FileZilla** (免费，跨平台)
- **WinSCP** (Windows)
- **Cyberduck** (macOS)

### 步骤
1. 连接到服务器（需要真实IP，非Cloudflare IP）
2. 导航到 `/var/www/fixr2026.com`
3. 备份当前文件
4. 上传 `dist/` 目录中的所有文件
5. 设置文件权限为755
6. 重启Nginx

---

## 方案D: 使用CI/CD（长期解决方案）

### 配置GitHub Actions
创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Server
        uses: appleboy/scp-action@master
        with:
          host: ${{ secrets.SERVER_IP }}
          username: root
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          source: "dist/*"
          target: "/var/www/fixr2026.com"
      
      - name: Restart Nginx
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_IP }}
          username: root
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            chown -R www-data:www-data /var/www/fixturerb2b.com
            systemctl reload nginx
```

---

## 📋 部署后验证清单

### 1. 基本功能测试
- [ ] 访问 https://fixr2026.com 是否正常加载
- [ ] 点击Live Chat按钮是否弹出聊天窗口
- [ ] 填写姓名、邮箱、选择语言是否正常

### 2. Socket.IO连接测试
- [ ] Header是否显示 "● Online"（绿色）
- [ ] 浏览器控制台是否有 "✓ Connected to chat-system" 日志

### 3. 消息同步测试
- [ ] 发送测试消息
- [ ] 登录 https://chat.fixturerb2b.top/admin
- [ ] 确认管理员后台收到消息
- [ ] 检查消息是否包含语言标识

### 4. 文件上传测试
- [ ] 上传图片文件
- [ ] 上传PDF文档
- [ ] 确认文件成功上传到服务器

### 5. 语音消息测试
- [ ] 按住麦克风录音
- [ ] 松开停止并发送
- [ ] 管理员能播放语音

### 6. 多端兼容测试
- [ ] 手机端（iPhone/Android）
- [ ] PC端（Chrome/Firefox）
- [ ] 平板端（iPad）

---

## 🔧 故障排查

### 问题1: 网站无法访问
**可能原因**: Nginx配置错误或文件权限问题

**解决方案**:
```bash
# 检查Nginx状态
systemctl status nginx

# 检查错误日志
tail -f /var/log/nginx/error.log

# 测试Nginx配置
nginx -t

# 重载Nginx
systemctl reload nginx
```

### 问题2: Socket.IO连接失败
**可能原因**: chat-system后端未运行或防火墙阻挡

**解决方案**:
```bash
# 检查chat-system状态
ssh root@167.99.134.217 "pm2 status chat-system"

# 查看日志
ssh root@167.99.134.217 "pm2 logs chat-system --lines 50"

# 重启服务
ssh root@167.99.134.217 "pm2 restart chat-system"
```

### 问题3: 文件上传失败
**可能原因**: 服务器磁盘空间不足或权限问题

**解决方案**:
```bash
# 检查磁盘空间
df -h

# 检查上传目录权限
ls -la /var/www/chat-system/server/uploads/

# 修复权限
chown -R www-data:www-data /var/www/chat-system/server/uploads/
chmod -R 755 /var/www/chat-system/server/uploads/
```

### 问题4: 浏览器缓存问题
**症状**: 用户看到旧版本界面

**解决方案**:
1. 清除浏览器缓存（Ctrl+Shift+Delete）
2. 强制刷新（Ctrl+F5）
3. 或使用无痕模式测试

---

## 📞 需要帮助？

如果遇到问题，请提供以下信息：
1. 错误截图
2. 浏览器控制台日志
3. 服务器日志（`/var/log/nginx/error.log`）
4. chat-system日志（`pm2 logs chat-system`）

**联系方式**:
- Email: sardenesy@fixr2026.com
- Phone: +86 18627407019

---

## ✅ 部署成功标志

当您看到以下内容时，表示部署成功：

1. ✅ 访问 https://fixr2026.com 正常显示
2. ✅ Live Chat窗口可以打开
3. ✅ Header显示 "● Online"（绿色）
4. ✅ 可以发送消息并收到回复
5. ✅ 文件上传成功
6. ✅ 语音录制和播放正常
7. ✅ 语言标识正确显示

---

**最后更新**: 2026-04-23  
**版本**: v1.0.0
