@echo off
chcp 65001 >nul
title 喵子文档站 - 关闭
set PORT=5173

echo 正在关掉 %PORT% 端口上的网站...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$p = Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue; if ($p) { $p.OwningProcess | Sort-Object -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue; Write-Host ('[ok] 已关闭进程 ' + $_) } } else { Write-Host '[i] 网站没在运行' }"

echo.
pause