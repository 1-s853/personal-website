# DevFolio — 个人网站设计文档

## 1. 设计定位

| 维度 | 决策 |
|------|------|
| **产品类型** | 开发者综合型个人网站（介绍 + 作品集 + 博客 + 联系） |
| **目标受众** | 技术社区、潜在雇主/客户、同行开发者 |
| **品牌人格** | 精确、现代、有创造力、不落俗套 |
| **核心差异** | 拒绝 AI 廉价感（"Not AI Slop"），追求 21st.dev 级别的组件品质 |

---

## 2. 视觉风格：Dark Glassmorphism × Bento Grid

### 2.1 风格融合

取 **Dark Mode (OLED)** 为基底，叠加 **Glassmorphism** 卡片质感，以 **Bento Grid** 为布局骨架。

- **深色基底**：`#0A0A0F`（接近纯黑但带极微蓝色调，比 #000000 更高级）
- **玻璃卡片**：`rgba(255,255,255,0.03)` + `backdrop-filter: blur(20px)` + 1px 半透明边框
- **Bento 网格**：大小不一的卡片组合，类似 Apple 风格的功能展示
- **Shader 渐变**：Hero 区域使用 WebGL shader 动态背景（可选降级为 CSS 渐变）

### 2.2 设计参考来源

| 来源 | 提取元素 |
|------|----------|
| 21st.dev | 组件精致度、细节打磨 |
| React Bits | 交互动画的细腻程度 |
| Bento Grids | 大小卡片混排的信息层级 |
| MotionSites / GSAP | 滚动驱动的叙事性动画 |
| Shader Gradient | Hero 区域视觉冲击力 |

---

## 3. 配色方案

### 3.1 主配色：Deep Slate × Violet Accent

从色彩数据库 **Fintech/Crypto** 和 **NFT/Web3** 方案融合定制：

| 角色 | Hex | CSS Token | 用途 |
|------|-----|-----------|------|
| Background | `#0A0A0F` | `--bg` | 页面底色 |
| Surface | `#13131A` | `--surface` | 卡片/容器底色 |
| Glass | `rgba(255,255,255,0.03)` | `--glass` | 玻璃卡片 |
| Primary | `#8B5CF6` | `--primary` | 主强调色（紫） |
| Accent | `#06B6D4` | `--accent` | 辅助强调色（青） |
| Foreground | `#F8FAFC` | `--fg` | 主文字 |
| Muted FG | `#94A3B8` | `--fg-muted` | 次要文字 |
| Border | `rgba(255,255,255,0.06)` | `--border` | 边框/分割线 |
| Success | `#22C55E` | `--success` | 成功/可用 |
| Error | `#EF4444` | `--error` | 错误/不可用 |

### 3.2 渐变系统

```
--gradient-primary: linear-gradient(135deg, #8B5CF6, #06B6D4)
--gradient-hero: linear-gradient(180deg, #0A0A0F 0%, #1A1A2E 50%, #0A0A0F 100%)
--gradient-card-hover: linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.1))
```

### 3.3 暗色模式策略

- **仅暗色模式**（与收藏夹偏好一致），不做亮色切换
- 文字对比度 ≥ WCAG AAA（白色文字在 #0A0A0F 上对比度 > 15:1）
- 玻璃卡片使用极低透明度避免视觉混乱

---

## 4. 字体方案

### 4.1 首选：Space Grotesk + Inter

| 用途 | 字体 | Weight | 备注 |
|------|------|--------|------|
| Display/Hero | Space Grotesk | 700 | 独特几何感，辨识度高 |
| H1-H3 | Space Grotesk | 600/500 | 与 Hero 同家族 |
| Body | Inter | 400 | 久经考验的可读性 |
| Code/Tag | JetBrains Mono | 400 | 技术标签、代码片段 |
| Label/Caption | Inter | 500 | uppercase + 0.05em tracking |

### 4.2 字体加载

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
```

### 4.3 字号层级

| 层级 | 字号 | 行高 | 字重 | 用途 |
|------|------|------|------|------|
| Display | 56-72px | 1.1 | 700 | Hero 大标题 |
| H1 | 36-48px | 1.2 | 600 | 页面标题 |
| H2 | 24-30px | 1.3 | 600 | 区块标题 |
| H3 | 18-20px | 1.4 | 500 | 卡片标题 |
| Body L | 18px | 1.6 | 400 | 引导语 |
| Body | 16px | 1.6 | 400 | 正文 |
| Caption | 14px | 1.5 | 400 | 辅助信息 |
| Code | 13px | 1.5 | 400 | 代码/标签 |

---

## 5. 布局架构：Bento Grid

### 5.1 首页布局

```
┌──────────────────────────────────────────────┐
│                  Navbar (fixed)               │
├──────────────────────────────────────────────┤
│                                              │
│              ┌─────────────────┐              │
│              │                 │              │
│              │   Hero Section  │              │
│              │ (Shader BG +    │              │
│              │  Name/Role/CTA) │              │
│              │                 │              │
│              └─────────────────┘              │
│                                              │
│  ┌────────────┐  ┌──────────────────────┐    │
│  │            │  │                      │    │
│  │  About Me  │  │   Skills & Tech      │    │
│  │  (2×1)     │  │   Stack (2×2)        │    │
│  │            │  │                      │    │
│  └────────────┘  └──────────────────────┘    │
│                                              │
│  ┌──────────────────────┐  ┌────────────┐    │
│  │                      │  │            │    │
│  │  Featured Project    │  │  GitHub    │    │
│  │  (2×2)               │  │  Stats     │    │
│  │                      │  │  (1×1)     │    │
│  └──────────────────────┘  └────────────┘    │
│                                              │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│  │Project 1│ │Project 2│ │Project 3│        │
│  │         │ │         │ │         │        │
│  └─────────┘ └─────────┘ └─────────┘        │
│                                              │
│              ┌─────────────────┐              │
│              │  Latest Blog    │              │
│              │  Posts (wide)   │              │
│              └─────────────────┘              │
│                                              │
│  ┌──────────────────────────────────────┐    │
│  │            Contact / Footer          │    │
│  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────┘
```

### 5.2 Bento 卡片规格

| 规格 | 宽高比 | 用途示例 |
|------|--------|----------|
| 1×1 (Square) | 1:1 | 技能图标、统计数字 |
| 2×1 (Wide) | 2:1 | 关于我、博客摘要 |
| 2×2 (Large) | 1:1 | 特色项目展示 |
| 3×1 (Hero) | 3:1 | 顶部 Hero |

### 5.3 响应式 Bento

- **Desktop (≥1024px)**：完整 Bento Grid，CSS Grid `grid-template-columns: repeat(4, 1fr)` + 不同 `grid-column/grid-row` span
- **Tablet (768-1023px)**：简化为 2 列 Bento
- **Mobile (<768px)**：单列堆叠，Bento 卡片变为等宽

---

## 6. 动效体系

### 6.1 动效层次

| 层级 | 技术 | 用途 | 时长 |
|------|------|------|------|
| **Hero Shader** | WebGL/GLSL（Three.js 或原生） 或 CSS `@property` 渐变动画 | Hero 背景动态效果 | 持续运行 |
| **Scroll Reveal** | GSAP ScrollTrigger 或 Framer Motion `useInView` | 内容区块入场 | 600ms |
| **Stagger** | Framer Motion `staggerChildren: 0.08` | 列表/网格 item 逐项入场 | 80ms/item |
| **Hover** | CSS `transition` + `transform` | 卡片悬停微交互 | 200ms |
| **Page Transition** | Framer Motion `AnimatePresence` | 路由切换过渡 | 300ms |

### 6.2 缓动函数

```
--ease-entry: cubic-bezier(0.22, 1, 0.36, 1)    /* 入场 */
--ease-exit: cubic-bezier(0.64, 0, 0.78, 0)     /* 离场（更快） */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1) /* 弹性 */
```

### 6.3 动效原则（遵循 UX 规则）

- 入场用 ease-out，离场用 ease-in
- 离场比入场快约 40%（~180ms vs ~300ms）
- 卡片 hover 使用 `scale(1.02)` + 边框发光，不改变布局尺寸
- 尊重 `prefers-reduced-motion`：关闭所有非必要动画
- 不做无限循环装饰动画（仅 loading 状态例外）

---

## 7. 页面设计详案

### 7.1 Navbar（固定顶部）

- 玻璃态半透明背景：`backdrop-blur-xl bg-opacity-60`
- Logo：`<Zhang />` 文字标识
- 菜单项：首页 / 作品 / 博客 / 关于 / 联系
- 移动端：汉堡菜单 → 全屏覆盖式导航
- 滚动行为：向下滚动时隐藏，向上滚动时显示

### 7.2 Hero 区域

- **背景**：Shader 动态渐变（紫色-青色-深蓝），降级方案为 CSS `@property` 动画渐变
- **内容**：
  - 小标签：`</>` 或 `Hello, I'm`
  - 大标题：姓名（Space Grotesk 700，56-72px）
  - 副标题：Typewriter 效果轮播 "Full-Stack Developer" / "UI Designer" / "Open Source Contributor"
  - CTA 按钮组：`[View My Work]` `[Download CV]`
- **动效**：标题从下方入场（opacity 0→1 + translateY 20→0），按钮延迟 200ms 入场

### 7.3 About Me（2×1 Bento Card）

- 左侧：个人头像（圆形，带紫色边框光晕）
- 右侧：简短自我介绍（2-3 句），下方放置社交链接图标

### 7.4 Skills & Tech Stack（2×2 Bento Card）

- 以图标 + 标签展示技术栈
- 分组：Frontend / Backend / DevOps / Tools
- 每个图标带 hover tooltip 显示熟练度
- 使用 JetBrains Mono 字体展示技术名称

### 7.5 Featured Project（2×2 Bento Card）

- 精选项目的大卡片
- 背景使用项目截图 + 深色渐变遮罩
- 叠加文字：项目名、一句话描述、技术标签、`[Live]` `[Code]` 链接

### 7.6 Project Grid（作品集页）

- Bento 不规则网格排列
- 每张卡片：
  - 默认：项目封面图 + 底部渐变遮罩 + 项目名
  - Hover：图片微缩放 + 遮罩变浅 + 详细信息滑入
- 顶部筛选栏：All / Web / Mobile / AI / Other
- 筛选时有 layout 动画（Framer Motion `layout` prop）

### 7.7 Blog 区块（首页摘要）/ 博客页

- **首页**：3 篇最新文章，水平卡片排列
- **博客页**：文章列表，左侧分类/标签筛选
- 每篇文章卡片：日期 + 标题 + 摘要 + 标签 + 阅读时间
- Hover：标题色变为 accent

### 7.8 Contact/Footer

- 邮箱 `mailto:` 链接（玻璃态按钮）
- 社交图标行：GitHub / Twitter / LinkedIn / 掘金 / 知乎
- 底部版权信息

---

## 8. 技术实现方案

### 8.1 项目结构

```
D:\personal-website/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── avatar.webp
│   ├── og-image.png
│   └── projects/
│       ├── project-1.webp
│       └── ...
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css              # Tailwind + CSS变量 + 字体
│   ├── data/
│   │   ├── profile.js         # 个人信息
│   │   ├── projects.js        # 项目数据
│   │   ├── skills.js          # 技能数据
│   │   └── blog-posts.js      # 博客文章
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── hero/
│   │   │   ├── HeroSection.jsx
│   │   │   └── ShaderBackground.jsx
│   │   ├── ui/
│   │   │   ├── BentoCard.jsx       # 通用Bento卡片
│   │   │   ├── GlassCard.jsx       # 玻璃态卡片
│   │   │   ├── Typewriter.jsx      # 打字机效果
│   │   │   ├── SectionTitle.jsx
│   │   │   ├── TagBadge.jsx
│   │   │   └── AnimatedSection.jsx # Scroll-triggered wrapper
│   │   ├── home/
│   │   │   ├── AboutSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── FeaturedProject.jsx
│   │   │   └── BlogPreview.jsx
│   │   ├── projects/
│   │   │   ├── ProjectFilter.jsx
│   │   │   └── ProjectCard.jsx
│   │   └── blog/
│   │       └── BlogCard.jsx
│   └── pages/
│       ├── HomePage.jsx
│       ├── ProjectsPage.jsx
│       ├── BlogPage.jsx
│       └── BlogPostPage.jsx
```

### 8.2 依赖清单

```json
{
  "dependencies": {
    "react": "^19",
    "react-dom": "^19",
    "react-router-dom": "^7",
    "framer-motion": "^12",
    "lucide-react": "^0.5"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4",
    "vite": "^6",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4"
  }
}
```

### 8.3 关键组件实现思路

**ShaderBackground.jsx**：
- 优先使用 Three.js + 自定义 GLSL shader（如 shadergradient.co 风格）
- 降级方案：CSS `@property` + 多个径向渐变 + `animation`
- Canvas 尺寸响应式，监听 `ResizeObserver`

**BentoCard.jsx**：
- 接收 `gridSpan`（如 `"col-span-2 row-span-1"`）控制尺寸
- 玻璃态默认样式 + hover 时边框渐显动画
- `whileHover={{ scale: 1.02 }}` Framer Motion

**AnimatedSection.jsx**：
- 通用 wrapper，使用 Framer Motion `useInView` + `motion.div`
- Props：`direction`（"up"/"left"/"right"）、`delay`、`once`
- 内置 `staggerChildren` 支持

### 8.4 数据驱动

所有个人信息、项目、技能、博客文章以 JS 对象存储，便于后续对接 CMS/API：

```js
// data/projects.js
export const projects = [
  {
    id: "ai-code-reviewer",
    title: "AI Code Reviewer",
    description: "...",
    tags: ["Python", "LLM", "GitHub API"],
    image: "/projects/ai-cr.webp",
    liveUrl: "...",
    codeUrl: "...",
    featured: true,
    category: "ai"
  },
  // ...
];
```

---

## 9. 后续扩展路径

| 阶段 | 内容 |
|------|------|
| **Phase 1** | 纯静态数据，Vercel/Netlify 部署 |
| **Phase 2** | 接入 MDX 博客系统（内容目录即博客） |
| **Phase 3** | 后台 CMS（如 Strapi/Contentful）+ 评论系统 |
| **Phase 4** | 国际化（中/英） + SEO 优化 |

---

## 10. 验证清单

- [x] 375px / 768px / 1024px / 1440px 均无横向滚动
- [x] WCAG AA 文字对比度（白底黑字 ≥4.5:1，暗色模式白字 ≥4.5:1）
- [x] focus ring 可见，Tab 键可导航
- [ ] `prefers-reduced-motion` 关闭非必要动画
- [ ] 无 emoji 作为图标（统一使用 Lucide）
- [ ] 图片使用 WebP + lazy loading
- [ ] 字体使用 `font-display: swap`
- [ ] Vite 构建产物 < 500KB（gzipped）
