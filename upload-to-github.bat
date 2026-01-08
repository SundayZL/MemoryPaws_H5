@echo off
chcp 65001 >nul
echo ========================================
echo 上传项目到 GitHub
echo ========================================
echo.

:: 检查 Git 是否安装
git --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 Git，请先安装 Git
    echo.
    echo 下载地址: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo [1/6] 检查 Git 状态...
if exist .git (
    echo Git 仓库已初始化
) else (
    echo 初始化 Git 仓库...
    git init
)

echo.
echo [2/6] 添加文件到暂存区...
git add .

echo.
echo [3/6] 提交代码...
git commit -m "Initial commit: MemoryPaws H5 project" || (
    echo.
    echo [提示] 如果没有更改，跳过提交
)

echo.
echo [4/6] 检查远程仓库...
git remote -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ========================================
    echo 需要连接 GitHub 仓库
    echo ========================================
    echo.
    echo 请按照以下步骤操作：
    echo.
    echo 1. 访问 https://github.com
    echo 2. 点击右上角 "+" -^> "New repository"
    echo 3. 填写仓库名称（例如：MemoryPaws_H5）
    echo 4. 点击 "Create repository"
    echo 5. 复制仓库地址（例如：https://github.com/用户名/MemoryPaws_H5.git）
    echo.
    set /p REPO_URL="请输入 GitHub 仓库地址: "
    if not "!REPO_URL!"=="" (
        git remote add origin !REPO_URL!
        git branch -M main
        echo.
        echo [5/6] 推送到 GitHub...
        git push -u origin main
        if errorlevel 1 (
            echo.
            echo [提示] 如果推送失败，可能需要：
            echo 1. 配置 Git 用户名和邮箱
            echo 2. 使用 Personal Access Token 作为密码
            echo.
            echo 配置命令：
            echo   git config --global user.name "你的名字"
            echo   git config --global user.email "你的邮箱"
        ) else (
            echo.
            echo [6/6] 完成！代码已上传到 GitHub
        )
    )
) else (
    echo 远程仓库已配置
    echo.
    echo [5/6] 推送到 GitHub...
    git push
    echo.
    echo [6/6] 完成！
)

echo.
pause

