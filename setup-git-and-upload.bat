@echo off
chcp 65001 >nul
echo ========================================
echo 自动配置 Git 并上传到 GitHub
echo ========================================
echo.

:: 尝试找到 Git
set GIT_PATH=
if exist "C:\Program Files\Git\cmd\git.exe" (
    set GIT_PATH=C:\Program Files\Git\cmd\git.exe
    set "PATH=%PATH%;C:\Program Files\Git\cmd"
) else if exist "C:\Program Files (x86)\Git\cmd\git.exe" (
    set GIT_PATH=C:\Program Files (x86)\Git\cmd\git.exe
    set "PATH=%PATH%;C:\Program Files (x86)\Git\cmd"
) else (
    echo [错误] 未找到 Git，请确保已安装 Git
    echo.
    echo 如果已安装，请：
    echo 1. 重启终端/命令提示符
    echo 2. 或使用 Git Bash（开始菜单搜索 "Git Bash"）
    echo.
    pause
    exit /b 1
)

echo [1/7] Git 已找到，开始初始化仓库...
call git init
if errorlevel 1 (
    echo [错误] Git 初始化失败
    pause
    exit /b 1
)

echo.
echo [2/7] 配置 Git 用户信息（如果还没配置）...
call git config user.name >nul 2>&1
if errorlevel 1 (
    echo 需要配置 Git 用户名和邮箱
    set /p GIT_NAME="请输入你的名字（用于 Git 提交）: "
    set /p GIT_EMAIL="请输入你的邮箱: "
    call git config --global user.name "%GIT_NAME%"
    call git config --global user.email "%GIT_EMAIL%"
)

echo.
echo [3/7] 添加文件到暂存区...
call git add .
if errorlevel 1 (
    echo [错误] 添加文件失败
    pause
    exit /b 1
)

echo.
echo [4/7] 提交代码...
call git commit -m "Initial commit: MemoryPaws H5 project"
if errorlevel 1 (
    echo [提示] 如果没有更改或已提交，跳过此步骤
)

echo.
echo [5/7] 检查是否已有远程仓库...
call git remote -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ========================================
    echo 需要连接 GitHub 仓库
    echo ========================================
    echo.
    echo 请按照以下步骤操作：
    echo.
    echo 1. 访问 https://github.com
    echo 2. 登录你的账号（如果没有，先注册）
    echo 3. 点击右上角 "+" -^> "New repository"
    echo 4. 填写仓库名称（例如：MemoryPaws_H5）
    echo 5. 选择 Public 或 Private
    echo 6. 不要勾选 "Initialize this repository with a README"
    echo 7. 点击 "Create repository"
    echo 8. 复制仓库地址（例如：https://github.com/用户名/MemoryPaws_H5.git）
    echo.
    set /p REPO_URL="请输入 GitHub 仓库地址: "
    if not "%REPO_URL%"=="" (
        call git remote add origin "%REPO_URL%"
        call git branch -M main
        echo.
        echo [6/7] 推送到 GitHub...
        echo.
        echo [提示] 如果提示需要认证：
        echo 1. 访问 https://github.com/settings/tokens
        echo 2. 生成 Personal Access Token
        echo 3. 推送时使用 token 作为密码
        echo.
        call git push -u origin main
        if errorlevel 1 (
            echo.
            echo [提示] 推送可能需要认证
            echo 请使用 Personal Access Token 作为密码
            echo 生成地址: https://github.com/settings/tokens
        ) else (
            echo.
            echo [7/7] 完成！代码已上传到 GitHub
            echo.
            echo 你的仓库地址: %REPO_URL%
        )
    )
) else (
    echo 远程仓库已配置
    echo.
    echo [6/7] 推送到 GitHub...
    call git push
    echo.
    echo [7/7] 完成！
)

echo.
pause


