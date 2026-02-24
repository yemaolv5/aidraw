# 🎨 AI你画我猜

一个基于Next.js的在线你画我猜游戏，使用阿里云百炼平台的QVQ-72B-Preview视觉模型进行图像识别。

## 功能特性

- 🖌️ 自由画布绘图
- 🎨 颜色选择器
- 📏 画笔粗细调节
- 🤖 AI智能猜测
- 🗑️ 一键清空画布

## 技术栈

- **前端框架**: Next.js 15 + React 19
- **样式**: Tailwind CSS
- **AI模型**: 阿里云百炼 QVQ-72B-Preview
- **语言**: TypeScript

## 快速开始

### 1. 安装依赖

```bash
cd ai-draw-guess
npm install
```

### 2. 配置API密钥

在项目根目录的 `.env.local` 文件中填入你的阿里云百炼API密钥：

```env
DASHSCOPE_API_KEY=你的API密钥
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 即可开始游戏。

## 项目结构

```
ai-draw-guess/
├── app/
│   ├── api/
│   │   └── guess/
│   │       └── route.ts      # API路由：调用阿里云百炼API
│   ├── page.tsx              # 主页面：画布和交互逻辑
│   └── layout.tsx            # 布局组件
├── .env.local                # 环境变量（需自行配置）
└── package.json
```

## API说明

### POST /api/guess

接收画布图像并返回AI猜测结果。

**请求体**:
```json
{
  "image": "data:image/png;base64,..."
}
```

**响应**:
```json
{
  "guess": "AI的猜测结果"
}
```

## 使用说明

1. 在画布上自由作画
2. 使用颜色选择器更换画笔颜色
3. 调节滑块改变画笔粗细
4. 点击"让AI猜猜看"按钮提交
5. 等待AI给出猜测结果
6. 点击"清空画布"重新开始

## 注意事项

- 需要有效的阿里云百炼API密钥
- QVQ-72B-Preview是视觉理解模型，适合图像识别任务
- API调用会产生费用，建议合理使用
- 画布尺寸为800x600像素

## License

MIT
