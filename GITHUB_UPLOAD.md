# 上传项目到 GitHub 指南

## 前提条件

1. **安装 Git**
   - 如果还没安装，访问：https://git-scm.com/download/win
   - 下载并安装 Git for Windows
   - 安装完成后重启终端

2. **注册 GitHub 账号**
   - 访问：https://github.com
   - 注册一个新账号（如果还没有）

---

## 方法一：使用命令行（推荐）

### 步骤 1：检查 Git 是否安装

打开 PowerShell 或命令提示符，运行：
```bash
git --version
```

如果显示版本号，说明已安装。如果提示找不到命令，请先安装 Git。

### 步骤 2：初始化 Git 仓库

在项目文件夹中打开终端，运行：
```bash
git init
```

### 步骤 3：添加文件

```bash
git add .
```

### 步骤 4：提交代码

```bash
git commit -m "Initial commit: MemoryPaws H5 project"
```

### 步骤 5：在 GitHub 上创建仓库

1. 访问 https://github.com
2. 点击右上角的 "+" → "New repository"
3. 填写仓库名称（例如：`MemoryPaws_H5`）
4. 选择 Public（公开）或 Private（私有）
5. **不要**勾选 "Initialize this repository with a README"
6. 点击 "Create repository"

### 步骤 6：连接本地仓库到 GitHub

GitHub 会显示命令，类似这样：
```bash
git remote add origin https://github.com/你的用户名/MemoryPaws_H5.git
git branch -M main
git push -u origin main
```

**注意**：将 `你的用户名` 替换为你的 GitHub 用户名。

### 步骤 7：推送代码

```bash
git push -u origin main
```

首次推送可能需要登录 GitHub。

---

## 方法二：使用 GitHub Desktop（图形界面，更简单）

### 步骤 1：下载 GitHub Desktop

访问：https://desktop.github.com
下载并安装 GitHub Desktop

### 步骤 2：登录 GitHub

打开 GitHub Desktop，使用你的 GitHub 账号登录

### 步骤 3：添加本地仓库

1. 点击 "File" → "Add Local Repository"
2. 点击 "Choose..." 选择项目文件夹
3. 如果提示需要初始化，点击 "create a repository"

### 步骤 4：提交代码

1. 在左侧会显示所有更改的文件
2. 在左下角填写提交信息（例如："Initial commit"）
3. 点击 "Commit to main"

### 步骤 5：发布到 GitHub

1. 点击右上角的 "Publish repository"
2. 填写仓库名称（例如：`MemoryPaws_H5`）
3. 选择是否公开
4. 点击 "Publish repository"

完成！代码已上传到 GitHub。

---

## 方法三：使用 VS Code（如果你用 VS Code）

### 步骤 1：打开项目

在 VS Code 中打开项目文件夹

### 步骤 2：初始化 Git

1. 点击左侧的源代码管理图标（或按 `Ctrl+Shift+G`）
2. 点击 "Initialize Repository"
3. 点击 "+" 添加所有文件
4. 填写提交信息
5. 点击 "✓" 提交

### 步骤 3：发布到 GitHub

1. 点击左下角的 "Publish to GitHub"
2. 选择仓库名称和是否公开
3. 完成

---

## 常见问题

### Q: 提示需要配置用户名和邮箱？

运行以下命令：
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

### Q: 推送时提示需要认证？

GitHub 现在使用 Personal Access Token 而不是密码：
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token"
3. 选择权限（至少需要 `repo`）
4. 生成后复制 token
5. 推送时使用 token 作为密码

### Q: 想忽略某些文件？

已创建 `.gitignore` 文件，会自动忽略：
- `node_modules/`
- `dist/`
- `.env` 等敏感文件

---

## 上传后的操作

### 更新代码

修改代码后：
```bash
git add .
git commit -m "更新说明"
git push
```

### 查看仓库

访问：`https://github.com/你的用户名/MemoryPaws_H5`

---

## 部署到 GitHub Pages（可选）

上传到 GitHub 后，可以免费部署到 GitHub Pages：

1. 在仓库页面，点击 "Settings"
2. 左侧找到 "Pages"
3. Source 选择 "gh-pages" 分支
4. 保存后访问：`https://你的用户名.github.io/MemoryPaws_H5/`

**注意**：需要修改 `vite.config.ts` 中的 `base` 配置。

