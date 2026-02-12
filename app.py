"""
马年求签网站 - Flask应用
一个华丽的周易占卜网站
"""

from flask import Flask, render_template, send_from_directory
import os

# 创建Flask应用
app = Flask(__name__)

# 配置
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0


@app.route('/')
def index():
    """主页路由"""
    return render_template('index.html')


@app.route('/static/<path:filename>')
def static_files(filename):
    """静态文件路由"""
    return send_from_directory('static', filename)


@app.route('/images/<path:filename>')
def image_files(filename):
    """图片文件路由"""
    return send_from_directory('images', filename)


@app.errorhandler(404)
def not_found(error):
    """404错误处理"""
    return render_template('index.html'), 404


@app.errorhandler(500)
def internal_error(error):
    """500错误处理"""
    return render_template('index.html'), 500


if __name__ == '__main__':
    # 开发环境配置
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'True') == 'True'

    print("=" * 60)
    print("马年求签网站启动中...")
    print(f"访问地址: http://localhost:{port}")
    print("=" * 60)
    print("\n部署说明:")
    print("1. 本地运行: python app.py")
    print("2. 公网访问 (使用ngrok):")
    print("   - 安装 ngrok: brew install ngrok (macOS)")
    print("   - 运行: ngrok http 5000")
    print("   - 访问 ngrok 提供的 https 地址")
    print("\n3. 公网访问 (使用 Cloudflare Tunnel):")
    print("   - 安装 cloudflared: brew install cloudflared")
    print("   - 运行: cloudflared tunnel --url http://localhost:5000")
    print("\n4. 部署到云服务器:")
    print("   - 将项目上传到服务器")
    print("   - 配置 nginx 反向代理")
    print("   - 使用 Gunicorn 运行: gunicorn -w 4 -b 0.0.0.0:5000 app:app")
    print("=" * 60)

    app.run(host='0.0.0.0', port=port, debug=debug)
