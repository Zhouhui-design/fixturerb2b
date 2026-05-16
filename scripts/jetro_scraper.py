#!/usr/bin/env python3
"""
JETRO e-Venue 买家采购信息采集脚本
登录 → 浏览案件 → 提取买家信息
"""
import asyncio
import json
import os
from datetime import datetime
from playwright.async_api import async_playwright

# 配置
JETRO_URL = "https://e-venue.jetro.go.jp"
EMAIL = "aardenx@outlook.com"
PASSWORD = "Hui@Trade2026!"
PROXY = {"server": "socks5://127.0.0.1:7890"}
OUTPUT_FILE = "/home/sardenesy/projects/fixturerb2b/jetro_buyers_20260514.json"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            proxy=PROXY,
            args=['--ignore-certificate-errors', '--no-sandbox']
        )
        context = await browser.new_context(
            ignore_https_errors=True,
            viewport={"width": 1280, "height": 900},
            locale="ja-JP"
        )
        page = await context.new_page()
        
        print("=" * 60)
        print(f"[{datetime.now()}] 开始访问 JETRO e-Venue...")
        
        try:
            # Step 1: 访问首页
            await page.goto(JETRO_URL, timeout=30000, wait_until="networkidle")
            await page.wait_for_timeout(3000)
            print(f"当前URL: {page.url}")
            print(f"页面标题: {await page.title()}")
            
            # Step 2: 点击 Login 按钮
            # JETRO e-Venue 使用 Salesforce Experience Cloud
            # Login 按钮通常在右上角或导航栏
            login_selectors = [
                'a[href*="login"]',
                'button:has-text("ログイン")',
                'a:has-text("ログイン")',
                'a:has-text("Login")',
                'button:has-text("Login")',
                '.login-link',
                '[data-id="login"]',
            ]
            
            clicked = False
            for sel in login_selectors:
                try:
                    el = await page.wait_for_selector(sel, timeout=5000)
                    if el:
                        await el.click()
                        clicked = True
                        print(f"点击登录按钮: {sel}")
                        break
                except:
                    continue
            
            if not clicked:
                # 尝试直接导航到登录页
                await page.goto(f"{JETRO_URL}/login", timeout=30000, wait_until="networkidle")
                await page.wait_for_timeout(3000)
            
            print(f"登录页URL: {page.url}")
            
            # Step 3: 处理 SAML SSO 登录
            # 可能会跳转到 auth.jetro.go.jp
            if "auth.jetro.go.jp" in page.url:
                print("进入 JETRO SAML SSO 登录页")
                await page.wait_for_timeout(2000)
                
                # 填写邮箱
                email_selectors = ['input[type="email"]', 'input[name="email"]', 'input[id*="email"]', 'input[name="username"]', '#username', '#email']
                for sel in email_selectors:
                    try:
                        await page.fill(sel, EMAIL, timeout=3000)
                        print(f"填写邮箱: {sel}")
                        break
                    except:
                        continue
                
                # 填写密码
                pwd_selectors = ['input[type="password"]', 'input[name="password"]', '#password']
                for sel in pwd_selectors:
                    try:
                        await page.fill(sel, PASSWORD, timeout=3000)
                        print(f"填写密码: {sel}")
                        break
                    except:
                        continue
                
                # 点击登录提交按钮
                submit_selectors = [
                    'button[type="submit"]',
                    'input[type="submit"]',
                    'button:has-text("ログイン")',
                    'button:has-text("Sign in")',
                    'button:has-text("ログイン")',
                    '#loginButton',
                ]
                for sel in submit_selectors:
                    try:
                        el = await page.wait_for_selector(sel, timeout=3000)
                        if el:
                            await el.click()
                            print(f"点击提交: {sel}")
                            await page.wait_for_timeout(5000)
                            break
                    except:
                        continue
            
            # Step 4: 等待登录完成，回到 e-venue
            await page.wait_for_timeout(5000)
            print(f"登录后URL: {page.url}")
            
            # Step 5: 截图看看当前状态
            await page.screenshot(path="/tmp/jetro_after_login.png", full_page=False)
            print("截图已保存: /tmp/jetro_after_login.png")
            
            # Step 6: 导航到买家/案件页面
            # JETRO e-Venue 通常有 "案件情報"、 "Buyer Information" 等菜单
            # 尝试各种可能的路径
            buyer_nav_selectors = [
                'a:has-text("案件")',
                'a:has-text("Buyer")',
                'a:has-text("バイヤー")',
                'a:has-text("Inquiry")',
                'a:has-text("調達")',
                'a:has-text("案件情報")',
                '[data-label*="案件"]',
                'a[href*="case"]', 'a[href*="buyer"]',
                'a[href*="inquiry"]',
                'a[href*="opportunity"]',
            ]
            
            for sel in buyer_nav_selectors:
                try:
                    el = await page.wait_for_selector(sel, timeout=3000)
                    if el:
                        href = await el.get_attribute('href')
                        text = await el.inner_text()
                        print(f"找到导航: '{text}' -> {href}")
                        await el.click()
                        await page.wait_for_timeout(5000)
                        break
                except:
                    continue
            
            # Step 7: 截图案例列表页
            await page.screenshot(path="/tmp/jetro_buyer_list.png", full_page=True)
            print("案例列表截图: /tmp/jetro_buyer_list.png")
            
            # Step 8: 提取页面内容
            page_content = await page.content()
            page_text = await page.inner_text('body')
            
            # 保存原始内容
            with open("/tmp/jetro_page_content.html", "w") as f:
                f.write(page_content)
            with open("/tmp/jetro_page_text.txt", "w") as f:
                f.write(page_text[:10000])
            
            print(f"页面文本长度: {len(page_text)} 字符")
            print(f"前500字符: {page_text[:500]}")
            
            # Step 9: 尝试提取表格/列表数据
            # 看是否有表格数据
            tables = await page.query_selector_all('table')
            print(f"找到 {len(tables)} 个表格")
            
            buyers_data = []
            
            # 尝试提取列表项
            list_items = await page.query_selector_all('[role="listitem"], .slds-card, .case-item, .buyer-item, article')
            print(f"找到 {len(list_items)} 个列表/卡片项")
            
            for item in list_items[:30]:
                text = await item.inner_text()
                if text.strip():
                    buyers_data.append({"text": text.strip()[:500]})
            
            # 保存结果
            result = {
                "timestamp": str(datetime.now()),
                "url": page.url,
                "title": await page.title(),
                "buyers_count": len(buyers_data),
                "buyers": buyers_data,
                "page_text_preview": page_text[:3000],
                "screenshots": ["/tmp/jetro_after_login.png", "/tmp/jetro_buyer_list.png"]
            }
            
            with open(OUTPUT_FILE, "w") as f:
                json.dump(result, f, ensure_ascii=False, indent=2)
            
            print(f"\n✅ 数据已保存: {OUTPUT_FILE}")
            print(f"提取到 {len(buyers_data)} 条买家/案件信息")
            
        except Exception as e:
            print(f"❌ 错误: {e}")
            import traceback
            traceback.print_exc()
            # 即使出错也截图
            try:
                await page.screenshot(path="/tmp/jetro_error.png")
                print("错误截图: /tmp/jetro_error.png")
            except:
                pass
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
