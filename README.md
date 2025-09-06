# AI 变装 - AI Fashion Transformer

一个基于 Google Nano Banana 模型的极简风格 AI 换装网站。

## 功能特点

- 🎨 **极简设计** - Instagram 美学风格，大量留白和柔和色调
- 📱 **响应式** - 完美适配桌面和移动设备
- 🚀 **一键换装** - 只需上传人物照片和衣服图片即可
- ⚡ **实时预览** - 支持拖拽上传，即时交互反馈
- 💫 **平滑动效** - 精心设计的微动效和过渡动画

## 技术栈

- **前端**: React 18 + Vite
- **样式**: Tailwind CSS
- **AI模型**: Google Nano Banana/Edit (via fal.ai)
- **状态管理**: React Hooks

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 使用方法

1. **上传人物照片**: 在左侧区域拖拽或点击上传人物照片
2. **添加衣服**: 在中间区域上传一件或多件衣服图片
3. **一键换装**: 点击任意衣服图片即可开始生成换装效果
4. **下载结果**: 生成完成后可直接下载结果图片

## API 配置

项目使用 fal.ai 的 nano-banana/edit 模型。API 配置位于 `src/utils/api.js`：

```javascript
// 替换为你的 API Key
const API_KEY = 'your-api-key-here';
```

## 项目结构

```
src/
├── components/
│   ├── ImageUploader.jsx    # 图片上传组件
│   ├── ClothesGallery.jsx   # 衣服展示画廊
│   └── ResultDisplay.jsx    # 结果展示组件
├── utils/
│   └── api.js              # API 调用逻辑
├── App.jsx                 # 主应用组件
├── main.jsx               # 应用入口
└── index.css              # 全局样式

```

## 特性详情

### 设计理念
- 遵循"少即是多"的设计哲学
- 使用 Inter 字体家族提供现代感
- 中性色调配色方案（米白、浅灰、深灰）
- 精心调制的阴影和圆角效果

### 交互体验
- 拖拽上传支持
- 悬停状态反馈
- 加载状态动画
- 错误处理和降级方案

### 响应式设计
- 桌面优先设计
- 移动端友好的触控体验
- 灵活的网格布局系统

## 许可证

MIT License