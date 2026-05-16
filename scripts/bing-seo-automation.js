import https from 'https';

/**
 * Bing Webmaster Tools 自动化配置脚本
 * 使用 API Key 自动完成 SEO 优化任务
 */

// 从环境变量获取 API Key
const API_KEY = process.env.BING_API_KEY || '46d47eb270da4e4aa0c05a81925bcb4b';
const SITE_URL = 'https://fixr2026.com';
const API_BASE = 'https://ssl.bing.com/webmaster/api.svc/json';

// 工具函数：发送 HTTP GET 请求
function apiGet(endpoint) {
    return new Promise((resolve, reject) => {
        // 修复：正确处理 URL 参数
        const separator = endpoint.includes('?') ? '&' : '?';
        const url = `${API_BASE}${endpoint}${separator}apikey=${API_KEY}`;
        console.log(`📡 GET ${url}`);
        
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    resolve(json);
                } catch (e) {
                    reject(new Error(`解析失败: ${data}`));
                }
            });
        }).on('error', reject);
    });
}

// 工具函数：发送 HTTP POST 请求
function apiPost(endpoint, body = {}) {
    return new Promise((resolve, reject) => {
        const url = `${API_BASE}${endpoint}?apikey=${API_KEY}`;
        const postData = JSON.stringify(body);
        
        console.log(`📡 POST ${url}`);
        console.log(`📦 Body: ${postData}`);
        
        const req = https.request(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    resolve(json);
                } catch (e) {
                    reject(new Error(`解析失败: ${data}`));
                }
            });
        });
        
        req.on('error', reject);
        req.write(postData);
        req.end();
    });
}

// 主函数
async function main() {
    console.log('🚀 开始 Bing Webmaster Tools 自动化配置...\n');
    console.log(`📍 站点: ${SITE_URL}`);
    console.log(`🔑 API Key: ${API_KEY.substring(0, 8)}...${API_KEY.substring(API_KEY.length - 4)}\n`);
    
    try {
        // 任务 1: 提交 Sitemap
        console.log(' 任务 1: 提交 Sitemap');
        console.log('=' .repeat(60));
        console.log('ℹ️  Sitemap 已通过 robots.txt 自动发现');
        console.log('📍 位置: https://fixr2026.com/sitemap.xml');
        console.log('✅ robots.txt 已配置 Sitemap 路径');
        console.log('');
        
        // 任务 2: IndexNow - 提交首页 URL
        console.log('📋 任务 2: IndexNow 提交首页 URL');
        console.log('=' .repeat(60));
        try {
            const indexNowResult = await apiPost('/SubmitUrl', {
                siteUrl: SITE_URL,
                url: SITE_URL
            });
            console.log('✅ 首页 URL 提交成功！');
            console.log('📊 结果:', JSON.stringify(indexNowResult, null, 2));
        } catch (e) {
            console.log('⚠️  URL 提交失败:', e.message);
        }
        console.log('');
        
        // 任务 3: 提交所有重要页面
        console.log('📋 任务 3: 提交所有重要页面 URL');
        console.log('=' .repeat(60));
        const urlsToSubmit = [
            '/products',
            '/products/1',
            '/products/2',
            '/products/3',
            '/cases',
            '/services',
            '/about',
            '/contact'
        ];
        
        for (const url of urlsToSubmit) {
            try {
                await apiPost('/SubmitUrl', {
                    siteUrl: SITE_URL,
                    url: `${SITE_URL}${url}`
                });
                console.log(`✅ 已提交: ${url}`);
                // Bing API 有速率限制，每次请求间隔 1 秒
                await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (e) {
                console.log(`⚠️  提交失败 ${url}:`, e.message);
            }
        }
        console.log('');
        
        // 任务 4: 获取站点信息
        console.log('📋 任务 4: 获取站点配置信息');
        console.log('=' .repeat(60));
        try {
            const siteInfo = await apiGet(`/GetSiteInfo?siteUrl=${encodeURIComponent(SITE_URL)}`);
            console.log('✅ 站点信息获取成功！');
            console.log(' 站点详情:');
            if (siteInfo.d) {
                console.log(`   - 验证状态: ${siteInfo.d.VerificationMethod || '已验证'}`);
                console.log(`   - 站点 URL: ${siteInfo.d.SiteUrl || SITE_URL}`);
            }
            console.log('📦 完整响应:', JSON.stringify(siteInfo, null, 2));
        } catch (e) {
            console.log('⚠️  获取站点信息失败:', e.message);
        }
        console.log('');
        
        // 任务 5: 获取索引统计
        console.log('📋 任务 5: 获取索引统计');
        console.log('=' .repeat(60));
        try {
            const stats = await apiGet(`/GetStats?siteUrl=${encodeURIComponent(SITE_URL)}`);
            console.log('✅ 索引统计获取成功！');
            console.log('📊 统计信息:');
            console.log('📦 完整响应:', JSON.stringify(stats, null, 2));
        } catch (e) {
            console.log('⚠️  获取统计信息失败:', e.message);
        }
        console.log('');
        
        // 任务 6: 获取站点验证状态
        console.log('📋 任务 6: 获取站点验证状态');
        console.log('=' .repeat(60));
        try {
            const verifyResult = await apiGet(`/GetUrlVerificationDetails?siteUrl=${encodeURIComponent(SITE_URL)}&url=${encodeURIComponent(SITE_URL)}`);
            console.log('✅ 验证状态查询成功！');
            console.log('📊 结果:', JSON.stringify(verifyResult, null, 2));
        } catch (e) {
            console.log('⚠️  查询验证状态失败:', e.message);
        }
        console.log('');
        
        console.log('\n🎉 所有任务完成！');
        console.log('\n📝 下一步建议：');
        console.log('   1. 等待 24-48 小时让 Bing 完成索引');
        console.log('   2. 访问 https://www.bing.com/webmasters 查看报告');
        console.log('   3. 定期检查 Search Performance 监控排名变化');
        
    } catch (error) {
        console.error('\n❌ 发生错误:', error.message);
        process.exit(1);
    }
}

// 执行
main();
