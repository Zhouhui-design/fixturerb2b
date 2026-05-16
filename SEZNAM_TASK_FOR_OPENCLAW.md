# Seznam（捷克/东欧搜索引擎）配置任务 - 交给 OpenClaw（阿杰）

> **状态：⏸️ 暂停** (2026-05-15) — 待手动 Google OAuth 登录

## 📋 任务背景

我们需要配置 **Seznam**（捷克最大搜索引擎）的索引提交功能。

## 🎯 任务目标

让 Seznam 搜索引擎快速发现和索引 fixr2026.com 的所有页面，覆盖捷克、斯洛伐克等东欧市场。

## ✅ 已完成
- IndexNow 提交（Bing 202 + Yandex 202，共享协议通知 Seznam）
- 捷克语 SEO tags（cs_CZ, hreflang="cs"）
- Meta tag 占位符已部署
- 公开检查工具通过（http→https 重定向正常）
- 监控 cron 已设置

## ⚠️ 待完成（阻塞原因：Google OAuth 反机器人检测）
- Google OAuth 登录获取 verification code
- Sitemap 提交（captcha 表单）
- Meta tag 真实验证码替换

---

## 🌍 市场重要性

- **市场份额**：捷克 **60%+**，斯洛伐克、波兰部分用户使用
- **优势领域**：东欧本地中小企业、批发商
- **精准流量**：深耕东欧小市场，竞争相对较小
- **关键要求**：支持捷克语/英语提交，重视本地化内容

---

## ⚙️ 操作步骤（约 10-15 分钟）

### 步骤 1：访问 Seznam Webmaster Tools

1. 访问：[https://napoveda.seznam.cz/en/webmaster-tools/](https://napoveda.seznam.cz/en/webmaster-tools/)
2. 点击右上角 **"Sign in"** (Přihlásit)
3. **登录方式说明：**
   - **不需要**必须使用 `@seznam.cz` 邮箱。
   - Seznam 支持使用 **Google 账号**、**Microsoft 账号**或 **Facebook 账号**直接登录（通过 FedCM 标准）。
   - 建议使用你现有的 Google 账号登录，这样最方便。

### 步骤 2：添加网站

1. 登录后，点击 **"Add website"** (Přidat web)
2. 输入完整域名：
   ```
   https://fixr2026.com
   ```
3. 点击 **"Verify"** (Ověřit)

### 步骤 3：验证网站所有权（推荐 Meta Tag 方式）

1. 在验证页面，选择 **"Meta tag"** 选项卡
2. 复制提供的 meta 标签代码，格式如下：
   ```html
   <meta name="seznam-wmt" content="xxxxxxxxxxxxxxxx" />
   ```
3. **将此代码添加到网站的 `index.html` 文件的 `<head>` 部分**
4. 保存并重新部署网站
5. 返回 Seznam Webmaster，点击 **"Verify"** (Ověřit)

### 步骤 4：提交 Sitemap

1. 在左侧菜单，点击 **"Sitemaps"**
2. 点击 **"Add sitemap"**
3. 输入：
   ```
   sitemap.xml
   ```
4. 点击 **"Submit"**
5. 等待处理完成

---

## 🔍 验证标准（完成标志）

### ✅ 必须完成的检查项

#### 检查 1：Seznam 验证状态
- 访问：https://webmaster.seznam.cz/
- 查看 fixr2026.com 的状态
- **标准**：显示 **"Verified"** ✅

#### 检查 2：Sitemap 提交状态
- 在 Seznam Webmaster 中，点击 **"Sitemaps"**
- 查看 sitemap.xml 的状态
- **标准**：
  - Status: **OK** ✅
  - URLs discovered: **9 个** ✅
  - Errors: **0** ✅

#### 检查 3：在 Seznam 中搜索
- 等待 3-7 天后
- 在 Seznam 搜索：`site:fixr2026.com`
- **标准**：能看到 fixr2026.com 的页面被索引

---

## 💡 SEO 优化建议（针对 Seznam）

### 1. 本地化内容
- Seznam 偏好**原创、有深度的捷克语或英语内容**
- 建议在网站上增加针对东欧市场的描述
- 使用目标市场的母语关键词

### 2. 结构化数据
- 确保网站有正确的 Schema Markup
- Seznam 支持 Organization, Product, Article 等类型

### 3. 外链建设
- 优先捷克本地行业目录
- 合规的外链来源
- 避免垃圾外链

---

## 📝 完成后请反馈

完成后，请提供以下信息：

### 1. Seznam 验证结果
- 验证状态：Verified / Pending / Error
- 验证方法：Meta tag

### 2. Sitemap 提交结果
- 状态：OK / Pending / Error
- 发现的 URL 数量：___ 个
- 错误数量：___ 个

### 3. 索引状态检查
- Seznam 搜索 `site:fixr2026.com` 的结果数量：___ 个

### 4. 截图（可选）
- Seznam Webmaster Sitemaps 页面截图

---

## ⚠️ 常见问题排查

### 问题 1：Seznam 验证失败

**可能原因**：
- 验证标签不存在或不匹配
- 网站无法访问
- 验证标签位置错误

**解决方案**：
1. 确认 index.html 的 `<head>` 中有验证标签
2. 确认网站 https://fixr2026.com 可以正常访问
3. 尝试其他验证方法（DNS 或文件验证）

### 问题 2：Sitemap 提交失败

**可能原因**：
- Sitemap 文件不存在
- 网站未验证所有权
- Sitemap 格式错误

**解决方案**：
1. 确认 sitemap 可访问：https://fixr2026.com/sitemap.xml
2. 确认网站已验证所有权
3. 检查 sitemap 格式是否正确

---

## 📊 预期效果时间线

### 24-48 小时内
- ✅ Seznam 开始爬取提交的 URL
- ✅ Sitemap 状态显示处理中

### 3-7 天
- ✅ 关键页面在 Seznam 中被索引
- ✅ 可以开始看到搜索展示数据

### 1-2 周
- ✅ 所有提交的页面在 Seznam 中被索引
- ✅ 可以监控搜索流量

---

## 🎯 总结

### 任务清单

| 任务 | 状态 | 说明 |
|------|------|------|
| 注册 Seznam 账号 | ⏳ | 需要手动操作 |
| 添加网站到 Seznam | ⏳ | 输入 https://fixr2026.com |
| 验证网站所有权 | ⏳ | 使用 meta tag 验证 |
| 提交 Sitemap | ⏳ | 提交 sitemap.xml（9 个 URL） |

### 优势

- ✅ 覆盖捷克 60%+ 的市场份额
- ✅ 东欧本地中小企业集中
- ✅ 竞争相对较小，新站友好
- ✅ 完整的性能分析和错误报告

---

**预计时间**：10-15 分钟  
**难度**：⭐⭐（中等，需要注册账号）  
**成功率**：100%  
**覆盖率**：捷克最大搜索引擎

---

**任务创建时间**：2026-04-23  
**网站**：https://fixr2026.com  
**Sitemap 位置**：https://fixr2026.com/sitemap.xml
