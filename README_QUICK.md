# M3U8 Player 服务快速参考

## 🚀 常用命令
```bash
# 进入项目目录
cd /root/m3u8player/m3u8-player-master

# 服务管理
./manage.sh start|stop|restart|status|test

# 查看日志
./manage.sh logs

# 系统命令
sudo systemctl start|stop|restart|status m3u8player
```

## 📍 重要信息
- **端口**: 10999
- **地址**: http://localhost:10999
- **状态**: ✅ 开机自启已启用
- **日志**: /var/log/m3u8player.log

## 📖 详细文档
查看完整管理文档: `Server.md`
