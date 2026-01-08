@echo off
chcp 65001 >nul
title 上传项目到 GitHub
color 0A

echo.
echo ═══════════════════════════════════════════════════════
echo           上传 MemoryPaws 项目到 GitHub
echo ═══════════════════════════════════════════════════════
echo.

:: 设置 Git 路径
set "GIT_CMD="
if exist "C:\Program Files\Git\cmd\git.exe" (
    set "GIT_CMD=C:\Program Files\Git\cmd\git.exe"
    set "PATH=%PATH%;C:\Program Files\Git\cmd"
) else if exist "C:\Program Files (x86)\Git\cmd\git.exe" (
    set "GIT_CMD=C:\Program Files (x86)\Git\cmd\git.exe"
    set "PATH=%PATH%;C:\Program Files (x86)\Git\cmd"
) else (
    echo [错误] 未找到 Git
    echo.
    echo 请使用以下方法之一：
    echo 1. 在项目文件夹右键，选择 "Git Bash Here"
    echo 2. 或重启命令提示符/PowerShell
    echo.
    pause
    exit /b 1
)

echo [1/6] 初始化 Git 仓库...
call "%GIT_CMD%" init
if errorlevel 1 (
    echo [错误] 初始化失败
    pause
    exit /b 1
)
echo ✓ 完成

echo.
echo [2/6] 检查 Git 配置...
call "%GIT_CMD%" config user.name >nul 2>&1
if errorlevel 1 (
    echo 需要配置 Git 用户信息
    set /p GIT_NAME="请输入你的名字: "
    set /p GIT_EMAIL="请输入你的邮箱: "
    call "%GIT_CMD%" config --global user.name "%GIT_NAME%"
    call "%GIT_CMD%" config --global user.email "%GIT_EMAIL%"
    echo ✓ 配置完成
) else (
    echo ✓ Git 已配置
)

echo.
echo [3/6] 添加文件到暂存区...
call "%GIT_CMD%" add .
if errorlevel 1 (
    echo [错误] 添加文件失败
    pause
    exit /b 1
)
echo ✓ 完成

echo.
echo [4/6] 提交代码...
call "%GIT_CMD%" commit -m "Initial commit: MemoryPaws H5 project"
if errorlevel 1 (
    echo [提示] 如果没有更改或已提交，跳过此步骤
) else (
    echo ✓ 提交完成
)

echo.
echo [5/6] 检查远程仓库...
call "%GIT_CMD%" remote -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ═══════════════════════════════════════════════════════
    echo           需要在 GitHub 创建仓库
    echo ═══════════════════════════════════════════════════════
    echo.
    echo 请按照以下步骤操作：
    echo.
    echo 1. 打开浏览器，访问: https://github.com
    echo 2. 登录你的账号（如果没有，先注册）
    echo 3. 点击右上角 "+" -^> "New repository"
    echo 4. 填写仓库名称（例如：MemoryPaws_H5）
    echo 5. 选择 Public（公开）或 Private（私有）
    echo 6. 不要勾选 "Initialize this repository with a README"
    echo 7. 点击 "Create repository"
    echo 8. 复制仓库地址（例如：https://github.com/用户名/MemoryPaws_H5.git）
    echo.
    echo ═══════════════════════════════════════════════════════
    echo.
    set /p REPO_URL="请输入 GitHub 仓库地址: "
    
    if "%REPO_URL%"=="" (
        echo [取消] 未输入仓库地址
        pause
        exit /b 0
    )
    
    echo.
    echo [6/6] 连接并推送到 GitHub...
    call "%GIT_CMD%" remote add origin "%REPO_URL%"
    call "%GIT_CMD%" branch -M main
    
    echo.
    echo [提示] 推送时可能需要认证：
    echo - 用户名：你的 GitHub 用户名
    echo - 密码：使用 Personal Access Token（不是 GitHub 密码）
    echo.
    echo 生成 Token：https://github.com/settings/tokens
    echo 点击 "Generate new token (classic)"，勾选 repo 权限
    echo.
    pause
    
    call "%GIT_CMD%" push -u origin main
    if errorlevel 1 (
        echo.
        echo [提示] 如果推送失败，请：
        echo 1. 检查仓库地址是否正确
        echo 2. 使用 Personal Access Token 作为密码
        echo 3. 或使用 GitHub Desktop（图形界面更简单）
    ) else (
        echo.
        echo ═══════════════════════════════════════════════════════
        echo                   上传成功！
        echo ═══════════════════════════════════════════════════════
        echo.
        echo 你的仓库地址: %REPO_URL%
        echo.
        echo 可以在浏览器中访问查看你的项目
        echo.
    )
) else (
    echo 远程仓库已配置
    echo.
    echo [6/6] 推送到 GitHub...
    call "%GIT_CMD%" push
    echo.
    echo ✓ 完成
)

echo.
pause

