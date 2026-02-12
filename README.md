# 马年求签网站

一个华丽的周易占卜网站，支持手机和PC端访问，包含完整的六十四卦数据、运势分析和黄历宜忌。

## 特性

- **华丽神秘的视觉设计**：深紫色星空背景，金色主色调，流星和闪烁星星效果
- **完整的周易六十四卦**：包含卦象、卦辞、象曰、诗云、解析
- **五行分析**：金木水火土五行元素分析
- **运势分析**：整体运势、事业财运、爱情姻缘、健康平安
- **黄历宜忌**：随机生成黄历宜忌事项
- **幸运物品**：幸运颜色、数字、方位、吉祥物
- **响应式设计**：完美适配手机和PC端
- **纯前端计算**：所有卦象和运势在浏览器中随机生成

## 项目结构

```
luck/
├── templates/
│   └── index.html          # 主页面
├── static/
│   ├── style.css           # 样式文件
│   └── script.js           # JavaScript逻辑
├── images/                 # 图片目录（预留）
├── app.py                  # Flask应用
├── requirements.txt        # Python依赖
└── README.md              # 说明文档
```

## 快速开始

### 1. 安装依赖

```bash
pip install -r requirements.txt
```

### 2. 启动服务

```bash
python app.py
```

访问 http://localhost:5000

## 公网访问方案

### 方案一：使用 ngrok（推荐用于测试）

ngrok 可以快速创建一个临时的公网访问地址。

**安装 ngrok:**
```bash
# macOS
brew install ngrok

# Linux
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | sudo tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null
echo "deb https://ngrok-agent.s3.amazonaws.com buster main" | sudo tee /etc/apt/sources.list.d/ngrok.list
sudo apt update && sudo apt install ngrok

# 或从官网下载: https://ngrok.com/download
```

**使用 ngrok:**
```bash
# 1. 先启动Flask应用
python app.py

# 2. 在另一个终端启动ngrok
ngrok http 5000
```

ngrok 会显示一个 https 地址，例如：
```
Forwarding  https://abc123.ngrok.io -> http://localhost:5000
```

将这个地址分享给任何人即可访问你的网站。

### 方案二：使用 Cloudflare Tunnel（推荐用于长期使用）

Cloudflare Tunnel 提供免费的隧道服务。

**安装 cloudflared:**
```bash
# macOS
brew install cloudflared

# Linux
wget https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb
```

**使用 cloudflared:**
```bash
# 1. 先启动Flask应用
python app.py

# 2. 启动Cloudflare Tunnel（会自动生成临时URL）
cloudflared tunnel --url http://localhost:5000
```

### 方案三：部署到云服务器

如果你想长期稳定地提供公网访问，可以部署到云服务器。

#### 使用 Heroku

1. 创建 `Procfile` 文件：
```
web: gunicorn app:app
```

2. 创建 `.gitignore` 文件：
```
__pycache__/
*.pyc
.env
.venv/
```

3. 部署：
```bash
# 登录 Heroku
heroku login

# 创建应用
heroku create your-app-name

# 推送代码
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a your-app-name
git push heroku main

# 打开应用
heroku open
```

#### 使用 VPS（如阿里云、腾讯云、AWS等）

1. 上传项目到服务器
2. 安装依赖：
```bash
pip install -r requirements.txt
pip install gunicorn
```

3. 使用 Gunicorn 运行：
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

4. 配置 Nginx 反向代理（可选）：
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 方案四：使用 Vercel/Netlify（纯静态部署）

由于这是一个纯前端计算的应用，也可以部署为纯静态网站。

1. 修改 `index.html`，将所有静态资源路径改为绝对路径或CDN
2. 上传到 Vercel 或 Netlify
3. 无需服务器即可访问

## 使用说明

1. 打开网站后，输入您的姓名（必填）
2. 可选输入出生年份、性别、求签事项
3. 点击"求签占卜"按钮
4. 等待2秒动画，系统会随机生成一个卦象
5. 查看您的运势分析、黄历宜忌、幸运物品等
6. 可以点击"重新求签"再次占卜

## 自定义修改

### 修改颜色主题

编辑 `static/style.css` 中的 CSS 变量：
```css
:root {
    --gold-primary: #ffd700;
    --gold-secondary: #b8860b;
    --red-primary: #c41e3a;
    --purple-dark: #1a0a2e;
    /* ... 其他颜色 */
}
```

### 修改卦象数据

编辑 `static/script.js` 中的 `hexagramData` 对象，添加或修改卦象信息。

### 修改运势文本

编辑 `static/script.js` 中的 `luckyData` 对象。

## 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **后端**: Flask (Python)
- **特性**:
  - 响应式设计
  - CSS 动画效果
  - 随机卦象生成
  - 无需数据库

## 注意事项

1. 本项目仅供娱乐和参考，不构成任何人生指导
2. 所有卦象和运势均为随机生成
3. 公网访问时，建议使用 HTTPS 保证安全
4. 如果使用 ngrok 等工具，注意设置访问限制

## 许可证

MIT License

## 灵感来源

- 周易六十四卦
- 中国传统黄历
- 玄学文化
