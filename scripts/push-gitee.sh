#!/bin/bash
# Push static site to Gitee Pages
# Usage: ./scripts/push-gitee.sh 你的Gitee用户名

set -e

GITEE_USER="${1:-}"
REPO="thought-explorer"

if [ -z "$GITEE_USER" ]; then
  echo "用法: ./scripts/push-gitee.sh 你的Gitee用户名"
  exit 1
fi

cd "$(dirname "$0")/.."

echo "📦 Building for Gitee Pages..."
npm run deploy:gitee

cd .gitee-pages

if [ ! -d .git ]; then
  git init
  git checkout -b pages 2>/dev/null || git branch -M pages
fi

git add .
git diff --staged --quiet || git commit -m "Deploy $(date +%Y-%m-%d_%H:%M)"

REMOTE="git@gitee.com:${GITEE_USER}/${REPO}.git"

if git remote get-url origin &>/dev/null; then
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

echo "🚀 Pushing to Gitee..."
git push -f origin pages

echo ""
echo "✅ 推送完成！"
echo "请在 Gitee 仓库开启 Pages：服务 → Gitee Pages → 启动"
echo "访问地址：https://${GITEE_USER}.gitee.io/${REPO}/"
