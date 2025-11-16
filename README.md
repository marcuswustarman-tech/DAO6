# 明DAO 自营交易孵化器 / MingDAO Trading Incubator

一个专业的外汇交易员培训平台,采用黑石投资风格设计,具有Web3风格的炫酷动态背景。

## 🚀 技术栈

- **框架**: Next.js 15+ (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **动画**: Framer Motion
- **3D效果**: Three.js, React Three Fiber
- **图标**: Lucide React

## ✨ 主要功能

### 已完成

- ✅ 项目基础结构和配置
- ✅ 四种炫酷动态背景（粒子、神经网络、全球数据流、抽象金融图表）
- ✅ 响应式导航栏（中英文切换）
- ✅ 面试预约弹窗
- ✅ 首页Hero区域和特色功能

### 待开发

- 🔲 完整首页（对比、流程、要求、视频、统计、评价等部分）
- 🔲 培训页面（30天培训流程）
- 🔲 教育板块（4个模块,每模块10-15篇文章）
- 🔲 博客系统（14篇文章,16个标签）
- 🔲 心理测评系统（10题,5维度）
- 🔲 实时行情分析（集成外汇API,8大货币对）
- 🔲 经济日历（集成真实API,显示近7日事件）
- 🔲 交易员排行榜（模拟数据,季度更新）
- 🔲 三个量化工具（仓位/风险回报/点值计算器）
- 🔲 FAQ页面（5个分类,共22个问题）
- 🔲 捐赠页面（USDT/USDC支付,动态金额显示）

## 📦 安装和运行

```bash
# 进入项目目录
cd mingdao-trading

# 安装依赖
npm install

# 运行开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🎨 设计特色

### 配色方案
- **主色调**: 深色系（#0a0a0f, #12121a, #1a1a27）
- **强调色**: 科技蓝/紫渐变（#00d4ff, #a855f7）
- **辅助色**: 绿色（#10b981）、金色（#fbbf24）

### 动态背景

1. **粒子背景** - 3D粒子动画,互相连接
2. **神经网络背景** - 节点网络,象征智能交易系统
3. **全球数据流背景** - 地球模型+数据流动画
4. **抽象金融背景** - K线图、波形图、数字流

背景每15秒自动切换,营造沉浸式体验。

## 📁 项目结构

```
mingdao-trading/
├── app/
│   ├── globals.css          # 全局样式
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── training/            # 培训页面
│   ├── education/           # 教育页面
│   ├── blog/                # 博客页面
│   ├── assessment/          # 测评页面
│   ├── tools/               # 工具页面
│   ├── resources/           # 资源页面
│   ├── faq/                 # FAQ页面
│   └── donate/              # 捐赠页面
├── components/
│   ├── Navbar.tsx           # 导航栏
│   ├── Footer.tsx           # 页脚
│   ├── InterviewModal.tsx   # 面试预约弹窗
│   ├── backgrounds/         # 动态背景组件
│   │   ├── ParticleBackground.tsx
│   │   ├── NeuralNetworkBackground.tsx
│   │   ├── GlobalDataFlowBackground.tsx
│   │   ├── AbstractFinanceBackground.tsx
│   │   └── DynamicBackground.tsx
│   └── home/                # 首页组件
│       ├── HeroSection.tsx
│       ├── FeaturesSection.tsx
│       ├── ComparisonSection.tsx
│       ├── ProcessSection.tsx
│       └── ...
├── lib/                     # 工具函数
├── data/                    # 数据文件
├── public/                  # 静态资源
└── styles/                  # 样式文件
```

## 🌐 API集成计划

### 外汇行情API
推荐使用:
- Alpha Vantage (免费层: 5请求/分钟)
- Twelve Data (免费层: 800请求/天)
- Fixer.io (免费层: 100请求/月)

### 经济日历API
推荐使用:
- Trading Economics API
- Forex Factory (需要爬虫)
- Investing.com API

## 🔐 环境变量

创建 `.env.local` 文件:

```env
NEXT_PUBLIC_FOREX_API_KEY=your_api_key_here
NEXT_PUBLIC_CALENDAR_API_KEY=your_api_key_here
```

## 📝 许可证

© 2025 明DAO Trading Incubator. All rights reserved.

## 📧 联系方式

- 邮箱: Mojie_yc@outlook.com
- 捐赠邮箱: x.stark.dylan@gmail.com
