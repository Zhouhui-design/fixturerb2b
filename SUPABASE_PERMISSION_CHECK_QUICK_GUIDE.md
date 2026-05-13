# Supabase 权限检查 - 快速执行指南

## 🎯 目标
检查你的 fixturerb2b 项目是否受 Supabase 2026年5月安全策略变更影响

---

## 📝 步骤 1: 访问 Supabase Dashboard

打开浏览器，访问：
```
https://supabase.com/dashboard/project/yaumblbimxrunltqadsq/sql/new
```

---

## 📝 步骤 2: 执行检查脚本

复制以下 SQL 代码并粘贴到 SQL 编辑器中，然后点击 "Run"：

```sql
-- 快速检查所有表的权限状态
SELECT 
    table_name AS "表名",
    has_table_privilege('authenticated', table_name, 'SELECT') AS "认证用户可读",
    has_table_privilege('authenticated', table_name, 'INSERT') AS "认证用户可写",
    has_table_privilege('anon', table_name, 'SELECT') AS "匿名用户可读"
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

---

## 📊 步骤 3: 解读结果

### ✅ 正常情况（无需操作）
如果看到类似以下结果：

| 表名 | 认证用户可读 | 认证用户可写 | 匿名用户可读 |
|------|-------------|-------------|-------------|
| quote_requests | true | true | true |
| contact_messages | true | true | true |
| translations | true | false | true |

**结论**: ✅ 权限配置正常，无需任何操作

---

### ⚠️ 需要修复的情况
如果看到 `false` 值：

| 表名 | 认证用户可读 | 认证用户可写 | 匿名用户可读 |
|------|-------------|-------------|-------------|
| quote_requests | **false** | false | **false** |
| contact_messages | true | true | true |

**结论**: ⚠️ 需要执行修复脚本

---

## 🔧 步骤 4: 修复权限（如果需要）

如果发现权限缺失，执行以下 SQL：

```sql
-- 修复 quote_requests 表权限
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quote_requests TO authenticated;
GRANT SELECT ON public.quote_requests TO anon;

-- 修复 contact_messages 表权限
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT SELECT ON public.contact_messages TO anon;

-- 修复 translations 表权限
GRANT SELECT ON public.translations TO anon;
GRANT INSERT, UPDATE ON public.translations TO authenticated;
```

执行后再次运行检查脚本确认。

---

## 🎉 完成验证

### 如果结果显示所有权限都是 `true`
✅ **恭喜！** 你的项目配置正确，不受新安全策略影响。

### 如果执行了修复脚本
✅ **完成！** 权限已修复，建议测试前端功能是否正常。

---

## 🧪 可选：测试前端功能

访问以下页面验证功能：

1. **报价请求表单**: https://www.fixturerb2b.top/contact
2. **联系表单**: https://www.fixturerb2b.top/contact
3. **产品页面**: https://www.fixturerb2b.top/products

提交测试数据，确认能成功保存到 Supabase。

---

## 📞 需要帮助？

如果遇到任何问题：
1. 截图保存 SQL 执行结果
2. 记录错误信息
3. 联系项目维护者

---

**预计完成时间**: 5分钟  
**难度级别**: ⭐ 简单
