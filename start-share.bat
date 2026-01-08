@echo off
echo ========================================
echo 正在启动临时分享服务...
echo ========================================
echo.
echo 开发服务器地址: http://localhost:3000
echo.
echo 正在生成公网链接，请稍候...
echo.
npx localtunnel --port 3000
pause

