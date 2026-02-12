# 马年求签网站 - 公网部署指南

本项目是纯静态网站，可以免费部署到多个平台，24小时在线，无需个人电脑运行。

## 推荐平台（按简单程度排序）

### 1. GitHub Pages ⭐ 最推荐

**优点：**
- 完全免费
- 自动HTTPS
- 稳定可靠
- 支持自定义域名

**部署步骤：**

```bash
# 1. 初始化Git仓库
cd /Users/zhaochenwei/Documents/Code/PYTHON/luck
git init
git add .
git commit -m "Initial commit"

# 2. 创建GitHub仓库（去github.com/new创建）
# 仓库名建议: luck-divination 或 yourusername.github.io

# 3. 关联远程仓库
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main

# 4. 启用GitHub Pages
# 去仓库 Settings -> Pages -> Source 选择 main分支 -> Save
# 几分钟后，你的网站会发布在：https://你的用户名.github.io/仓库名
```

### 2. Netlify ⚡ 最快部署

**优点：**
- 部署速度极快
- 免费SSL证书
- 自动部署
- 支持拖拽上传

**部署步骤（方法A - 拖拽上传）：**

1. 打开 https://www.netlify.com/
2. 注册/登录账号
3. 将整个 `luck` 文件夹拖到 Netlify 的上传区域
4. 等待几秒，网站就上线了！
5. Netlify会给你一个 `xxx.netlify.app` 的网址

**部署步骤（方法B - GitHub集成）：**

1. 在 Netlify 中选择 "New site from Git"
2. 选择 GitHub
3. 选择你的 luck 仓库
4. 构建设置：
   - Build command: 留空
   - Publish directory: `/`
5. 点击 "Deploy site"

### 3. Vercel 🚀 开发者友好

**优点：**
- 极速部署
- 全球CDN
- 自动HTTPS
- 每次git push自动更新

**部署步骤：**

```bash
# 安装Vercel CLI
npm i -g vercel

# 在luck目录下运行
cd /Users/zhaochenwei/Documents/Code/PYTHON/luck
vercel

# 按提示操作即可
# 网址: https://你的项目.vercel.app
```

### 4. Cloudflare Pages ⚡ 全球加速

**优点：**
- Cloudflare全球网络
- 无限带宽
- 自动HTTPS
- 每月500次构建

**部署步骤：**

1. 打开 https://pages.cloudflare.com/
2. 登录 Cloudflare 账号
3. 选择 "Create a project"
4. 连接 GitHub 账户
5. 选择你的 luck 仓库
6. 构建设置：
   - 构建命令: 留空
   - 构建输出目录: `/`
7. 点击 "保存并部署"

### 5. Gitee Pages（国内访问快）

**优点：**
- 国内访问速度快
- 中文界面
- 完全免费

**部署步骤：**

1. 在 https://gitee.com/ 创建仓库
2. 上传代码
3. 仓库页面 -> 服务 -> Gitee Pages
4. 点击 "启动"
5. 网址: `https://你的用户名.gitee.io/仓库名`

## 快速开始推荐

如果你是第一次，推荐使用 **Netlify 拖拽上传**：

1. 打开 https://app.netlify.com/drop
2. 将整个 `luck` 文件夹拖进去
3. 30秒后，你的网站就上线了！

就是这么简单！

## 文件结构（部署前确认）

```
luck/
├── index.html          # 主页面（已复制到根目录）
├── static/
│   ├── style.css
│   └── script.js
└── DEPLOY.md          # 本文件
```

## 自定义域名（可选）

如果你有自己的域名，可以添加到任何平台：

### GitHub Pages
- 仓库中创建 `CNAME` 文件，写入你的域名
- 在域名DNS设置中添加CNAME记录

### Netlify
- Domain settings -> Add custom domain
- 按提示在DNS中添加记录

### Vercel
- Settings -> Domains -> Add domain
- 按提示配置DNS

## 更新网站

部署后更新代码：

```bash
git add .
git commit -m "更新内容"
git push
```

大多数平台会自动检测更新并重新部署！

## 常见问题

**Q: 网站打不开？**
A: 等待几分钟，部署需要时间。检查是否启用了HTTPS。

**Q: 样式丢失？**
A: 确认 `static/` 文件夹已上传，路径为 `./static/xxx.css`

**Q: 如何知道部署成功了？**
A: 平台会显示 "Deployed" 或 "Published" 状态，并提供访问网址

**Q: 多少费用？**
A: 以上所有平台的个人项目都是**完全免费**的！

---

## 我的推荐

| 需求 | 推荐平台 |
|------|---------|
| 最快部署 | Netlify (拖拽) |
| 稳定可靠 | GitHub Pages |
| 国内快速 | Gitee Pages |
| 全球加速 | Cloudflare Pages |
| 开发者 | Vercel |

选择一个，按照步骤操作即可！
