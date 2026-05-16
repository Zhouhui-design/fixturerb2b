# Naver（韩国搜索引擎）配置任务 - 交给 OpenClaw（阿杰）

## 📋 任务背景
我们需要配置 **Naver**（韩国最大搜索引擎）的索引提交功能。

## 🎯 任务目标
让 Naver 搜索引擎快速发现和索引 fixr2026.com 的所有页面，覆盖韩国 B2B 市场。

---

## 🌍 市场重要性
- **市场份额**：韩国 **70%–75%**，远超 Google（仅 15%）
- **优势领域**：韩国中小企业、批发商、品牌采购集中
- **精准流量**：B2B 询盘质量高，商业家具需求大

---

## ⚙️ 操作步骤（约 15-20 分钟）

### 步骤 1：注册/登录 Naver 账号
1. 访问：[https://nid.naver.com/nidlogin.login](https://nid.naver.com/nidlogin.login)
2. 如果没有账号，点击 **"Join"** 注册（可能需要手机号验证）。
3. 完成验证并登录。

### 步骤 2：添加网站到 Naver Search Advisor
1. 访问：[https://searchadvisor.naver.com/](https://searchadvisor.naver.com/)
2. 登录后点击 **"Site Registration"** (사이트 등록)。
3. 输入完整域名：`https://fixr2026.com`
4. 选择验证方式：推荐 **"HTML Tag"**。

### 步骤 3：验证网站所有权
1. 复制提供的 meta 标签代码：
   ```html
   <meta name="naver-site-verification" content="xxxxxxxxxxxxxxxx" />
   ```
2. **将此代码添加到网站的 `index.html` 文件的 `<head>` 部分**。
3. 保存并重新部署网站。
4. 返回 Naver Search Advisor 点击 **"Verify"**。

### 步骤 4：提交 Sitemap
1. 在左侧菜单点击 **"Search Exposure"** -> **"Sitemap"**。
2. 输入：`https://fixr2026.com/sitemap.xml`
3. 点击 **"Submit"**。

---

## ✅ 完成标准
| 检查项 | 标准 |
|--------|------|
| Naver 验证状态 | Verified ✅ |
| Sitemap 状态 | OK，发现 9 个 URL，0 错误 ✅ |
| Naver 搜索结果 | 能看到 fixr2026.com 页面（等待 3-7 天）⏳ |

---

## 💡 SEO 优化建议（针对 Naver）
- **韩语本地化**：Naver 对韩语内容的权重极高。建议在网站上增加韩语版本的 Product Description。
- **博客/问答**：Naver 非常看重 Blog 和 Café（论坛）的内容，可以考虑在韩国相关的行业论坛发布外链。
