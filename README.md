# 忆爪 / MemoryPaws

一款面向养宠人群的情感型数字纪念产品，通过仪式化、场景化的交互，为离世宠物提供一个可随时探访的云端纪念空间。

## 功能特性

- 🏠 **云端纪念空间** - 为宠物创建一个温暖的云端家园
- 🕯️ **点灯仪式** - 点亮思念，温暖陪伴
- 🍽️ **投喂互动** - 每日投喂，延续关爱
- 📮 **天堂信箱** - 写下想说的话，寄给远方的它
- 📷 **回忆胶囊** - 保存珍贵的照片回忆
- 📤 **分享海报** - 生成精美的纪念海报

## 技术栈

- React 18 + TypeScript
- Vite
- React Router
- dayjs
- html2canvas

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

构建文件在 `dist` 文件夹中。

## 部署

### Vercel 部署

```bash
npm install -g vercel
vercel login
vercel
```

### Netlify 部署

1. 访问 https://www.netlify.com
2. 拖拽 `dist` 文件夹到页面
3. 完成部署

## 项目结构

```
MemoryPaws_H5/
├── src/
│   ├── components/     # 组件
│   ├── pages/          # 页面
│   ├── utils/          # 工具函数
│   └── types/          # 类型定义
├── public/             # 静态资源
└── dist/               # 构建输出
```

## 许可证

MIT

