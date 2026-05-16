# GSC API 配置操作指南 - 分步执行

本文档将引导你完成 Google Search Console API 的完整配置流程。

---

## 🎯 总体流程概览

```
步骤 1: 创建 Google Cloud Project        [浏览器操作]
    ↓
步骤 2: 启用 Indexing API                [浏览器操作]
    ↓
步骤 3: 创建 Service Account             [浏览器操作]
    ↓
步骤 4: 下载 JSON 密钥文件               [浏览器操作 + 文件保存]
    ↓
步骤 5: 在 GSC 中添加权限                [浏览器操作]
    ↓
步骤 6: 运行配置检查脚本                 [命令行]
    ↓
步骤 7: 运行 URL 提交脚本                [命令行]
```

---

## 📋 详细操作步骤

### 步骤 1-4：在 Google Cloud Console 中配置（浏览器操作）

**当前状态**：浏览器助手已打开 Google Cloud Console 登录页面

**请你执行以下操作**：

#### 1.1 登录 Google Cloud Console
- 在浏览器中输入你的 Google 账号邮箱
- 点击 "Next"，输入密码
- 完成两步验证（如果启用）

#### 1.2 创建新项目
- 点击顶部的项目下拉菜单
- 点击 **"New Project"**
- 项目名称：`FixtureRB2B SEO`
- 点击 **"Create"**
- 等待项目创建完成

#### 1.3 启用 Indexing API
- 在左侧菜单：**APIs & Services** > **Library**
- 搜索框输入：`Indexing API`
- 点击进入后，点击 **"Enable"** 按钮
- 等待启用完成（可能需要几秒）

#### 1.4 创建 Service Account
- 左侧菜单：**IAM & Admin** > **Service Accounts**
- 点击 **"+ CREATE SERVICE ACCOUNT"**
- 填写信息：
  - **Service account name**: `gsc-url-submitter`
  - **Description**: `Service account for submitting URLs to Google Search Console`
- 点击 **"Create and Continue"**
- **跳过角色分配**，直接点击 **"Continue"**
- 点击 **"Done"**

#### 1.5 生成并下载 JSON 密钥文件 ⚠️ 重要
- 在 Service Accounts 列表中找到刚创建的账户
- 点击邮箱地址进入详情页面
- 切换到 **"Keys"** 标签页
- 点击 **"Add Key"** > **"Create new key"**
- 选择 **"JSON"** 格式
- 点击 **"Create"**
- **文件会自动下载到你的电脑**

#### 1.6 记录 Service Account 邮箱
- 复制 Service Account 的邮箱地址
- 格式类似：`gsc-url-submitter@your-project-id.iam.gserviceaccount.com`
- **保存这个邮箱地址，下一步需要用到**

---

### 步骤 5：在 Google Search Console 中添加权限（浏览器操作）

#### 5.1 访问 Google Search Console
- 打开新标签页
- 访问：https://search.google.com/search-console
- 使用**同一个 Google 账号**登录

#### 5.2 选择你的网站属性
- 在左上角的下拉菜单中，选择：`https://fixr2026.com`
- 如果还没有添加该网站，请先添加并验证所有权

#### 5.3 添加 Service Account 为 Owner
- 点击左下角的 **"Settings"**（齿轮图标）
- 点击 **"Users and permissions"**
- 点击 **"+ ADD USER"**
- 粘贴刚才复制的 **Service Account 邮箱地址**
- **权限级别选择：Owner**（⚠️ 必须是 Owner，不能是 Full）
- 点击 **"Add"**

---

### 步骤 6：保存 JSON 密钥文件到正确位置

#### 6.1 移动文件到项目目录

下载的 JSON 文件需要保存到指定位置：

```bash
# 假设文件下载到了 ~/Downloads 目录
mv ~/Downloads/your-service-account-key.json \
   /home/sardenesy/projects/fixturerb2b/google-service-account.json
```

**或者手动操作**：
1. 找到下载的 JSON 文件（通常在 `~/Downloads` 目录）
2. 重命名为：`google-service-account.json`
3. 移动到：`/home/sardenesy/projects/fixturerb2b/`

#### 6.2 验证文件位置

运行以下命令确认文件存在：

```bash
ls -lh /home/sardenesy/projects/fixturerb2b/google-service-account.json
```

应该看到类似输出：
```
-rw------- 1 sardenesy sardenesy 2.3K Apr 23 12:00 google-service-account.json
```

---

### 步骤 7：运行配置检查脚本

```bash
cd /home/sardenesy/projects/fixturerb2b
./check-gsc-config.sh
```

如果一切正常，你会看到：

```
🔍 Checking Google Search Console API Configuration...

✅ Step 1: Service Account JSON key file found
   📧 Service Account Email: gsc-url-submitter@xxx.iam.gserviceaccount.com
✅ Step 2: JSON key file structure is valid
✅ Step 3: Node.js is installed (v20.x.x)
✅ Step 4: URL submission script found

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ All prerequisites are met!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 Next Steps:
1. Ensure the service account email has been added as OWNER in Google Search Console
2. Run the URL submission script:
   node scripts/google-search-console-submission.js
```

如果有错误，请根据提示修复后再继续。

---

### 步骤 8：运行 URL 提交脚本

```bash
cd /home/sardenesy/projects/fixturerb2b
node scripts/google-search-console-submission.js
```

**预期输出**：

```
🚀 Google Search Console URL Submission

📍 Site: https://fixr2026.com
📝 URLs to submit: 9

⏳ Reading service account key...
✅ Service account key loaded

⏳ Creating JWT token...
✅ JWT token created

⏳ Getting access token...
✅ Access token obtained

📤 Submitting URLs for indexing...

[1/9] Submitting: https://fixr2026.com/
   ✅ Success
[2/9] Submitting: https://fixr2026.com/products
   ✅ Success
[3/9] Submitting: https://fixr2026.com/products/1
   ✅ Success
...

============================================================
📊 Submission Summary
============================================================
✅ Successful: 9
❌ Failed: 0
📈 Total: 9

💡 Note: It may take a few hours to several days for Google to crawl and index your URLs.
📊 Check indexing status in Google Search Console: https://search.google.com/search-console
```

---

## ⚠️ 常见问题排查

### 问题 1：找不到 JSON 密钥文件

**错误信息**：
```
❌ Step 1: Service Account JSON key file NOT found
```

**解决方案**：
1. 确认文件已下载到本地
2. 检查文件名是否为 `google-service-account.json`
3. 确认文件位置在 `/home/sardenesy/projects/fixturerb2b/`

```bash
# 查找文件
find ~ -name "*service-account*.json" 2>/dev/null

# 移动文件
mv /path/to/downloaded/file.json \
   /home/sardenesy/projects/fixturerb2b/google-service-account.json
```

---

### 问题 2：Permission denied 错误

**错误信息**：
```
Error: Permission denied
```

**原因**：Service Account 没有足够的权限

**解决方案**：
1. 返回 Google Search Console
2. 进入 **Settings** > **Users and permissions**
3. 确认 Service Account 的权限是 **Owner**（不是 Full）
4. 如果不是 Owner，删除后重新添加为 Owner

---

### 问题 3：Invalid JWT 或 Authentication failed

**错误信息**：
```
Failed to get access token: { "error": "invalid_grant" }
```

**原因**：JSON 密钥文件损坏或无效

**解决方案**：
1. 返回 Google Cloud Console
2. 进入 **IAM & Admin** > **Service Accounts**
3. 找到你的 Service Account
4. 进入 **Keys** 标签
5. 删除旧密钥，创建新密钥
6. 重新下载 JSON 文件并替换

---

### 问题 4：URL not owned by user

**错误信息**：
```
Error: URL not owned by user
```

**原因**：网站未在 Google Search Console 中验证，或 URL 格式不匹配

**解决方案**：
1. 确认 `https://fixr2026.com` 已在 GSC 中验证
2. 检查脚本中的 `siteUrl` 配置是否与 GSC 中的属性完全一致
3. 确保使用的是 HTTPS 而不是 HTTP

---

## 🔍 验证提交结果

### 方法 1：在 Google Search Console 中检查

1. 访问：https://search.google.com/search-console
2. 选择你的网站
3. 点击左侧的 **"Pages"**（在 Indexing 部分）
4. 查看提交的状态：
   - **Submitted and indexed**：已成功索引 ✅
   - **Crawled - currently not indexed**：已爬取但未索引（需要等待）
   - **Discovered - currently not indexed**：已发现但未爬取（需要等待）

### 方法 2：使用 URL Inspection 工具

1. 在 GSC 顶部搜索框输入任意 URL（如 `https://fixr2026.com/`）
2. 按 Enter
3. 查看状态：
   - **"URL is on Google"**：已成功索引 ✅
   - **"URL is not on Google"**：尚未索引

### 方法 3：在 Google 中搜索

等待 24-48 小时后，在 Google 中搜索：

```
site:fixr2026.com
```

查看有多少页面被索引。

---

## 📊 后续维护建议

### 定期提交新 URL

当你发布新内容时，可以再次运行脚本：

```bash
cd /home/sardenesy/projects/fixturerb2b
node scripts/google-search-console-submission.js
```

### 自定义要提交的 URL

编辑脚本中的 `urls` 数组：

```javascript
// 编辑 scripts/google-search-console-submission.js
const CONFIG = {
  urls: [
    'https://fixr2026.com/',
    'https://fixr2026.com/products',
    'https://fixr2026.com/cases',
    // 添加新的 URL
    'https://fixr2026.com/blog/new-article',
  ],
};
```

### 监控索引进度

建议每周检查一次：
1. Google Search Console 的 **Coverage** 报告
2. **Performance** 报告（点击、展示次数）
3. **URL Inspection** 工具

---

## 💡 最佳实践

### ✅ 应该做的
- 发布重要新内容后立即提交
- 重大更新后重新提交相关 URL
- 定期检查 Coverage 报告中的错误
- 保持 sitemap.xml 最新

### ❌ 不应该做的
- 不要每天多次提交相同 URL
- 不要提交低质量或重复内容
- 不要提交被 robots.txt 阻止的页面
- 不要提交带有 noindex 标签的页面

---

## 📞 需要帮助？

如果在配置过程中遇到问题：

1. **检查日志输出**：脚本会提供详细的错误信息
2. **查阅官方文档**：
   - [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
   - [Google Search Console Help](https://support.google.com/webmasters)
3. **参考本项目文档**：
   - `GOOGLE_SEARCH_CONSOLE_SUBMISSION.md` - 详细配置指南
   - `SEO_QUICK_REFERENCE.md` - 快速参考手册

---

## ✨ 总结

完成以上所有步骤后，你将拥有：

- ✅ 自动化的 Google Search Console URL 提交流程
- ✅ 更快的内容索引速度
- ✅ 更好的搜索引擎可见性

**预计时间**：
- 配置阶段（步骤 1-6）：15-20 分钟
- 首次提交（步骤 7-8）：1-2 分钟
- 索引生效：几小时到几天不等

祝你配置顺利！🚀
