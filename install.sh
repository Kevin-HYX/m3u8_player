#!/bin/bash

# M3U8 Player 服务器安装脚本

set -e

echo "=== M3U8 Player 服务器安装脚本 ==="

# 检查是否为root用户
if [ "$EUID" -ne 0 ]; then
    echo "请以root用户身份运行此脚本"
    exit 1
fi

# 定义路径
PROJECT_DIR="/root/m3u8player/m3u8-player-master"
SERVICE_FILE="$PROJECT_DIR/m3u8player.service"
SYSTEMD_SERVICE="/etc/systemd/system/m3u8player.service"

echo "1. 检查Python3是否已安装..."
if ! command -v python3 &> /dev/null; then
    echo "Python3未安装，正在安装..."
    apt update
    apt install -y python3 python3-pip
else
    echo "Python3已安装"
fi

echo "2. 检查pip是否已安装..."
if ! command -v pip3 &> /dev/null; then
    echo "pip3未安装，正在安装..."
    apt install -y python3-pip
else
    echo "pip3已安装"
fi

echo "3. 安装Python依赖..."
cd "$PROJECT_DIR"
pip3 install -r requirements.txt

echo "4. 创建日志目录..."
mkdir -p /var/log
touch /var/log/m3u8player.log
chmod 644 /var/log/m3u8player.log

echo "5. 设置服务器文件权限..."
chmod +x "$PROJECT_DIR/server.py"

echo "6. 安装systemd服务..."
cp "$SERVICE_FILE" "$SYSTEMD_SERVICE"
systemctl daemon-reload

echo "7. 启用并启动服务..."
systemctl enable m3u8player.service
systemctl start m3u8player.service

echo "8. 检查服务状态..."
sleep 3
if systemctl is-active --quiet m3u8player.service; then
    echo "✅ 服务启动成功！"
    echo "✅ 服务已设置为开机启动"
    echo ""
    echo "服务信息："
    echo "- 端口: 10999"
    echo "- 访问地址: http://localhost:10999"
    echo "- 或者: http://$(hostname -I | awk '{print $1}'):10999"
    echo ""
    echo "管理命令："
    echo "- 查看状态: systemctl status m3u8player"
    echo "- 停止服务: systemctl stop m3u8player"
    echo "- 启动服务: systemctl start m3u8player"
    echo "- 重启服务: systemctl restart m3u8player"
    echo "- 查看日志: journalctl -u m3u8player -f"
    echo "- 或查看: tail -f /var/log/m3u8player.log"
else
    echo "❌ 服务启动失败，请检查日志："
    echo "systemctl status m3u8player"
    echo "journalctl -u m3u8player -n 50"
    exit 1
fi

echo ""
echo "=== 安装完成 ==="
