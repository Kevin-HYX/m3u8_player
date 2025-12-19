# M3U8 Player 服务管理文档

## 📋 服务信息

- **服务名称**: `m3u8player`
- **监听端口**: `10999`
- **服务地址**: `http://localhost:10999` 或 `http://服务器IP:10999`
- **服务文件**: `/etc/systemd/system/m3u8player.service`
- **工作目录**: `/root/m3u8player/m3u8-player-master`
- **日志文件**: `/var/log/m3u8player.log`

## 🚀 快速管理命令

### 使用管理脚本（推荐）

```bash
# 进入项目目录
cd /root/m3u8player/m3u8-player-master

# 启动服务
./manage.sh start

# 停止服务
./manage.sh stop

# 重启服务
./manage.sh restart

# 查看状态
./manage.sh status

# 查看日志
./manage.sh logs

# 测试服务
./manage.sh test

# 启用开机自启
./manage.sh enable

# 禁用开机自启
./manage.sh disable
```

## ⚙️ 系统服务命令

### 基本操作

```bash
# 启动服务
sudo systemctl start m3u8player

# 停止服务
sudo systemctl stop m3u8player

# 重启服务
sudo systemctl restart m3u8player

# 重新加载服务配置
sudo systemctl reload m3u8player

# 查看服务状态
sudo systemctl status m3u8player

# 查看服务是否启用开机自启
sudo systemctl is-enabled m3u8player

# 查看服务是否正在运行
sudo systemctl is-active m3u8player
```

### 开机自启管理

```bash
# 启用开机自启
sudo systemctl enable m3u8player

# 禁用开机自启
sudo systemctl disable m3u8player

# 查看开机自启状态
sudo systemctl is-enabled m3u8player
```

### 服务配置管理

```bash
# 重新加载systemd配置
sudo systemctl daemon-reload

# 查看服务配置文件
sudo cat /etc/systemd/system/m3u8player.service

# 编辑服务配置
sudo nano /etc/systemd/system/m3u8player.service
```

## 📊 监控和调试

### 查看日志

```bash
# 查看实时日志
sudo journalctl -u m3u8player -f

# 查看最近50条日志
sudo journalctl -u m3u8player -n 50

# 查看今天的日志
sudo journalctl -u m3u8player --since today

# 查看指定时间段的日志
sudo journalctl -u m3u8player --since "2025-07-31 10:00:00" --until "2025-07-31 12:00:00"

# 查看应用日志文件
sudo tail -f /var/log/m3u8player.log

# 查看日志文件最后100行
sudo tail -n 100 /var/log/m3u8player.log
```

### 端口和进程检查

```bash
# 检查端口占用
sudo netstat -tlnp | grep 10999
sudo ss -tlnp | grep 10999

# 查找进程
ps aux | grep m3u8player
ps aux | grep python3 | grep server.py

# 检查进程树
pstree -p | grep python3
```

### 网络测试

```bash
# 测试本地连接
curl -I http://localhost:10999

# 测试HTTP响应
curl http://localhost:10999

# 测试特定页面
curl http://localhost:10999/player/

# 检查端口连通性
telnet localhost 10999
```

## 🔧 故障排除

### 常见问题及解决方案

#### 1. 服务无法启动

```bash
# 检查服务状态和错误信息
sudo systemctl status m3u8player -l

# 查看详细错误日志
sudo journalctl -u m3u8player -n 50

# 检查Python和依赖
python3 --version
pip3 list | grep Flask
```

#### 2. 端口被占用

```bash
# 查看占用端口10999的进程
sudo lsof -i :10999

# 杀死占用进程（替换PID为实际进程ID）
sudo kill -9 PID

# 或者修改配置使用其他端口
sudo nano /root/m3u8player/m3u8-player-master/server.py
```

#### 3. 权限问题

```bash
# 检查文件权限
ls -la /root/m3u8player/m3u8-player-master/

# 确保服务文件可执行
chmod +x /root/m3u8player/m3u8-player-master/server.py

# 检查日志目录权限
ls -la /var/log/ | grep m3u8player
```

#### 4. 依赖缺失

```bash
# 进入项目目录
cd /root/m3u8player/m3u8-player-master

# 安装依赖
pip3 install -r requirements.txt

# 或手动安装
pip3 install flask flask-cors
```

#### 5. 手动启动测试

```bash
# 进入项目目录
cd /root/m3u8player/m3u8-player-master

# 手动运行服务器（用于调试）
python3 server.py

# 在后台运行
nohup python3 server.py > /tmp/m3u8player.log 2>&1 &
```

## 🔄 服务更新流程

### 更新代码后重启服务

```bash
# 1. 停止服务
sudo systemctl stop m3u8player

# 2. 更新代码（如果需要）
# git pull 或其他更新操作

# 3. 重新加载systemd配置（如果修改了服务文件）
sudo systemctl daemon-reload

# 4. 启动服务
sudo systemctl start m3u8player

# 5. 验证服务状态
sudo systemctl status m3u8player
```

### 修改端口配置

```bash
# 1. 编辑服务器配置
nano /root/m3u8player/m3u8-player-master/server.py
# 修改 port = 10999 为新端口

# 2. 重启服务
sudo systemctl restart m3u8player

# 3. 验证新端口
sudo ss -tlnp | grep 新端口号
```

## 📈 性能监控

### 系统资源监控

```bash
# 查看服务内存和CPU使用
sudo systemctl status m3u8player

# 实时监控进程资源
top -p $(pgrep -f "python3.*server.py")

# 查看详细进程信息
ps aux | grep server.py
```

### 日志轮转配置

创建日志轮转配置文件：

```bash
sudo nano /etc/logrotate.d/m3u8player
```

内容：
```
/var/log/m3u8player.log {
    daily
    missingok
    rotate 7
    compress
    notifempty
    copytruncate
}
```

## 🛡️ 安全考虑

### 防火墙配置

```bash
# 开放端口（如果使用firewall）
sudo firewall-cmd --permanent --add-port=10999/tcp
sudo firewall-cmd --reload

# 或使用iptables
sudo iptables -A INPUT -p tcp --dport 10999 -j ACCEPT
```

### 服务权限

- 当前服务以 `root` 用户运行
- 建议生产环境创建专用用户
- 限制日志文件访问权限

## 📞 联系和支持

如遇问题：
1. 首先查看服务状态和日志
2. 参考故障排除章节
3. 检查网络连接和端口状态
4. 必要时重启服务

---

**最后更新**: 2025-07-31  
**文档版本**: 1.0
