#!/bin/bash
# ============================================
# 一键部署：打包 + 上传到阿里云服务器
# 用法：./deploy.sh
# ============================================

set -e

# ========== 配置（改这里就行） ==========
SERVER="lee-code.cn"
PORT=22
USER="Administrator"
REMOTE_DIR="C:/www/lee-code"
LOCAL_DIST="./dist"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo ""
echo "========================================="
echo "  🚀 部署到 $SERVER"
echo "========================================="

# Step 1: 打包
echo ""
echo -e "${YELLOW}[1/2] 构建项目...${NC}"
npm run build
echo -e "${GREEN}✓ 构建完成${NC}"

# Step 2: 一次性上传整个 dist 目录（只输一次密码）
echo ""
echo -e "${YELLOW}[2/2] 上传到服务器...${NC}"
echo "  目标: $USER@$SERVER:$REMOTE_DIR/"
echo "  (输入一次密码即可)"
echo ""

scp -r -P $PORT "$LOCAL_DIST"/* "$USER@$SERVER:$REMOTE_DIR/"

echo ""
echo "========================================="
echo -e "${GREEN}  🎉 部署完成！${NC}"
echo "  https://lee-code.cn"
echo "========================================="
