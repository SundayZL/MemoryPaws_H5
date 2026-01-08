@echo off
echo ========================================
echo 准备部署到 Netlify
echo ========================================
echo.
echo 步骤：
echo 1. 访问 https://www.netlify.com
echo 2. 注册/登录账号
echo 3. 点击 "Add new site" -^> "Deploy manually"
echo 4. 将 dist 文件夹拖拽到页面
echo 5. 等待部署完成
echo.
echo 正在打开 dist 文件夹...
start explorer dist
pause

