# fixr2026.com 项目协作任务清单

## 📅 最后更新: 2026-05-07

---

## ✅ Lingma 已完成的工作

### 第一阶段：性能优化
- [x] 图片 WebP 批量转换（210张，节省68.7%空间）
- [x] LazyImage 懒加载组件
- [x] HeroSection 优化

### 第二阶段：SEO + UX + 转化
- [x] 结构化数据（8种 Schema）
- [x] 骨架屏和加载动画
- [x] 增强 CTA 按钮

### 第三阶段：内容 + 社交 + 移动端 + 分析
- [x] Blog 系统（列表页 + 详情页）
- [x] 客户评价展示组件
- [x] 移动端底部 Tab 导航
- [x] GA4 事件追踪组件

**总计**: 11个新组件，约1,941行代码  
**部署状态**: ✅ 已部署到 167.99.134.217

---

## 🔄 需要 OpenClaw (阿杰) 完成的任务

### 高优先级

#### 1. GA4 配置 🔧
**任务描述**:
- 登录 Google Analytics (analytics.google.com)
- 创建 Property（如果还没有）
- 获取 Measurement ID (格式: G-XXXXXXXXXX)
- 添加到服务器环境变量

**操作步骤**:
```bash
# 1. SSH 登录服务器
ssh root@167.99.134.217

# 2. 编辑 .env 文件
nano /var/www/fixturerb2b/.env

# 3. 添加以下行
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# 4. 保存并退出 (Ctrl+X, Y, Enter)

# 5. 重新构建和部署
cd /var/www/fixturerb2b
npm run build
# 或者从本地推送最新代码
```

**验证方法**:
- 打开 GA4 Realtime 报告
- 访问 https://fixr2026.com
- 确认 Realtime 显示活跃用户

**预计时间**: 15分钟  
**截止日期**: 尽快

---

#### 2. SSL 证书检查 🔒
**任务描述**:
检查 Let's Encrypt 证书状态，确保证书有效

**操作步骤**:
```bash
# 检查证书状态
sudo certbot certificates

# 如果即将过期，续期
sudo certbot renew

# 检查 Nginx 配置
sudo nginx -t
sudo systemctl reload nginx
```

**验证方法**:
- 访问 https://fixr2026.com
- 点击浏览器锁图标查看证书详情
- 确认证书有效期 > 30天

**预计时间**: 10分钟  
**截止日期**: 本周内

---

### 中优先级

#### 3. Blog 内容填充 📝
**任务描述**:
将示例文章替换为真实的行业内容

**需要准备的素材**:
- [ ] 6-10篇零售 fixture 相关文章
- [ ] 每篇文章配图（WebP格式，800x600px）
- [ ] 作者信息（姓名、职位、公司）
- [ ] SEO关键词研究

**内容主题建议**:
1. "How to Choose Display Racks for Boutique Stores"
2. "2026 Retail Design Trends: What's Hot"
3. "Maximizing Small Retail Spaces: A Complete Guide"
4. "Sustainable Materials in Store Fixtures"
5. "Case Study: Zara's Window Display Strategy"
6. "Color Psychology in Retail Environments"

**操作步骤**:
1. 准备文章内容（Markdown格式）
2. 创建图片并转换为 WebP
3. 更新 `src/pages/BlogPage.tsx` 中的数据
4. 提交 Git 并部署

**预计时间**: 2-3小时  
**截止日期**: 2周内

---

#### 4. 客户评价数据收集 ⭐
**任务描述**:
收集真实客户评价替换示例数据

**需要收集的信息**:
- [ ] 客户姓名
- [ ] 公司名称
- [ ] 职位
- [ ] 评价内容（100-200字）
- [ ] 评分（1-5星）
- [ ] 客户头像（可选）
- [ ] 所在城市/国家

**联系模板**:
```
Subject: Request for Testimonial - FixtureRB2B

Dear [Customer Name],

We hope you're enjoying your retail fixtures! 

Would you be willing to share a brief testimonial about your experience 
working with FixtureRB2B? Your feedback helps other retailers make 
informed decisions.

If yes, please reply with:
- Your name and company
- A short paragraph about your experience
- Rating (1-5 stars)
- Optional: A photo of your store

Thank you for your support!

Best regards,
FixtureRB2B Team
```

**目标数量**: 至少6个真实评价  
**预计时间**: 1-2周（等待回复）  
**截止日期**: 1个月内

---

#### 5. 服务器监控设置 📊
**任务描述**:
建立基础监控系统

**推荐工具**:
1. **UptimeRobot** (免费)
   - 每5分钟检查网站可用性
   - 宕机时邮件/短信通知
   - 网址: uptimerobot.com

2. **Google Search Console**
   - 监控搜索排名
   - 索引状态
   - 移动友好性

3. **Google PageSpeed Insights**
   - 定期性能测试
   - Lighthouse 评分追踪

**设置步骤**:
```bash
# 1. 注册 UptimeRobot
# 2. 添加监控 URL: https://fixr2026.com
# 3. 配置通知方式（邮箱/手机）

# 4. 验证 Google Search Console
# 5. 提交 sitemap.xml
```

**预计时间**: 30分钟  
**截止日期**: 本周内

---

### 低优先级

#### 6. 备份策略验证 💾
**任务描述**:
确认数据备份正常运行

**检查清单**:
- [ ] 数据库自动备份（Supabase 自带）
- [ ] 服务器文件备份（Nginx配置、SSL证书等）
- [ ] Git 仓库备份（GitHub）
- [ ] 定期恢复测试（每季度）

**建议脚本**:
```bash
#!/bin/bash
# backup.sh - 每周自动备份

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backup/fixturerb2b_$DATE"

# 备份 Nginx 配置
mkdir -p $BACKUP_DIR/nginx
cp -r /etc/nginx/sites-available $BACKUP_DIR/nginx/
cp -r /etc/nginx/sites-enabled $BACKUP_DIR/nginx/

# 备份 SSL 证书
mkdir -p $BACKUP_DIR/ssl
cp -r /etc/letsencrypt/live/fixr2026.com $BACKUP_DIR/ssl/

# 压缩备份
tar -czf $BACKUP_DIR.tar.gz $BACKUP_DIR
rm -rf $BACKUP_DIR

# 保留最近4周的备份
find /backup -name "fixturerb2b_*.tar.gz" -mtime +28 -delete

echo "Backup completed: $BACKUP_DIR.tar.gz"
```

**设置 cron job**:
```bash
# 每周日凌晨2点执行
0 2 * * 0 /path/to/backup.sh >> /var/log/backup.log 2>&1
```

**预计时间**: 1小时  
**截止日期**: 本月内

---

#### 7. 性能优化持续监控 📈
**任务描述**:
定期检查和优化性能

**月度检查清单**:
- [ ] 运行 Lighthouse 审计
- [ ] 检查 Core Web Vitals
- [ ] 分析 GA4 数据（跳出率、停留时间）
- [ ] 清理未使用的图片/文件
- [ ] 更新依赖包（npm outdated）

**自动化脚本**:
```bash
#!/bin/bash
# performance-check.sh

echo "Running Lighthouse audit..."
npx lighthouse https://fixr2026.com \
  --output=html \
  --output-path=./lighthouse-report.html \
  --chrome-flags="--headless"

echo "Report saved to lighthouse-report.html"
```

**预计时间**: 每月30分钟  
**频率**: 每月一次

---

## 📞 协作流程

### Lingma → 阿杰 任务传递

1. **Lingma 生成任务** → 更新此文档
2. **你（用户）审阅** → 确认任务合理性
3. **转发给阿杰** → 复制相关任务段落
4. **阿杰执行** → 完成并反馈
5. **你告诉我结果** → 我更新文档状态

### 快速沟通模板

**发送给阿杰**:
```
阿杰，请完成以下任务：

[粘贴任务描述]

完成后请反馈：
1. 是否成功完成
2. 遇到的任何问题
3. 需要的额外资源
```

**反馈给我**:
```
阿杰完成了 [任务名称]：
- 结果：[成功/失败]
- 问题：[如果有]
- 下一步：[建议]
```

---

## 🎯 近期目标（未来2周）

| 任务 | 负责人 | 状态 | 截止日期 |
|------|--------|------|----------|
| GA4 配置 | 阿杰 | ⏳ 待开始 | 2026-05-10 |
| SSL 检查 | 阿杰 | ⏳ 待开始 | 2026-05-10 |
| 监控设置 | 阿杰 | ⏳ 待开始 | 2026-05-12 |
| Blog 内容准备 | 阿杰 | ⏳ 待开始 | 2026-05-20 |
| 客户评价收集 | 阿杰 | ⏳ 待开始 | 2026-06-07 |

---

## 📝 备注

- 所有任务完成后，请在此文档中标记 `[x]`
- 遇到问题及时沟通，不要独自纠结
- 优先处理高优先级任务
- 保持 Git commit 信息清晰

---

**最后更新**: 2026-05-07 by Lingma  
**下次检查**: 2026-05-14
