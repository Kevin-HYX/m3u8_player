#!/bin/bash

# M3U8 Player 管理脚本

SERVICE_NAME="m3u8player"
PORT=10999

case "$1" in
    start)
        echo "启动 M3U8 Player 服务..."
        sudo systemctl start $SERVICE_NAME
        echo "服务已启动"
        ;;
    stop)
        echo "停止 M3U8 Player 服务..."
        sudo systemctl stop $SERVICE_NAME
        echo "服务已停止"
        ;;
    restart)
        echo "重启 M3U8 Player 服务..."
        sudo systemctl restart $SERVICE_NAME
        echo "服务已重启"
        ;;
    status)
        echo "检查 M3U8 Player 服务状态..."
        sudo systemctl status $SERVICE_NAME
        ;;
    logs)
        echo "查看 M3U8 Player 服务日志..."
        sudo journalctl -u $SERVICE_NAME -f
        ;;
    enable)
        echo "启用 M3U8 Player 开机自启..."
        sudo systemctl enable $SERVICE_NAME
        echo "开机自启已启用"
        ;;
    disable)
        echo "禁用 M3U8 Player 开机自启..."
        sudo systemctl disable $SERVICE_NAME
        echo "开机自启已禁用"
        ;;
    test)
        echo "测试 M3U8 Player 服务..."
        if curl -s http://localhost:$PORT > /dev/null; then
            echo "✅ 服务正常运行在端口 $PORT"
            echo "🌐 访问地址: http://localhost:$PORT"
        else
            echo "❌ 服务未响应"
        fi
        ;;
    *)
        echo "用法: $0 {start|stop|restart|status|logs|enable|disable|test}"
        echo ""
        echo "命令说明:"
        echo "  start    - 启动服务"
        echo "  stop     - 停止服务"
        echo "  restart  - 重启服务"
        echo "  status   - 查看服务状态"
        echo "  logs     - 查看服务日志"
        echo "  enable   - 启用开机自启"
        echo "  disable  - 禁用开机自启"
        echo "  test     - 测试服务是否正常"
        exit 1
        ;;
esac
