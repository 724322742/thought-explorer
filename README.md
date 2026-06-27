# Thought Explorer

**城市更新的终点：重建公共生活**  
*Rebuilding Public Life*

交互式滚动叙事 Web App，探索以社区为先的城市更新。

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:3000

## 部署到 Vercel（GitHub 方式）

### 1. 推送到 GitHub

```bash
# 在 GitHub 新建仓库 thought-explorer 后：
git remote add origin https://github.com/你的用户名/thought-explorer.git
git push -u origin main
```

### 2. 连接 Vercel

1. 登录 https://vercel.com
2. **Add New → Project** → 选择仓库
3. Framework 选 **Next.js**，其余默认
4. 点击 **Deploy**

部署完成后获得 `https://xxx.vercel.app` 链接。

## 手机 / 微信访问

| 方式 | 体验 |
|------|------|
| **系统浏览器**（Safari / Chrome） | 最佳，推荐 |
| **微信内打开链接** | 可用，顶部会提示「在浏览器中打开」 |
| **微信收藏 / 发给自己** | 方便随时打开链接 |

微信内浏览技巧：

1. 把 Vercel 链接发到「文件传输助手」或任意聊天
2. 点击链接打开后，点右上角 **··· → 在浏览器中打开**
3. 底部有章节导航栏，左右滑动可快速跳转

## Tech Stack

- Next.js 16 · TypeScript · Tailwind CSS 4
- Framer Motion · React Flow
