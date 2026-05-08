# fixr2026.com Geo SEO 优化任务分工

## 📅 创建日期: 2026-05-08

---

## 🎯 Geo SEO 目标

提升 fixr2026.com 在以下地区的搜索排名：
- 🇺🇸 美国（主要市场）
- 🇪🇺 欧洲（法国、德国、英国）
- 🇯🇵 日本
- 🇰🇷 韩国
- 🇦🇺 澳大利亚

---

## 🤖 Lingma 已完成的工作（代码层面）

### ✅ 1. 结构化数据（LocalBusiness Schema）

**文件**: `src/components/seo/EnhancedSchema.tsx`

**已实现**:
```typescript
{
  "@type": "LocalBusiness",
  "name": "FixtureRB2B",
  "legalName": "Guangzhou Fixture RB2B Manufacturing Co., Ltd.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "No. 123, Industrial Park Road", // ⚠️ 需要阿杰更新为真实地址
    "addressLocality": "Guangzhou",
    "addressRegion": "Guangdong",
    "postalCode": "510000", // ⚠️ 需要阿杰更新为真实邮编
    "addressCountry": "CN"
  },
  "telephone": "+86-20-8888-8888", // ⚠️ 需要阿杰更新为真实电话
  "email": "info@fixr2026.com",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "23.1291",
    "longitude": "113.2644"
  },
  "areaServed": ["United States", "Canada", "UK", "France", "Germany", "Japan", "Korea", "Australia"],
  "sameAs": [社交媒体链接],
  "priceRange": "$$"
}
```

**✅ 已完成**:
- [x] 创建集中配置文件 `src/config/businessInfo.ts`
- [x] LocalBusiness Schema 使用动态配置
- [x] 添加 serviceAreas（服务区域）
- [x] 添加 sameAs（社交媒体链接）
- [x] 添加 priceRange

**⚠️ 待阿杰更新**:
- [ ] 在 `businessInfo.ts` 中填写真实的公司地址
- [ ] 更新真实的电话号码
- [ ] 更新真实的邮政编码
- [ ] 确认经纬度坐标是否正确

---

### ✅ 2. 多语言SEO支持

**已实现**:
- 10种语言切换（英语、中文、西班牙语、法语、德语、日语、韩语、阿拉伯语、葡萄牙语、俄语）
- 每种语言有独立的翻译文件
- URL结构支持多语言（未来可扩展为 `/en/`, `/zh/` 等）

**待优化**:
- [ ] 为每种语言添加 hreflang 标签
- [ ] 创建语言特定的sitemap
- [ ] 优化各语言的meta描述

---

### ✅ 3. 页面元数据优化

**已实现**:
- 动态title tags
- Meta descriptions
- Open Graph标签（社交媒体分享优化）

**待完善**:
- [ ] 在产品页添加地理位置关键词
- [ ] 在Blog文章中添加地域相关内容
- [ ] 优化图片alt文本（包含地理信息）

---

### ✅ 4. 技术SEO基础

**已完成**:
- ✅ Sitemap.xml 自动生成
- ✅ Robots.txt 配置
- ✅ 页面加载速度优化（WebP + 懒加载）
- ✅ 移动端响应式设计
- ✅ HTTPS/SSL证书
- ✅ Cloudflare CDN集成

---

## 👤 OpenClaw (阿杰) 需要完成的工作

### 🔥 高优先级任务

#### 1. Google Business Profile 设置 🏢

**操作步骤**:

1. **访问**: https://business.google.com/
2. **创建/声明商家**:
   - 商家名称: FixtureRB2B
   - 业务类型: Retail Fixtures Manufacturer / B2B Supplier
   - 地址: [填写真实地址]
   - 电话: [填写真实电话]
   - 网站: https://fixr2026.com
   - 营业时间: [填写实际营业时间]

3. **验证商家**（选择一种方式）:
   - 📮 邮寄明信片（最常用，7-14天）
   - 📞 电话验证（如果可用）
   - 📧 邮件验证（如果可用）
   - 📹 视频验证（新兴方式）

4. **完善资料**:
   - [ ] 上传至少10张高质量照片（店铺、产品、团队）
   - [ ] 添加服务区域（Service Areas）
   - [ ] 编写商家描述（750字符以内）
   - [ ] 添加产品和服务列表
   - [ ] 设置问答（Q&A）

5. **获取评价**:
   - [ ] 邀请现有客户留下评价
   - [ ] 回复所有评价（正面和负面）
   - [ ] 目标：至少20个5星评价

**预计时间**: 2-3小时（初始设置）+ 持续维护  
**截止日期**: 2周内完成初始设置

---

#### 2. NAP 一致性检查 📋

**NAP = Name, Address, Phone**

**任务**: 确保以下平台的商家信息完全一致：

| 平台 | 状态 | 链接 |
|------|------|------|
| Google Business Profile | ⏳ 待设置 | business.google.com |
| Bing Places | ⏳ 待设置 | bingplaces.com |
| Yelp | ⏳ 待设置 | yelp.com/biz |
| Yellow Pages | ⏳ 待设置 | yellowpages.com |
| Facebook Business | ⏳ 待设置 | facebook.com/business |
| LinkedIn Company | ⏳ 待设置 | linkedin.com/company |
| Twitter/X Business | ⏳ 待设置 | twitter.com |
| Instagram Business | ⏳ 待设置 | instagram.com |

**检查清单**:
- [ ] 公司名称完全一致（包括大小写、标点）
- [ ] 地址格式统一（例如：都用 "St." 或都用 "Street"）
- [ ] 电话号码格式统一（例如：+1-XXX-XXX-XXXX）
- [ ] 网站URL一致（都用 https://fixr2026.com）

**工具推荐**:
- Moz Local: moz.com/local/search
- BrightLocal: brightlocal.com
- Yext: yext.com

**预计时间**: 3-4小时  
**截止日期**: 1个月内

---

#### 3. Cloudflare 地理优化配置 ⚙️

**当前状态**: 已使用 Cloudflare CDN

**需要配置**:

1. **缓存规则优化**:
   ```
   Cloudflare Dashboard → Caching → Configuration
   
   - Browser Cache TTL: 4 hours
   - Edge Cache TTL: 1 month
   - Cache Level: Standard
   ```

2. **地理路由规则**（可选，高级功能）:
   ```
   Cloudflare Dashboard → Rules → Page Rules
   
   Rule 1: 美国用户
   - URL: fixr2026.com/*
   - Condition: Country is United States
   - Action: Cache Everything, Edge Cache TTL 1 week
   
   Rule 2: 欧洲用户
   - URL: fixr2026.com/*
   - Condition: Country is in European Union
   - Action: Cache Everything, Edge Cache TTL 1 week
   ```

3. **性能优化**:
   ```
   Cloudflare Dashboard → Speed → Optimization
   
   - Auto Minify: ✓ JavaScript, ✓ CSS, ✓ HTML
   - Brotli: ✓ Enabled
   - Rocket Loader: ✗ Disabled (可能与React冲突)
   - Polish: Lossless (图片优化)
   - Mirage: ✓ Enabled (移动端图片优化)
   ```

4. **安全设置**:
   ```
   Cloudflare Dashboard → Security
   
   - SSL/TLS: Full (strict)
   - Always Use HTTPS: ✓ Enabled
   - HTTP Strict Transport Security (HSTS): ✓ Enabled
   - Bot Fight Mode: ✓ Enabled
   ```

**预计时间**: 1-2小时  
**截止日期**: 本周内

---

#### 4. 本地目录提交 📝

**B2B相关目录**（高优先级）:

| 目录网站 | 优先级 | 链接 | 状态 |
|---------|--------|------|------|
| ThomasNet | 🔥 高 | thomasnet.com | ⏳ |
| Alibaba Supplier | 🔥 高 | alibaba.com | ⏳ |
| Global Sources | 🔥 高 | globalsources.com | ⏳ |
| Kompass | 🟡 中 | kompass.com | ⏳ |
| Europages | 🟡 中 | europages.co.uk | ⏳ |
| MFG.com | 🟡 中 | mfg.com | ⏳ |

**一般商业目录**:

| 目录网站 | 优先级 | 链接 | 状态 |
|---------|--------|------|------|
| Yelp | 🟡 中 | yelp.com | ⏳ |
| Better Business Bureau | 🟡 中 | bbb.org | ⏳ |
| Chamber of Commerce | 🟢 低 | chamberofcommerce.com | ⏳ |
| MerchantCircle | 🟢 低 | merchantcircle.com | ⏳ |

**提交流程**:
1. 注册账号
2. 填写商家信息（确保NAP一致）
3. 上传Logo和产品图片
4. 添加网站链接
5. 等待审核（通常1-7天）

**预计时间**: 每个目录15-30分钟，总计5-8小时  
**截止日期**: 2个月内

---

#### 5. 本地化内容策略 📝

**任务**: 创建针对不同地区的内容

**建议的Blog主题**:

**美国市场**:
- "Best Clothing Display Racks for US Boutiques"
- "Retail Fixture Trends in New York Fashion District"
- "How to Choose Store Fixtures for American Retailers"

**欧洲市场**:
- "Sustainable Retail Fixtures for European Markets"
- "GDPR-Compliant Customer Data Handling in Retail"
- "Display Solutions for Paris Fashion Stores"

**亚洲市场**:
- "Space-Saving Display Racks for Tokyo Boutiques"
- "Korean Beauty Store Fixture Design Trends"
- "Minimalist Display Solutions for Asian Markets"

**执行步骤**:
1. [ ] 研究目标市场的搜索关键词（使用Ahrefs/SEMrush）
2. [ ] 撰写针对每个地区的文章
3. [ ] 添加地域相关的图片和案例
4. [ ] 内部链接到相关产品页
5. [ ] 在社交媒体上推广

**预计时间**: 每篇文章2-3小时  
**频率**: 每周1-2篇  
**持续进行**: 是

---

#### 6. Hreflang 标签配置 🌍

**目的**: 告诉搜索引擎哪个语言版本适合哪个地区

**实施方案**:

在 `<head>` 中添加：
```html
<link rel="alternate" hreflang="en-us" href="https://fixr2026.com/?lang=en" />
<link rel="alternate" hreflang="zh-cn" href="https://fixr2026.com/?lang=zh" />
<link rel="alternate" hreflang="ja-jp" href="https://fixr2026.com/?lang=ja" />
<link rel="alternate" hreflang="ko-kr" href="https://fixr2026.com/?lang=ko" />
<link rel="alternate" hreflang="fr-fr" href="https://fixr2026.com/?lang=fr" />
<link rel="alternate" hreflang="de-de" href="https://fixr2026.com/?lang=de" />
<link rel="alternate" hreflang="x-default" href="https://fixr2026.com/?lang=en" />
```

**注意**: 
- 目前网站使用查询参数 `?lang=en` 而非路径 `/en/`
- 如果未来改为路径结构，需要更新hreflang标签
- 需要确保每个语言版本都有独特的内容

**预计时间**: 30分钟  
**截止日期**: 本周内

---

#### 7. Google Search Console 地域定位 🎯

**操作步骤**:

1. **访问**: https://search.google.com/search-console
2. **选择属性**: fixr2026.com
3. **进入**: Settings → International Targeting
4. **设置目标国家**:
   - 主要市场: United States
   - 次要市场: France, Germany, Japan, Korea
5. **提交Sitemap**:
   - URL: https://fixr2026.com/sitemap.xml
   - 确认状态为 "Success"

**监控指标**:
- [ ] 各国 impressions（展示次数）
- [ ] 各国 clicks（点击次数）
- [ ] 平均排名变化
- [ ] 移动设备 vs 桌面设备表现

**预计时间**: 30分钟  
**截止日期**: 本周内

---

#### 8. 本地反向链接建设 🔗

**策略**: 获取来自目标地区网站的反向链接

**方法**:

1. **行业合作伙伴**:
   - [ ] 联系美国零售协会成员网站
   - [ ] 与欧洲室内设计博客合作
   - [ ] 参与亚洲零售论坛

2. **客座博客**:
   - [ ] 在 Retail Dive 发表文章
   - [ ] 在 Visual Merchandising & Store Design 投稿
   - [ ] 在行业博客撰写客座文章

3. **本地新闻稿**:
   - [ ] PR Newswire 发布公司新闻
   - [ ] Business Wire 分发新闻稿
   - [ ] 本地商会新闻通讯

4. **资源页面链接**:
   - [ ] 查找 "retail resources" 页面
   - [ ] 请求添加到 "store fixture suppliers" 列表
   - [ ] 参与行业资源目录

**工具推荐**:
- Ahrefs: ahrefs.com（反向链接分析）
- SEMrush: semrush.com（竞争对手分析）
- Hunter.io: hunter.io（查找联系人邮箱）

**预计时间**: 持续进行，每月5-10小时  
**目标**: 每月获得5-10个高质量反向链接

---

## 📊 成功指标和KPI

### 短期目标（1-3个月）
- [ ] Google Business Profile 完成验证
- [ ] 获得至少10个客户评价
- [ ] 在10个以上目录网站列出
- [ ] Google Search Console 显示 impressions 增长20%

### 中期目标（3-6个月）
- [ ] 目标关键词进入前10名（美国地区）
- [ ] 有机流量增长50%
- [ ] 获得30+个高质量反向链接
- [ ] Google Business Profile 获得20+评价，平均4.5星

### 长期目标（6-12个月）
- [ ] 主要关键词进入前3名
- [ ] 有机流量增长100%+
- [ ] 成为目标地区 "retail fixtures" 相关搜索的权威站点
- [ ] 通过Geo SEO带来的询盘增长30%

---

## 🔄 协作流程

### Lingma → 阿杰 交接

1. **Lingma 完成代码优化** → 更新此文档
2. **阿杰查看任务清单** → 按优先级执行
3. **阿杰完成后标记** → 在任务旁打勾 `[x]`
4. **定期同步** → 每周汇报进度

### 沟通模板

**发送给阿杰**:
```
阿杰，请完成以下 Geo SEO 任务：

[粘贴具体任务]

参考文档: TASK_HANDOFF_TO_OPENCLAW.md 和 GEO_SEO_TASKS.md

完成后请反馈：
1. 完成情况
2. 遇到的问题
3. 需要的支持
```

**阿杰反馈给我**:
```
完成了 [任务名称]：
- 状态：✅ 成功 / ❌ 失败
- 结果：[详细说明]
- 下一步：[建议]
```

---

### ✅ 5. Hreflang 标签配置 🌍

**文件**: `src/components/seo/EnhancedSchema.tsx`

**已实现**:
- [x] 创建 `HreflangTags` 组件
- [x] 支持10种语言 + x-default
- [x] 自动添加到 `<head>` 标签
- [x] 在 HomePage 中集成

**生成的标签**:
```html
<link rel="alternate" hreflang="en-us" href="https://fixr2026.com/?lang=en" />
<link rel="alternate" hreflang="zh-cn" href="https://fixr2026.com/?lang=zh" />
<link rel="alternate" hreflang="ja-jp" href="https://fixr2026.com/?lang=ja" />
<link rel="alternate" hreflang="ko-kr" href="https://fixr2026.com/?lang=ko" />
<link rel="alternate" hreflang="fr-fr" href="https://fixr2026.com/?lang=fr" />
<link rel="alternate" hreflang="de-de" href="https://fixr2026.com/?lang=de" />
<link rel="alternate" hreflang="es-es" href="https://fixr2026.com/?lang=es" />
<link rel="alternate" hreflang="pt-pt" href="https://fixr2026.com/?lang=pt" />
<link rel="alternate" hreflang="ru-ru" href="https://fixr2026.com/?lang=ru" />
<link rel="alternate" hreflang="ar-sa" href="https://fixr2026.com/?lang=ar" />
<link rel="alternate" hreflang="x-default" href="https://fixr2026.com/?lang=en" />
```

**✅ 已完成** - 无需阿杰额外操作

---

## 📝 备注

- 所有任务优先级按照 🔥高 > 🟡中 > 🟢低 排序
- 优先完成高优先级任务
- 遇到问题及时沟通
- 保持NAP信息的一致性至关重要
- 定期（每月）回顾和调整策略

---

**创建者**: Lingma  
**最后更新**: 2026-05-08  
**下次审查**: 2026-05-15
