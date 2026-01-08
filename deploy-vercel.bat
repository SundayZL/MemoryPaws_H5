@echo off
echo ========================================
echo 准备部署到 Vercel
echo ========================================
echo.
echo 步骤：
echo 1. 访问 https://vercel.com
echo 2. 注册/登录账号
echo 3. 点击 "Add New..." -^> "Project"
echo 4. 选择 "Upload" 标签
echo 5. 拖拽整个项目文件夹
echo 6. 配置：
echo    - Framework: Vite
echo    - Build Command: npm run build
echo    - Output Directory: dist
echo 7. 点击 "Deploy"
echo.
echo 或者使用命令行：
echo vercel login
echo vercel
echo.
pause

