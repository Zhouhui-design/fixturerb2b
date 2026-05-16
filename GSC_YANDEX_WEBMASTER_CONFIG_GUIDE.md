# Google Search Console & Yandex Webmaster 配置指南

**创建时间**: 2026-05-16  
**网站**: https://fixr2026.com  
**目标**: 监控和优化俄语页面及多语言 SEO

---

## ✅ 已完成的优化

### 1. Sitemap 增强

#### 主 Sitemap (`sitemap.xml`)
- ✅ 添加了所有页面的 hreflang 标签
- ✅ 包含英语和俄语变体
- ✅ 更新了最后修改日期为 2026-05-15
- ✅ 包含以下页面：
  - Homepage (/)
  - Products (/products, /products/1, /products/2, /products/3)
  - Cases (/cases)
  - Services (/services)
  - About (/about)
  - Contact (/contact)
  - Blog (/blog)

#### 俄语专属 Sitemap (`sitemap-ru.xml`)
- ✅ 创建了独立的俄语 sitemap
- ✅ 包含所有俄语页面（9 个 URL）
- ✅ 每个 URL 都有对应的 hreflang 交替链接
- ✅ 优先级设置合理（首页 1.0，产品页 0.8-0.9）

**文件位置**:
- `/var/www/fixr2026.com/sitemap.xml` (8.4 KB)
- `/var/www/fixr2026.com/sitemap-ru.xml` (3.8 KB)

**访问地址**:
- https://fixr2026.com/sitemap.xml
- https://fixr2026.com/sitemap-ru.xml

---

## 📋 GSC 配置步骤

### 1️⃣ 提交 Sitemap

**操作步骤**:
1. 登录 [Google Search Console](https://search.google.com/search-console)
2. 选择属性: `https://fixr2026.com/`
3. 左侧菜单 → **Sitemaps**
4. 在"添加新 sitemap"中输入:
   ```
   sitemap.xml
   ```
5. 点击"提交"
6. 重复步骤 4-5，提交:
   ```
   sitemap-ru.xml
   ```

**预期结果**:
- 状态显示为"成功"
- 发现的 URL 数量应增加（约 20+ 个 URL）

### 2️⃣ 检查覆盖率报告

**操作步骤**:
1. 左侧菜单 → **Pages** (或"索引" → "网页")
2. 查看"已编入索引"的页面数量
3. 点击"查看所有数据"查看详细报告

**关键检查点**:
- ✅ `/ru/*` 路径是否被索引
- ✅ 是否有"已排除"的俄语页面
- ✅ 排除原因是什么（404、重定向、noindex 等）

**常见问题及解决**:
| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 俄语页面未索引 | 爬虫未发现 | 提交 sitemap-ru.xml |
| 重复内容警告 | 缺少 hreflang | 检查 index.html 中的 hreflang 标签 |
| 404 错误 | 路由配置问题 | 检查 Nginx try_files 配置 |

### 3️⃣ 验证 Hreflang 标签

**操作步骤**:
1. 左侧菜单 → **Settings** (设置)
2. 点击 **International targeting** (国际定位)
3. 查看"Language"标签页

**手动验证方法**:
使用在线工具检查 hreflang 是否正确：
- [TechnoSEO Hreflang Checker](https://technicalseo.com/tools/hreflang-tags/)
- [Sistrix Hreflang Validator](https://www.sistrix.com/hreflang-validator/)

**输入 URL**:
```
https://fixr2026.com/
https://fixr2026.com/ru
```

**预期结果**:
- 所有 10 种语言的 hreflang 标签都被识别
- 没有错误或警告
- x-default 指向英文首页

### 4️⃣ 关键词排名监控

**操作步骤**:
1. 左侧菜单 → **Performance** (效果)
2. 点击"Search results"
3. 设置日期范围（建议最近 28 天）

**过滤俄语查询**:
1. 点击"+ New" → "Query"
2. 输入俄语关键词，例如:
   - `торговое оборудование` (商业设备)
   - `витрины для магазинов` (商店展示柜)
   - `мебель для магазинов` (商店家具)

**监控指标**:
- **Impressions** (展示次数): 俄语查询的曝光量
- **Clicks** (点击次数): 来自俄罗斯的点击
- **CTR** (点击率): 应该 > 1%
- **Average position** (平均排名): 目标前 10 名

**地区过滤**:
1. 点击"+ New" → "Country"
2. 选择 "Russia"
3. 观察俄罗斯地区的表现

### 5️⃣ 移动端可用性测试

**操作步骤**:
1. 左侧菜单 → **Experience** (体验)
2. 点击 **Mobile Usability** (移动设备易用性)
3. 查看是否有错误

**常见错误及修复**:
| 错误类型 | 影响 | 修复方法 |
|---------|------|---------|
| Text too small | 用户体验差 | 增加字体大小至 16px+ |
| Clickable elements too close | 误触 | 增加按钮间距至 48px |
| Content wider than screen | 横向滚动 | 使用响应式设计 |
| Viewport not set | 缩放问题 | 添加 viewport meta 标签 |

**测试特定页面**:
使用 [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly):
```
https://fixr2026.com/ru
https://fixr2026.com/ru/products
https://fixr2026.com/ru/about
```

---

## 🎯 Yandex Webmaster 配置步骤

### 1️⃣ 添加网站

**操作步骤**:
1. 登录 [Yandex Webmaster](https://webmaster.yandex.ru/)
2. 点击右上角"+ Add site"
3. 输入: `https://fixr2026.com/`
4. 选择验证方法

### 2️⃣ 验证网站所有权

**推荐方法: HTML 文件验证**

1. 下载验证文件（例如: `yandex_xxxxxx.html`）
2. 上传到服务器:
   ```bash
   scp yandex_xxxxxx.html root@167.99.134.217:/var/www/fixr2026.com/
   ```
3. 点击"Check"按钮

**替代方法: Meta 标签验证**

在 `index.html` 的 `<head>` 中添加:
```html
<meta name="yandex-verification" content="your_verification_code" />
```

### 3️⃣ 提交 Sitemap

**操作步骤**:
1. 左侧菜单 → **Indexing** → **Sitemap files**
2. 点击"Add sitemap"
3. 输入:
   ```
   https://fixr2026.com/sitemap.xml
   ```
4. 点击"Add"
5. 重复步骤，添加:
   ```
   https://fixr2026.com/sitemap-ru.xml
   ```

### 4️⃣ 检查索引状态

**操作步骤**:
1. 左侧菜单 → **Indexing** → **Indexed pages**
2. 查看已索引的页面数量
3. 筛选 `/ru/*` 路径

**关键指标**:
- 总索引页面数
- 俄语页面索引数
- 索引速度（每天新增页面）

### 5️⃣ 监控搜索查询

**操作步骤**:
1. 左侧菜单 → **Search queries**
2. 查看热门查询
3. 过滤俄语查询

**优化建议**:
- 找出高展示低点击的关键词
- 优化这些页面的 title 和 description
- 添加更多相关内容

---

## 🔧 自动化监控脚本

### Sitemap 健康检查脚本

已创建脚本: `scripts/check-sitemap.sh`

**使用方法**:
```bash
chmod +x scripts/check-sitemap.sh
./scripts/check-sitemap.sh
cat logs/sitemap-check.log
```

**功能**:
- 检查 sitemap 是否可访问（HTTP 200）
- 统计 URL 数量
- 验证 XML 格式

**设置定时任务**（可选）:
```bash
crontab -e
# 每天凌晨 2 点检查
0 2 * * * /home/sardenesy/projects/fixturerb2b/scripts/check-sitemap.sh
```

---

## 📊 监控清单

### 每周检查
- [ ] GSC 覆盖率报告 - 检查新索引的俄语页面
- [ ] GSC Performance - 监控俄语关键词排名
- [ ] Yandex Webmaster - 检查索引状态
- [ ] Yandex Metrica - 查看俄语页面访问量

### 每月检查
- [ ] 更新 sitemap 中的 lastmod 日期
- [ ] 检查 hreflang 标签是否有错误
- [ ] 分析俄语关键词表现，调整 SEO 策略
- [ ] 检查移动端可用性问题

### 每季度检查
- [ ] 审查俄语页面内容质量
- [ ] 研究新的俄语关键词机会
- [ ] 对比竞争对手的俄语 SEO 策略
- [ ] 优化俄语页面的加载速度

---

## 🚀 下一步行动

### 立即执行（今天）
1. ✅ Sitemap 已创建并部署
2. ⏳ 在 GSC 中提交 sitemap.xml 和 sitemap-ru.xml
3. ⏳ 在 Yandex Webmaster 中验证网站并提交 sitemap

### 本周内
4. 检查 GSC 覆盖率报告，确认俄语页面被索引
5. 使用 Mobile-Friendly Test 测试俄语页面
6. 设置 Yandex Metrica 目标跟踪

### 本月内
7. 监控俄语关键词排名变化
8. 根据数据优化俄语页面内容
9. 创建俄语博客文章，提升 SEO

---

## 📞 技术支持

如遇到问题，请检查：
1. Nginx 配置是否正确（try_files 指令）
2. Cloudflare 缓存是否清除
3. DNS 解析是否正常
4. SSL 证书是否有效

**相关文档**:
- [RUSSIAN_LOCALE_OPTIMIZATION_COMPLETE.md](./RUSSIAN_LOCALE_OPTIMIZATION_COMPLETE.md)
- [YANDEX_METRICA_VERIFICATION_REPORT.md](./YANDEX_METRICA_VERIFICATION_REPORT.md)
