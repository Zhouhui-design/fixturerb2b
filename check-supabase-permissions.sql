-- =====================================================
-- Supabase 表权限检查脚本
-- 用于检查 public schema 中的表是否正确配置了 API 访问权限
-- 
-- 执行方式：
-- 1. 访问 https://supabase.com/dashboard/project/yaumblbimxrunltqadsq/sql/new
-- 2. 复制此脚本内容并执行
-- =====================================================

-- 1. 查看所有表的当前权限状态
SELECT 
    table_name AS "表名",
    has_table_privilege('authenticated', table_name, 'SELECT') AS "认证用户可读",
    has_table_privilege('authenticated', table_name, 'INSERT') AS "认证用户可写",
    has_table_privilege('authenticated', table_name, 'UPDATE') AS "认证用户可更新",
    has_table_privilege('authenticated', table_name, 'DELETE') AS "认证用户可删除",
    has_table_privilege('anon', table_name, 'SELECT') AS "匿名用户可读",
    has_table_privilege('anon', table_name, 'INSERT') AS "匿名用户可写"
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- 2. 检查是否有表缺少必要的权限（需要修复的表）
SELECT 
    table_name AS "需要修复的表",
    CASE 
        WHEN NOT has_table_privilege('authenticated', table_name, 'SELECT') THEN '❌ 缺少 SELECT 权限'
        ELSE '✅ SELECT 权限正常'
    END AS "认证用户读取权限",
    CASE 
        WHEN NOT has_table_privilege('anon', table_name, 'SELECT') THEN '⚠️ 匿名用户无法读取'
        ELSE '✅ 匿名读取权限正常'
    END AS "匿名用户读取权限"
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
  AND (
    NOT has_table_privilege('authenticated', table_name, 'SELECT')
    OR NOT has_table_privilege('anon', table_name, 'SELECT')
  )
ORDER BY table_name;

-- 3. 查看 RLS (Row Level Security) 策略状态
SELECT 
    schemaname AS "Schema",
    tablename AS "表名",
    policyname AS "策略名称",
    permissive AS "权限类型",
    roles AS "适用角色",
    cmd AS "命令类型",
    qual AS "条件表达式"
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 4. 检查哪些表启用了 RLS
SELECT 
    schemaname AS "Schema",
    tablename AS "表名",
    rowsecurity AS "RLS已启用"
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- =====================================================
-- 如果需要修复权限，可以执行以下脚本（根据实际情况调整）
-- =====================================================

/*
-- 示例：为 quote_requests 表授予权限
GRANT SELECT ON public.quote_requests TO authenticated;
GRANT INSERT ON public.quote_requests TO authenticated;
GRANT UPDATE ON public.quote_requests TO authenticated;
GRANT DELETE ON public.quote_requests TO authenticated;

-- 如果允许未登录用户访问（如公开的产品列表）
GRANT SELECT ON public.products TO anon;

-- 启用 RLS（推荐用于敏感数据）
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

-- 创建 RLS 策略示例
CREATE POLICY "Users can view their own quotes"
ON public.quote_requests
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own quotes"
ON public.quote_requests
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
*/

-- =====================================================
-- 检查项目创建时间（判断是否受新安全策略影响）
-- =====================================================

SELECT 
    created_at AS "项目创建时间",
    CASE 
        WHEN created_at < '2026-04-28'::timestamp THEN '✅ 旧项目，不受新策略影响'
        ELSE '⚠️ 新项目，需要手动配置表权限'
    END AS "安全策略状态"
FROM (
    SELECT MIN(created_at) as created_at
    FROM information_schema.tables
    WHERE table_schema = 'public'
) subquery;
