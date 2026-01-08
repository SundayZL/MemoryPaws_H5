# Tiiny 部署指南

## 项目已构建完成 ✅

构建文件位于 `dist` 文件夹中。

## 部署到 Tiiny 的步骤

### 方法一：直接上传文件夹（推荐）

1. **访问 Tiiny**
   - 打开浏览器，访问：https://tiiny.host

2. **上传文件**
   - 点击 "Upload" 或 "Choose Files"
   - 选择 `dist` 文件夹中的所有文件：
     - `index.html`
     - `assets` 文件夹（包含 CSS 和 JS 文件）
   - 或者直接拖拽整个 `dist` 文件夹

3. **设置网站名称**
   - 输入一个唯一的网站名称（例如：`memorypaws`）
   - 这会生成链接：`https://memorypaws.tiiny.site`

4. **完成部署**
   - 点击 "Upload" 或 "Deploy"
   - 等待上传完成

5. **获取链接**
   - 部署完成后会显示你的网站链接
   - 格式：`https://your-site-name.tiiny.site`

### 方法二：压缩后上传

1. **压缩 dist 文件夹**
   - 右键点击 `dist` 文件夹
   - 选择 "压缩为 ZIP 文件" 或 "Send to > Compressed folder"
   - 生成 `dist.zip`

2. **上传 ZIP 文件**
   - 访问 https://tiiny.host
   - 上传 `dist.zip` 文件
   - Tiiny 会自动解压并部署

## 重要提示

⚠️ **路由配置**：由于使用了 React Router，需要确保 Tiiny 支持 SPA（单页应用）路由。

如果遇到路由问题（刷新页面 404），可能需要：
1. 在 Tiiny 设置中启用 SPA 支持
2. 或者添加 `_redirects` 文件（如果 Tiiny 支持）

## 部署后的链接

部署成功后，你会得到一个类似这样的链接：
```
https://your-site-name.tiiny.site
```

将这个链接分享给其他人即可访问你的应用！

## 更新网站

如果需要更新网站内容：
1. 重新运行 `npm run build`
2. 重新上传 `dist` 文件夹的内容到 Tiiny
3. 使用相同的网站名称（会覆盖旧版本）

