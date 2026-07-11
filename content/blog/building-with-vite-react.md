---
title: 用 Vite + React 从零搭建个人网站的几点心得
date: 2026-07-04
excerpt: 从选型到部署，记录用 Vite + React + Tailwind 搭建这个个人网站过程中踩过的坑和学到的经验。
tags: [前端, React, Vite, 个人网站]
---

## 为什么要自己搭

市面上有很多现成的方案——Hexo、Hugo、WordPress、Notion + 发布工具。但我最后还是选择了从零手写。

原因很简单：**可控**。用别人的模板，改起来总有种"在别人家里装修"的感觉。自己写的东西，每一行 CSS、每一个组件都清楚是干什么的，想改随时改。

## 技术选型

### Vite

之前一直用 Create React App，但 CRA 已经不再维护了。换成 Vite 后最大的感受就是**快**——开发服务器秒启动，HMR 几乎无感。

```bash
npm create vite@latest my-site -- --template react
```

### Tailwind CSS v4

Tailwind 的"原子化 CSS"思路一开始我是抵触的，觉得 HTML 里塞一堆 class 很丑。但实际用起来发现：

- 不用想 class 命名（这其实是 CSS 里最累的事）
- 样式就在元素身上，不用切来切去找文件
- 配合组件化，复用根本不是问题

不过 Tailwind v4 的配置方式跟 v3 差别很大，升级成本不低。如果新项目直接上 v4 没问题，老项目迁移要谨慎。

### React Router v7

路由用的是 React Router v7。SPA 路由最关键的一点是**服务器必须配置 fallback**——所有路径都返回 `index.html`，否则刷新就 404。

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

这条 Nginx 规则花了我半小时才搞对。

## 踩过的坑

### 1. 中文文件名

博客文章用 `import.meta.glob` 批量导入。中文文件名在 Vite 构建时会被截断，导致页面找不到文章。**文件名老老实实用英文**，标题在 frontmatter 里写中文就行。

### 2. 第三方 API 的网络问题

头像用的是 DiceBear API（`api.dicebear.com`），在国内访问不稳定。解决方案是用 Nginx 反向代理：

```nginx
location /dicebear/ {
    proxy_pass https://api.dicebear.com/;
    proxy_set_header Host api.dicebear.com;
}
```

### 3. 浏览器缓存

Vite 构建的文件名自带 hash（如 `index-AbCdEf.js`），理论上改了内容就会换文件名，不存在缓存问题。但 Nginx 默认会给静态资源加 `expires` 头，导致 HTML 也被缓存。**把 HTML 的缓存关掉**，只缓存带 hash 的 JS/CSS。

## 部署

用的是阿里云轻量服务器 + 宝塔面板。构建完把 `dist/` 目录扔到 Nginx 根目录就行。

写了条一键脚本 `rebuild-website.sh`：

```bash
cd /www/wwwroot/z-yz.cn-source
npm run build
cp -r dist/* /www/wwwroot/z-yz.cn/
```

以后写完文章跑一遍就上线，全程不到 30 秒。

## 后续想做的

- [ ] 给博客加上 RSS
- [ ] 暗色模式下代码块的配色再调调
- [ ] 加个简单的全文搜索
- [ ] 评论系统（或者干脆不加，保持安静）

---

总结：自己搭网站的过程本身就是最好的学习。遇到问题、解决问题、记录下来——这就是这个网站存在的意义。
