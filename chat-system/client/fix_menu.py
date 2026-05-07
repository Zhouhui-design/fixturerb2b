#!/usr/bin/env python3
import sys

with open('/home/sardenesy/projects/fixturerb2b/chat-system/client/app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 找到所有空的菜单按钮并添加⋮符号
# 模式：showFileMessageMenu(...)"></div>
old_pattern1 = """showFileMessageMenu(event, '${msg.id || ''}', '${fileName}')"></div>"""
new_pattern1 = """showFileMessageMenu(event, '${msg.id || ''}', '${fileName}')">⋮</div>"""

count = content.count(old_pattern1)
print(f"Found {count} empty menu buttons")

content = content.replace(old_pattern1, new_pattern1)

with open('/home/sardenesy/projects/fixturerb2b/chat-system/client/app.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed all empty menu buttons")
