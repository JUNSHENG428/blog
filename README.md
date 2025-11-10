# 生活志 - 个人生活博客网站

> 把生活过成喜欢的样子 - 分享好物推荐、旅行故事、生活方式与人生感悟

<p align="center">
  <img src="site/assets/favicon.svg" alt="生活志" width="120">
</p>

<p align="center">
  <a href="#特性">特性</a> •
  <a href="#快速开始">快速开始</a> •
  <a href="#项目结构">项目结构</a> •
  <a href="#功能说明">功能说明</a> •
  <a href="#技术栈">技术栈</a> •
  <a href="#部署">部署</a>
</p>

---

## ✨ 特性

- 🎨 **现代化设计** - 采用 Tailwind CSS 打造的精美 UI
- 🌙 **暗色模式** - 支持明暗主题自动切换
- 📱 **响应式布局** - 完美适配各种设备
- ⚡ **PWA 支持** - 可安装为原生应用，支持离线访问
- 🔍 **全站搜索** - 快速找到想要的内容（Ctrl/Cmd + K）
- 🎯 **SEO 优化** - 完善的 meta 标签和 sitemap
- 💬 **评论系统** - 支持多种第三方评论系统集成
- 📊 **性能优化** - 图片懒加载、Service Worker 缓存
- 🎭 **平滑动画** - 页面过渡和交互动画
- 🌐 **多语言支持** - 预留国际化接口

## 🚀 快速开始

### 本地开发

1. **克隆项目**
```bash
git clone https://github.com/yourusername/life-journal.git
cd life-journal
```

2. **使用 Docker 运行**（推荐）
```bash
docker-compose up
```
访问 `http://localhost:8080`

3. **或使用本地服务器**
```bash
cd site
# 使用 Python
python -m http.server 8080

# 或使用 Node.js
npx serve -p 8080
```

### 在线访问

- 🌐 **主站**: [https://your-domain.com](https://your-domain.com)
- 📱 **PWA**: 可直接在浏览器安装为应用

## 📁 项目结构

```
life-journal/
├── site/                      # 网站根目录
│   ├── index.html            # 首页
│   ├── about.html            # 关于页面
│   ├── goods.html            # 好物推荐
│   ├── travel.html           # 旅行记录
│   ├── life.html             # 生活方式
│   ├── thoughts.html         # 人生感悟
│   ├── 404.html              # 404 页面
│   ├── manifest.json         # PWA 配置
│   ├── sw.js                 # Service Worker
│   ├── robots.txt            # 搜索引擎配置
│   ├── sitemap.xml           # 站点地图
│   │
│   ├── assets/               # 资源文件
│   │   ├── common.js         # 通用脚本
│   │   ├── search.js         # 搜索功能
│   │   ├── comments.js       # 评论系统
│   │   ├── loading.css       # 加载动画
│   │   └── favicon.svg       # 网站图标
│   │
│   └── post/                 # 文章目录
│       ├── kyoto.html        # 京都游记
│       └── desk-setup.html   # 工作台布置
│
├── docker-compose.yml        # Docker 配置
└── README.md                 # 项目文档
```

## 🎯 功能说明

### 1. PWA (渐进式Web应用)

网站支持 PWA 功能，用户可以：
- 将网站添加到主屏幕
- 离线访问已缓存的内容
- 接收推送通知（可选）

**配置文件**: `site/manifest.json` 和 `site/sw.js`

### 2. 全站搜索

使用快捷键 `Ctrl/Cmd + K` 打开搜索面板，快速查找：
- 文章标题
- 内容摘要
- 标签和分类

**实现文件**: `site/assets/search.js`

### 3. 评论系统

支持多种评论系统集成：
- **Giscus** (推荐) - 基于 GitHub Discussions
- **Utterances** - 基于 GitHub Issues
- **Waline** - 轻量级无后端方案
- **Disqus** - 传统评论系统
- **自定义** - 简易评论UI

**配置示例**:
```javascript
// 在文章页面添加评论
new CommentSystem({
    type: 'giscus',
    container: '#comments',
    config: {
        repo: 'your-username/your-repo',
        repoId: 'your-repo-id',
        category: 'General',
        categoryId: 'your-category-id'
    }
});
```

### 4. 暗色模式

自动检测系统主题偏好，也可手动切换：
- 点击导航栏中的月亮/太阳图标
- 设置会保存到 localStorage

### 5. 响应式设计

完美适配各种设备：
- 📱 移动端（< 768px）
- 📲 平板（768px - 1024px）
- 💻 桌面端（> 1024px）

## 🛠 技术栈

- **前端框架**: 纯HTML5 + CSS3 + JavaScript (ES6+)
- **CSS 框架**: Tailwind CSS 3.x (CDN)
- **图标库**: Font Awesome 6.4
- **PWA**: Service Worker API
- **构建工具**: 无需构建，开箱即用
- **部署**: Docker / Vercel / Netlify / GitHub Pages

## 📝 内容管理

### 添加新文章

1. 在 `site/post/` 目录创建新的 HTML 文件
2. 使用现有文章作为模板
3. 更新 `site/assets/search.js` 中的搜索数据
4. 更新 `site/sitemap.xml`

### 自定义样式

主题颜色定义在每个页面的 Tailwind 配置中：
```javascript
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#0F172A',  // 主色调
                accent: '#14B8A6'    // 强调色
            }
        }
    }
}
```

## 🚢 部署

### 方式一: Vercel (推荐)

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
cd site
vercel --prod
```

### 方式二: Netlify

1. 连接 GitHub 仓库
2. 构建设置:
   - Build command: (留空)
   - Publish directory: `site`
3. 点击 Deploy

### 方式三: GitHub Pages

```bash
# 1. 推送代码到 GitHub
git push origin main

# 2. 在仓库设置中启用 GitHub Pages
# Source: main 分支 / site 文件夹
```

### 方式四: Docker

```bash
# 构建镜像
docker build -t life-journal .

# 运行容器
docker run -d -p 8080:80 life-journal
```

## 📊 SEO 优化

网站已做以下 SEO 优化：
- ✅ 完整的 meta 标签
- ✅ Open Graph 协议支持
- ✅ Twitter Card 支持
- ✅ 语义化 HTML 结构
- ✅ sitemap.xml
- ✅ robots.txt
- ✅ 图片 alt 属性
- ✅ 结构化数据（JSON-LD）

## 🔧 配置说明

### Service Worker 缓存策略

编辑 `site/sw.js` 修改缓存策略：
```javascript
const CACHE_VERSION = 'v1.0.0';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    // 添加更多需要缓存的资源
];
```

### 搜索数据

编辑 `site/assets/search.js` 中的 `searchData` 数组：
```javascript
this.searchData = [
    {
        title: '文章标题',
        category: '分类',
        url: 'post/article.html',
        description: '文章描述',
        tags: ['标签1', '标签2']
    }
];
```

## 📱 浏览器支持

- Chrome / Edge (推荐)
- Firefox
- Safari 
- Opera
- 移动浏览器

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👤 作者

**生活志团队**
- 网站: [https://your-domain.com](https://your-domain.com)
- 邮箱: hello@lifejournal.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

<p align="center">
  用 ❤️ 制作 | © 2024 生活志 
</p>
