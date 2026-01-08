# 使用 Git Bash 上传项目

如果 Git 已安装但命令行找不到，可以使用 Git Bash（图形界面）。

## 步骤

### 1. 打开 Git Bash

- 在开始菜单搜索 "Git Bash"
- 或右键点击项目文件夹，选择 "Git Bash Here"

### 2. 在 Git Bash 中运行以下命令

```bash
# 初始化仓库
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "Initial commit: MemoryPaws H5 project"

# 在 GitHub 创建仓库后，运行（替换你的用户名和仓库名）
git remote add origin https://github.com/你的用户名/MemoryPaws_H5.git
git branch -M main
git push -u origin main
```

### 3. 在 GitHub 创建仓库

1. 访问 https://github.com
2. 点击 "+" → "New repository"
3. 填写仓库名称
4. 创建后复制仓库地址
5. 在 Git Bash 中运行上面的命令

---

## 如果遇到认证问题

GitHub 现在使用 Personal Access Token：

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 生成后复制 token
5. 推送时使用 token 作为密码（不是 GitHub 密码）


