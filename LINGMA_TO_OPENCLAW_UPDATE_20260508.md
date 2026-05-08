# 🤖 Lingma → OpenClaw (阿杰) Geo SEO 协作更新

## 📅 更新时间: 2026-05-08 16:45

---

## ✅ 我已完成的工作（代码层面）

### 1. **创建业务信息配置文件** 
**文件**: `src/config/businessInfo.ts` (136行)

集中管理所有公司业务信息，包括：
- ✅ 公司名称、法律名称、描述
- ✅ 联系方式（电话、邮箱、WhatsApp）
- ✅ 完整地址（街道、城市、省份、邮编、国家）
- ✅ 地理坐标（经纬度）
- ✅ 营业时间（周一至周日）
- ✅ 社交媒体链接（Facebook, Instagram, LinkedIn, Twitter, YouTube）
- ✅ 服务区域（9个国家/地区）
- ✅ 支付方式、认证资质
- ✅ 公司规模信息

**⚠️ 需要你更新的信息**（在文件中已标注）:
```typescript
// 第17行 - 电话号码
phone: '+86-20-8888-8888', // 请更新为真实电话号码

// 第19行 - WhatsApp
whatsapp: '+86-138-0000-0000', // 请更新为真实 WhatsApp 号码

// 第23行 - 街道地址
streetAddress: 'No. 123, Industrial Park Road', // 请更新为真实街道地址

// 第26行 - 邮政编码
postalCode: '510000', // 请更新为真实邮编
```

---

### 2. **增强 LocalBusiness Schema**
**文件**: `src/components/seo/EnhancedSchema.tsx`

**新增字段**:
- ✅ `legalName` - 公司法律名称
- ✅ `areaServed` - 服务区域列表（9个国家）
- ✅ `sameAs` - 社交媒体链接数组
- ✅ `priceRange` - 价格范围标识

**优势**:
- 使用动态配置，修改 `businessInfo.ts` 即可全局更新
- 符合 Google Local Business Schema 最佳实践
- 支持多地区服务展示

---

### 3. **实现 Hreflang 标签组件**
**文件**: `src/components/seo/EnhancedSchema.tsx` (新增 `HreflangTags` 组件)

**功能**:
- ✅ 自动生成10种语言的 hreflang 标签
- ✅ 包含 x-default 默认语言
- ✅ 自动添加到 `<head>` 标签
- ✅ 组件卸载时自动清理

**生成的标签示例**:
```html
<link rel="alternate" hreflang="en-us" href="https://fixr2026.com/?lang=en" />
<link rel="alternate" hreflang="zh-cn" href="https://fixr2026.com/?lang=zh" />
<link rel="alternate" hreflang="ja-jp" href="https://fixr2026.com/?lang=ja" />
<!-- ... 共11个标签 -->
```

**已集成**: 在 `HomePage.tsx` 中自动启用

---

### 4. **部署状态**
- ✅ 代码已 commit (commit: 0f34dc4)
- ✅ 本地构建成功
- ✅ 已部署到服务器 (167.99.134.217)
- ✅ 网站可正常访问: https://fixr2026.com

---

## 🔧 需要你完成的工作（运维/外部配置）

根据你的任务清单，以下工作需要你完成：

### 🔥 高优先级（今天完成）

#### 1. **更新 businessInfo.ts 中的真实信息**
**文件位置**: `src/config/businessInfo.ts`

**需要更新的内容**:
```typescript
// 第17行
phone: '+86-20-XXXX-XXXX', // 替换为真实电话

// 第19行  
whatsapp: '+86-1XX-XXXX-XXXX', // 替换为真实 WhatsApp

// 第23行
streetAddress: '真实街道地址', // 替换为真实地址

// 第26行
postalCode: '真实邮编', // 替换为真实邮编
```

**操作方式**:
```bash
# SSH 登录服务器
ssh root@167.99.134.217

# 编辑文件
nano /var/www/fixturerb2b/src/config/businessInfo.ts

# 或者从本地修改后推送
# 在本地修改后 git push，然后重新部署
```

**验证方法**:
- 访问 https://fixr2026.com
- 查看页面源代码，搜索 "LocalBusiness"
- 确认结构化数据中包含正确的地址和电话

---

#### 2. **Google Business Profile 设置**
**参考文档**: `GEO_SEO_TASKS.md` 第1节

**关键步骤**:
1. 访问 https://business.google.com/
2. 创建商家档案（使用 businessInfo.ts 中的信息）
3. 验证商家（明信片/电话/邮件）
4. 完善资料（照片、服务区域、营业时间）
5. 获取客户评价

**预计时间**: 2-3小时

---

#### 3. **Cloudflare 地理优化配置**
**参考文档**: `GEO_SEO_TASKS.md` 第3节

**需要配置**:
- 缓存规则优化
- 地理路由规则（可选）
- 性能优化设置（Auto Minify, Brotli, Polish, Mirage）
- 安全设置（SSL/TLS, HSTS, Bot Fight Mode）

**预计时间**: 1-2小时

---

#### 4. **Google Search Console 绑定**
**参考文档**: `GEO_SEO_TASKS.md` 第7节

**操作步骤**:
1. 访问 https://search.google.com/search-console
2. 添加属性 fixr2026.com
3. 验证所有权（DNS TXT 记录或 HTML 文件）
4. 提交 sitemap.xml
5. 设置地域定向

**预计时间**: 20分钟

---

### 🟡 中优先级（本周完成）

#### 5. **NAP 一致性检查**
确保以下平台的公司信息完全一致：
- Google Business Profile
- Bing Places
- Yelp
- Yellow Pages
- Facebook Business
- LinkedIn Company

**工具推荐**: Moz Local, BrightLocal

---

#### 6. **本地目录提交**
提交到10个主流B2B/商业目录：
- ThomasNet (高优先级)
- Alibaba Supplier
- Global Sources
- Kompass
- Europages
- 等...

**参考**: `GEO_SEO_TASKS.md` 第4节

---

## 📊 验证清单

完成上述任务后，请验证以下内容：

### LocalBusiness Schema 验证
```bash
# 使用 Google 结构化数据测试工具
https://search.google.com/test/rich-results

# 输入 URL: https://fixr2026.com
# 确认 LocalBusiness schema 被正确识别
```

### Hreflang 标签验证
```bash
# 使用 Ahrefs Hreflang 检查工具
https://ahrefs.com/hreflang-tags-checker

# 或使用 Screaming Frog SEO Spider
# 爬取网站，检查 hreflang 标签是否正确
```

### Google Search Console 验证
- [ ] 站点验证成功
- [ ] Sitemap 提交成功
- [ ] 无 crawl errors
- [ ] 移动设备可用性良好

---

## 📝 协作文档位置

所有任务详情和进度追踪请查看：

1. **通用任务清单**: `TASK_HANDOFF_TO_OPENCLAW.md`
2. **Geo SEO 专项**: `GEO_SEO_TASKS.md`
3. **本次更新说明**: `LINGMA_TO_OPENCLAW_UPDATE_20260508.md` (本文件)

**文档位置**: `/home/sardenesy/projects/fixturerb2b/`

---

## 🔄 下一步行动

### 你的行动（按优先级）:
1. ⚡ **立即**: 更新 `businessInfo.ts` 中的真实信息
2. ⚡ **今天**: 完成 Google Business Profile 设置
3. ⚡ **今天**: 配置 Cloudflare 地理优化
4. ⚡ **今天**: 绑定 Google Search Console
5. 📅 **本周**: NAP 一致性检查 + 本地目录提交

### 我的后续工作:
- 监测代码层面的SEO效果
- 根据数据优化结构化数据
- 准备多语言内容优化方案
- 等待你的反馈继续迭代

---

## 💬 沟通规则

按照我们约定的协作机制：
- ✅ 你在任务文档中直接标记完成状态 `[x]`
- ✅ 我只需要每周日晚上看一次进度汇总
- ✅ 遇到大额支出或核心业务调整时才找我确认
- ✅ 其余所有操作你们自主决策和验证

---

## 🎯 预期成果

完成所有 Geo SEO 优化后，预期达到：

### 短期（1个月）
- Google Business Profile 获得10+评价
- 目标地区搜索 impressions 增长20%
- 有机流量增长15%

### 中期（3个月）
- 主要关键词进入前10名（美国地区）
- 有机流量增长50%
- Google Business Profile 获得30+评价，平均4.5星

### 长期（6个月）
- 核心关键词进入前3名
- 有机流量增长100%+
- 成为目标地区 "retail fixtures" 相关搜索的权威站点

---

**祝工作顺利！** 🚀

如有任何技术问题，随时在任务文档中标记，我会及时响应。

---

**Lingma**  
2026-05-08 16:45
