# 国内 + 微信访问部署指南

本项目已支持**静态导出**，可部署到国内可访问的平台。

## 推荐方案：Gitee Pages（国内 + 微信最稳）

### 1. 注册 Gitee

打开 https://gitee.com 注册（可用手机号）

### 2. 创建仓库

- 新建仓库，名称：`thought-explorer`
- 选 **公开**

### 3. 本地构建并推送 Pages

```bash
cd /Users/zhangzhitong/Desktop/newProject/thought-explorer

# 构建 Gitee 版本（含路径前缀）
npm run deploy:gitee

# 推送 pages 分支到 Gitee
cd .gitee-pages
git init
git add .
git commit -m "Deploy static site"
git branch -M pages
git remote add origin git@gitee.com:你的Gitee用户名/thought-explorer.git
git push -f origin pages
```

> 若 Gitee 还没加 SSH 公钥：设置 → SSH 公钥 → 粘贴 Mac 上的 `~/.ssh/id_ed25519.pub`

### 4. 开启 Gitee Pages

仓库页 → **服务** → **Gitee Pages** → **启动**

部署完成后访问：

```
https://你的Gitee用户名.gitee.io/thought-explorer/
```

**微信内直接打开此链接即可**，无需「在浏览器中打开」。

---

## 备选：Cloudflare Pages（比 Vercel 国内稍好）

1. 注册 https://dash.cloudflare.com
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 选 GitHub 仓库 `724322742/thought-explorer`
4. 构建设置：

| 项 | 值 |
|----|-----|
| Framework | None |
| Build command | `npm run build:static` |
| Output directory | `out` |

5. Deploy 完成后获得 `https://thought-explorer.pages.dev`

---

## 备选：腾讯云 / 阿里云静态托管

将 `out/` 文件夹上传到：

- 腾讯云 COS 静态网站：https://cloud.tencent.com/product/cos
- 阿里云 OSS 静态网站：https://www.aliyun.com/product/oss

绑定域名需 ICP 备案；使用平台默认域名可直接访问。

---

## 本地命令速查

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发 |
| `npm run build:static` | 构建静态站（输出到 `out/`） |
| `npm run deploy:gitee` | 构建 Gitee 专用版本 |

---

## 微信访问提示

- **Gitee Pages**：微信内可直接打开，体验最佳
- **Vercel**：国内 4G 常无法访问，不推荐
- 底部章节导航已适配手机，左右滑动可跳转章节
