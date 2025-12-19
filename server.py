#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys
from flask import Flask, send_from_directory, send_file
from flask_cors import CORS
import logging

# 设置日志
handlers = [logging.StreamHandler(sys.stdout)]
try:
    # 尝试添加文件日志，如果在只读文件系统（如Vercel）上则忽略
    handlers.append(logging.FileHandler('/var/log/m3u8player.log'))
except OSError:
    pass

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=handlers
)

logger = logging.getLogger(__name__)

# 获取当前文件所在目录
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# 创建Flask应用
app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 配置
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['DEBUG'] = False

# 添加请求日志中间件
@app.before_request
def log_request_info():
    from flask import request
    logger.info(f"Request: {request.method} {request.url} - User-Agent: {request.headers.get('User-Agent', 'Unknown')}")
    logger.info(f"Request path: {request.path}")
    logger.info(f"Request args: {request.args}")
    logger.info(f"Request headers: {dict(request.headers)}")

@app.route('/')
def index():
    """主页 - 返回index.html"""
    try:
        return send_file(os.path.join(BASE_DIR, 'index.html'))
    except Exception as e:
        logger.error(f"Error serving index.html: {e}")
        return f"Error: {e}", 500

@app.route('/<path:filename>')
def serve_static_files(filename):
    """提供静态文件服务"""
    try:
        # 记录访问的文件
        logger.info(f"Requesting file: {filename}")
        
        # 检查文件是否存在
        file_path = os.path.join(BASE_DIR, filename)
        if os.path.exists(file_path):
            # 如果是目录，查找index.html
            if os.path.isdir(file_path):
                index_file = os.path.join(file_path, 'index.html')
                if os.path.exists(index_file):
                    logger.info(f"Serving directory index: {filename}/index.html")
                    return send_file(index_file)
                else:
                    logger.warning(f"Directory index not found: {filename}")
                    return f"Directory listing not allowed", 403
            else:
                # 返回文件
                logger.info(f"Serving file: {filename}")
                return send_from_directory(BASE_DIR, filename)
        else:
            logger.warning(f"File not found: {filename} (full path: {file_path})")
            return f"File not found: {filename}", 404
    except Exception as e:
        logger.error(f"Error serving file {filename}: {e}")
        return f"Error: {e}", 500

@app.route('/player')
def player_redirect():
    """重定向到 /player/ 以确保相对路径正确"""
    from flask import redirect, url_for
    return redirect('/player/', code=301)

@app.route('/player/')
def player():
    """播放器页面"""
    try:
        logger.info("Serving player page")
        return send_file(os.path.join(BASE_DIR, 'player', 'index.html'))
    except Exception as e:
        logger.error(f"Error serving player page: {e}")
        return f"Error: {e}", 500

@app.route('/player/<path:filename>')
def serve_player_files(filename):
    """提供播放器相关的静态文件"""
    try:
        logger.info(f"Requesting player file: {filename}")
        file_path = os.path.join(BASE_DIR, 'player', filename)
        
        if os.path.exists(file_path) and os.path.isfile(file_path):
            logger.info(f"Serving player file: {filename}")
            return send_from_directory(os.path.join(BASE_DIR, 'player'), filename)
        else:
            logger.warning(f"Player file not found: {filename} (full path: {file_path})")
            return f"File not found: {filename}", 404
    except Exception as e:
        logger.error(f"Error serving player file {filename}: {e}")
        return f"Error: {e}", 500

@app.errorhandler(404)
def not_found_error(error):
    return "Page not found", 404

@app.errorhandler(500)
def internal_error(error):
    return "Internal server error", 500

if __name__ == '__main__':
    port = 10999
    host = '0.0.0.0'
    
    logger.info(f"Starting M3U8 Player server on {host}:{port}")
    logger.info(f"Serving files from: {BASE_DIR}")
    
    try:
        app.run(
            host=host,
            port=port,
            debug=False,
            threaded=True
        )
    except Exception as e:
        logger.error(f"Failed to start server: {e}")
        sys.exit(1)
