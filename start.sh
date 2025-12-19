#!/bin/bash

# M3U8 Player 服务器手动启动脚本

cd /root/m3u8player/m3u8-player-master

echo "启动 M3U8 Player 服务器..."
echo "端口: 10999"
echo "按 Ctrl+C 停止服务器"
echo ""

python3 server.py
