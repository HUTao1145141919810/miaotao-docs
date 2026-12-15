@echo off
chcp 65001 >nul
title 喵子文档站 - 启动
cd /d "%~dp0"

rem 局域网模式：手机连同一个 WiFi，用 http://电脑IP:5173 也能打开
set PORT=5173

rem 取默认路由那块网卡的内网地址，手机用这个地址访问
set "LANIP="
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$r = Get-NetRoute -DestinationPrefix '0.0.0.0/0' | Sort-Object RouteMetric | Select-Object -First 1; if ($r) { (Get-NetIPAddress -AddressFamily IPv4 -InterfaceIndex $r.InterfaceIndex).IPAddress }"`) do set "LANIP=%%i"

where node >nul 2>nul
if errorlevel 1 (
  echo [x] 没找到 node，先装 Node.js 20 以上版本
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo [*] 第一次启动，先装依赖，可能要几分钟
  call npm install
  if errorlevel 1 (
    echo [x] 依赖没装上，检查一下网络
    pause
    exit /b 1
  )
)

netstat -ano | findstr /c:":%PORT% " | findstr /c:"LISTENING" >nul
if not errorlevel 1 (
  echo [!] %PORT% 端口已经被占了，先双击「关闭网站.bat」
  pause
  exit /b 1
)

echo 页面地址：http://localhost:%PORT%
if defined LANIP echo 手机访问（同一个 WiFi）：http://%LANIP%:%PORT%
echo 这个窗口别关，关掉就等于停掉网站
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep 4; Start-Process 'http://localhost:%PORT%'"
call npm run dev:lan -- --port %PORT% --strictPort

echo.
echo 网站已经停止
pause