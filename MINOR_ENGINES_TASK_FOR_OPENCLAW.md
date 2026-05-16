# 全球高价值小众搜索引擎配置指南 - 交给 OpenClaw（阿杰）

## 📋 任务背景
为了覆盖全球长尾流量，我们需要针对日本、德国、西班牙、意大利和印度的本地化引擎进行优化。

---

## 🌏 区域配置详情

### 1. 日本：Goo & InfoSeek
- **现状**：这两个引擎目前主要依赖 **Google** 和 **Bing** 的索引数据。
- **操作**：
  - 确保 `robots.txt` 允许 `Goo` 和 `Infoseek` 爬虫（如果它们有独立 UA）。
  - **核心动作**：确保在 Google Search Console 和 Bing Webmaster Tools 中已提交 Sitemap。
  - **SEO 建议**：增加日语 Meta Description 和 H1 标签。

### 2. 德国：Deusu & Fireball
- **现状**：Deusu 曾是本土引擎，现在也主要转向聚合搜索；Fireball 也是类似情况。
- **操作**：
  - 重点优化 **Bing Webmaster Tools**（德国市场 Bing 份额尚可）。
  - **SEO 建议**：确保网站有德语版本，并使用 `hreflang="de"` 标签。

### 3. 西班牙/法国：Lycos & Qwant
- **Qwant (法国/隐私)**：
  - **操作**：Qwant 有自己的爬虫 `Qwantbot`。
  - **验证**：检查 `robots.txt` 是否允许 `Qwantbot`。
  - **提交**：访问 [Qwant Webmaster](https://www.qwant.com/webmaster)（如果有开放入口）或通过 Bing 提交（Qwant 与 Bing 有合作）。
- **Lycos**：
  - **现状**：Lycos 现在更多是一个门户，搜索功能较弱，主要依赖外部索引。

### 4. 意大利：Virgilio
- **现状**：意大利老牌门户，搜索功能已大幅弱化。
- **操作**：确保在 Google Italy (.it) 中有良好的收录即可。

### 5. 印度：TradeIndia (B2B 垂直)
- **性质**：这不是一个通用搜索引擎，而是一个 **B2B 黄页/平台**。
- **操作**：
  - **注册账号**：在 [TradeIndia.com](https://www.tradeindia.com/) 注册供应商账号。
  - **发布产品**：手动上传商业货架、展示柜等产品图片及描述。
  - **外链建设**：在公司简介中留下 `fixr2026.com` 的链接。这是获取印度精准 B2B 流量的最有效方式。

---

## ✅ 统一优化动作（阿杰请执行）

1.  **更新 robots.txt**：
    确保以下爬虫未被阻止：
    ```text
    User-agent: Goo
    User-agent: Infoseek
    User-agent: Qwantbot
    User-agent: Deusu
    Allow: /
    ```

2.  **多语言 hreflang 标签检查**：
    在 `index.html` 的 `<head>` 中确认已包含：
    ```html
    <link rel="alternate" hreflang="ja" href="https://fixr2026.com/ja/" />
    <link rel="alternate" hreflang="de" href="https://fixr2026.com/de/" />
    <link rel="alternate" hreflang="es" href="https://fixr2026.com/es/" />
    <link rel="alternate" hreflang="it" href="https://fixr2026.com/it/" />
    ```

3.  **TradeIndia 注册**：
    - 尝试注册 TradeIndia 账号，如果需要通过企业认证，请告知我提供资料。

---

## 📊 预期效果
通过这些小众引擎和垂直平台的覆盖，我们将能捕捉到那些不使用 Google 但具有强烈本地采购需求的 B2B 客户。
