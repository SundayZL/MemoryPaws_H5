# 在线部署指南

## 方案一：Vercel（推荐 ⭐ 最简单）

### 方法 A：通过网页部署（最简单）

1. **访问 Vercel**
   - 打开：https://vercel.com
   - 使用 GitHub、GitLab 或邮箱注册/登录

2. **上传项目**
   - 点击 "Add New..." → "Project"
   - 选择 "Upload" 标签
   - 将整个项目文件夹拖拽进去（或选择文件夹）
   - 或者点击 "Browse" 选择项目文件夹

3. **配置项目**
   - Framework Preset: 选择 "Vite"
   - Root Directory: 留空或填写 `.`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **部署**
   - 点击 "Deploy"
   - 等待部署完成（约 1-2 分钟）

5. **获取链接**
   - 部署完成后会显示链接，例如：`https://memorypaws-h5.vercel.app`
   - 这个链接可以分享给任何人访问

### 方法 B：通过命令行部署

1. **登录 Vercel**
   ```bash
   vercel login
   ```

2. **部署项目**
   ```bash
   vercel
   ```
   按照提示操作即可

3. **生产环境部署**
   ```bash
   vercel --prod
   ```

---

## 方案二：Netlify（也很简单）

### 通过网页部署

1. **访问 Netlify**
   - 打开：https://www.netlify.com
   - 注册/登录账号（可用 GitHub 账号）

2. **部署方式一：拖拽部署**
   - 点击 "Add new site" → "Deploy manually"
   - 将 `dist` 文件夹拖拽到页面
   - 自动部署完成

3. **部署方式二：通过 GitHub**
   - 将项目推送到 GitHub
   - 在 Netlify 中连接 GitHub 仓库
   - 自动部署

4. **配置（如果需要）**
   - Build command: `npm run build`
   - Publish directory: `dist`

5. **获取链接**
   - 部署完成后会显示链接，例如：`https://memorypaws-h5.netlify.app`

---

## 方案三：Cloudflare Pages（免费且快速）

1. **访问 Cloudflare Pages**
   - 打开：https://pages.cloudflare.com
   - 注册/登录账号

2. **创建项目**
   - 点击 "Create a project"
   - 选择 "Upload assets"
   - 上传 `dist` 文件夹的内容

3. **获取链接**
   - 部署完成后会显示链接

---

## 方案四：GitHub Pages（需要 GitHub 账号）

1. **创建 GitHub 仓库**
   - 在 GitHub 上创建新仓库
   - 将项目代码推送到仓库

2. **修改 vite.config.ts**
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/你的仓库名/', // 例如：'/MemoryPaws_H5/'
     // ...
   })
   ```

3. **安装 gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **添加部署脚本到 package.json**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

5. **部署**
   ```bash
   npm run deploy
   ```

6. **启用 GitHub Pages**
   - 在仓库 Settings → Pages
   - Source 选择 `gh-pages` 分支

---

## 推荐流程

**最快最简单**：使用 Vercel 网页部署
1. 访问 https://vercel.com
2. 拖拽项目文件夹上传
3. 等待部署完成
4. 分享链接

**最稳定**：使用 Netlify 拖拽部署
1. 访问 https://www.netlify.com
2. 拖拽 `dist` 文件夹
3. 立即获得链接

---

## 注意事项

1. **路由问题**：已添加 `vercel.json` 配置文件，支持 React Router
2. **更新网站**：修改代码后重新运行 `npm run build`，然后重新部署
3. **免费额度**：以上平台都提供免费计划，足够个人项目使用

