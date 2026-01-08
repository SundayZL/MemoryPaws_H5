# 部署指南

## 方案一：快速临时分享（适合测试）

### 使用 ngrok（推荐）

1. **安装 ngrok**
   - 访问 https://ngrok.com/ 注册账号
   - 下载 ngrok 并解压
   - 或使用 npm 安装：`npm install -g ngrok`

2. **启动本地服务**
   ```bash
   npm run dev
   ```

3. **在另一个终端运行 ngrok**
   ```bash
   ngrok http 3000
   ```
   或如果使用 npm 安装：
   ```bash
   npx ngrok http 3000
   ```

4. **分享链接**
   - ngrok 会生成一个公网地址，例如：`https://xxxx-xx-xx-xx-xx.ngrok-free.app`
   - 将这个链接分享给其他人即可访问

### 使用 localtunnel（无需注册）

1. **安装 localtunnel**
   ```bash
   npm install -g localtunnel
   ```

2. **启动本地服务**
   ```bash
   npm run dev
   ```

3. **在另一个终端运行**
   ```bash
   lt --port 3000
   ```

4. **分享链接**
   - 会生成一个类似 `https://xxxx.loca.lt` 的链接
   - 分享给其他人即可

---

## 方案二：免费永久部署（推荐生产环境）

### 使用 Vercel（最简单，推荐）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   vercel
   ```
   按照提示操作即可，会自动生成一个 `https://your-project.vercel.app` 的链接

4. **后续更新**
   ```bash
   vercel --prod
   ```

**或者通过网页部署：**
- 访问 https://vercel.com
- 使用 GitHub 账号登录
- 点击 "New Project"
- 导入你的项目仓库
- 自动部署完成

### 使用 Netlify

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **构建项目**
   ```bash
   npm run build
   ```

3. **部署**
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. **首次部署需要登录**
   ```bash
   netlify login
   ```

**或者通过网页部署：**
- 访问 https://netlify.com
- 注册/登录账号
- 将 `dist` 文件夹拖拽到 Netlify 页面
- 自动生成链接

### 使用 GitHub Pages

1. **安装 gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **修改 package.json**
   添加部署脚本：
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. **修改 vite.config.ts**
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/MemoryPaws_H5/', // 改为你的仓库名
     // ... 其他配置
   })
   ```

4. **部署**
   ```bash
   npm run deploy
   ```

5. **在 GitHub 仓库设置中启用 Pages**
   - Settings > Pages > Source: gh-pages branch

---

## 方案三：使用自己的服务器

1. **构建项目**
   ```bash
   npm run build
   ```

2. **上传 dist 文件夹到服务器**

3. **配置 Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /path/to/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

---

## 推荐流程

1. **开发测试**：使用 ngrok 或 localtunnel 快速分享
2. **正式部署**：使用 Vercel（最简单）或 Netlify
3. **自定义域名**：在 Vercel/Netlify 中绑定自己的域名

