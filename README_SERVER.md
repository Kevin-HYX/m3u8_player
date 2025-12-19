# M3U8 Player Web Server

一个基于Python Flask的M3U8视频播放器Web服务器。

## 功能特性

- 🎥 支持M3U8视频流播放
- 🌐 Web界面访问
- 🚀 自动开机启动
- 📝 日志记录
- 🔧 简单的服务管理

## 快速安装

### 方式一：自动安装（推荐）

```bash
cd /root/m3u8player/m3u8-player-master
chmod +x install.sh
sudo ./install.sh
```

### 方式二：手动安装

1. 安装Python依赖：
```bash
pip3 install -r requirements.txt
```

2. 手动启动服务器：
```bash
chmod +x start.sh
./start.sh
```

## 访问地址

安装完成后，可以通过以下地址访问：

- 本地访问: http://localhost:10999
- 网络访问: http://YOUR_IP:10999

## 服务管理

### 使用systemctl管理服务：

```bash
# 查看服务状态
systemctl status m3u8player

# 启动服务
systemctl start m3u8player

# 停止服务
systemctl stop m3u8player

# 重启服务
systemctl restart m3u8player

# 禁用开机启动
systemctl disable m3u8player

# 启用开机启动
systemctl enable m3u8player
```

### 查看日志：

```bash
# 查看实时日志
journalctl -u m3u8player -f

# 查看最近日志
journalctl -u m3u8player -n 50

# 查看文件日志
tail -f /var/log/m3u8player.log
```

## 文件结构

```
m3u8-player-master/
├── server.py              # Flask服务器主文件
├── requirements.txt       # Python依赖
├── m3u8player.service    # systemd服务配置
├── install.sh            # 自动安装脚本
├── start.sh              # 手动启动脚本
├── README_SERVER.md      # 服务器说明文档
├── index.html            # 主页
├── home.css              # 样式文件
├── main.js               # 主要JavaScript文件
└── player/               # 播放器目录
    ├── index.html        # 播放器页面
    ├── player.js         # 播放器脚本
    └── mousetrap.min.js  # 键盘快捷键库
```

## 端口配置

默认端口：10999

如需修改端口，请编辑 `server.py` 文件中的 `port` 变量。

## 安全说明

- 服务运行在所有网络接口上 (0.0.0.0)
- 确保防火墙正确配置
- 建议在生产环境中使用反向代理（如Nginx）

## 故障排除

### 服务启动失败

1. 检查端口是否被占用：
```bash
netstat -tlnp | grep 10999
```

2. 检查Python依赖是否安装：
```bash
pip3 list | grep Flask
```

3. 查看详细错误日志：
```bash
journalctl -u m3u8player -n 100
```

### 无法访问服务

1. 检查防火墙设置：
```bash
ufw status
```

2. 确认服务正在运行：
```bash
systemctl is-active m3u8player
```

3. 测试本地连接：
```bash
curl http://localhost:10999
```

## 卸载

如需卸载服务：

```bash
# 停止并禁用服务
systemctl stop m3u8player
systemctl disable m3u8player

# 删除服务文件
rm /etc/systemd/system/m3u8player.service

# 重新加载systemd
systemctl daemon-reload

# 删除日志文件
rm /var/log/m3u8player.log
```
