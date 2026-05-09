#!/bin/bash

# Live Chat 系统部署脚本
# 用途: 将优化后的前端代码部署到生产环境

set -e  # 遇到错误立即退出

echo "=========================================="
echo "🚀 Live Chat 系统部署脚本"
echo "=========================================="
echo ""

# 配置变量
PROJECT_DIR="/home/sardenesy/projects/fixturerb2b"
DEPLOY_DIR="/var/www/fixturerb2b"
BACKUP_DIR="/var/www/fixturerb2b.backup.$(date +%Y%m%d_%H%M%S)"

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查是否在项目目录
if [ ! -d "$PROJECT_DIR/dist" ]; then
    echo -e "${RED}❌ 错误: 找不到 dist 目录${NC}"
    echo "请先运行: npm run build"
    exit 1
fi

echo -e "${YELLOW}📋 部署信息:${NC}"
echo "  项目目录: $PROJECT_DIR"
echo "  部署目录: $DEPLOY_DIR"
echo "  备份目录: $BACKUP_DIR"
echo ""

# 确认部署
read -p "是否继续部署？(y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}⚠️  部署已取消${NC}"
    exit 0
fi

echo ""
echo -e "${YELLOW}📦 Step 1: 备份当前版本...${NC}"
if [ -d "$DEPLOY_DIR" ]; then
    sudo cp -r "$DEPLOY_DIR" "$BACKUP_DIR"
    echo -e "${GREEN}✅ 备份完成: $BACKUP_DIR${NC}"
else
    echo -e "${YELLOW}⚠️  部署目录不存在，跳过备份${NC}"
fi

echo ""
echo -e "${YELLOW}🗑️  Step 2: 清理旧文件...${NC}"
sudo rm -rf ${DEPLOY_DIR:?}/*
echo -e "${GREEN}✅ 清理完成${NC}"

echo ""
echo -e "${YELLOW}📤 Step 3: 复制新文件...${NC}"
sudo cp -r "$PROJECT_DIR/dist/"* "$DEPLOY_DIR/"
echo -e "${GREEN}✅ 复制完成${NC}"

echo ""
echo -e "${YELLOW}🔧 Step 4: 设置权限...${NC}"
sudo chown -R www-data:www-data "$DEPLOY_DIR"
sudo chmod -R 755 "$DEPLOY_DIR"
echo -e "${GREEN}✅ 权限设置完成${NC}"

echo ""
echo -e "${YELLOW}🔄 Step 5: 重载 Nginx...${NC}"
sudo nginx -t && sudo systemctl reload nginx
echo -e "${GREEN}✅ Nginx 重载完成${NC}"

echo ""
echo -e "${GREEN}=========================================="
echo "🎉 部署成功！"
echo "==========================================${NC}"
echo ""
echo -e "${YELLOW}📊 部署统计:${NC}"
echo "  文件大小: $(du -sh $DEPLOY_DIR | cut -f1)"
echo "  文件数量: $(find $DEPLOY_DIR -type f | wc -l)"
echo ""
echo -e "${YELLOW}🔗 访问地址:${NC}"
echo "  主站: https://fixr2026.com"
echo "  Chat System: https://chat.fixturerb2b.top"
echo ""
echo -e "${YELLOW}📝 下一步:${NC}"
echo "  1. 清除浏览器缓存（Ctrl+Shift+Delete）"
echo "  2. 测试所有功能"
echo "  3. 检查管理员后台是否收到消息"
echo ""
echo -e "${YELLOW}💡 如需回滚:${NC}"
echo "  sudo rm -rf $DEPLOY_DIR"
echo "  sudo cp -r $BACKUP_DIR $DEPLOY_DIR"
echo "  sudo systemctl reload nginx"
echo ""
