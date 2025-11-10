// 通用功能脚本

// ========== 主题切换 ==========
function initTheme() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        html.classList.add('dark');
    }
}

function toggleTheme() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
}

// ========== 返回顶部按钮 ==========
function createBackToTop() {
    // 创建返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-accent text-white rounded-full shadow-lg hover:bg-accent/90 transition-all duration-300 z-40 opacity-0 invisible';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.setAttribute('aria-label', '返回顶部');
    document.body.appendChild(backToTopBtn);
    
    // 显示/隐藏按钮
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== 阅读进度指示器 ==========
function createReadingProgress() {
    // 创建进度条
    const progressBar = document.createElement('div');
    progressBar.id = 'readingProgress';
    progressBar.className = 'fixed top-0 left-0 h-1 bg-accent z-50 transition-all duration-150';
    progressBar.style.width = '0%';
    document.body.appendChild(progressBar);
    
    // 更新进度
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        
        progressBar.style.width = Math.min(scrollPercent, 100) + '%';
    });
}

// ========== 图片查看器 ==========
function createImageViewer() {
    // 创建图片查看器容器
    const viewerHTML = `
        <div id="imageViewer" class="fixed inset-0 bg-black/90 z-50 hidden flex items-center justify-center p-4">
            <button id="closeViewer" class="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full transition" aria-label="关闭">
                <i class="fas fa-times text-white text-xl"></i>
            </button>
            <button id="prevImage" class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full transition" aria-label="上一张">
                <i class="fas fa-chevron-left text-white text-xl"></i>
            </button>
            <button id="nextImage" class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full transition" aria-label="下一张">
                <i class="fas fa-chevron-right text-white text-xl"></i>
            </button>
            <img id="viewerImage" class="max-w-full max-h-full object-contain" alt="查看图片">
            <div id="imageCaption" class="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center px-4"></div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', viewerHTML);
    
    const viewer = document.getElementById('imageViewer');
    const viewerImage = document.getElementById('viewerImage');
    const closeBtn = document.getElementById('closeViewer');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');
    const caption = document.getElementById('imageCaption');
    
    let currentImages = [];
    let currentIndex = 0;
    
    // 关闭查看器
    function closeViewer() {
        viewer.classList.add('hidden');
        document.body.style.overflow = '';
    }
    
    // 显示图片
    function showImage(index) {
        if (index >= 0 && index < currentImages.length) {
            currentIndex = index;
            const img = currentImages[index];
            viewerImage.src = img.src;
            caption.textContent = img.alt || '';
            
            prevBtn.style.display = index > 0 ? 'block' : 'none';
            nextBtn.style.display = index < currentImages.length - 1 ? 'block' : 'none';
        }
    }
    
    // 绑定事件
    closeBtn.addEventListener('click', closeViewer);
    viewer.addEventListener('click', (e) => {
        if (e.target === viewer) closeViewer();
    });
    
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showImage(currentIndex - 1);
    });
    
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showImage(currentIndex + 1);
    });
    
    // 键盘导航
    document.addEventListener('keydown', (e) => {
        if (!viewer.classList.contains('hidden')) {
            if (e.key === 'Escape') closeViewer();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        }
    });
    
    // 为文章中的图片添加点击事件
    document.addEventListener('DOMContentLoaded', () => {
        const articleImages = document.querySelectorAll('article img, .prose img, main img:not(#viewerImage)');
        currentImages = Array.from(articleImages);
        
        articleImages.forEach((img, index) => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                viewer.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                showImage(index);
            });
        });
    });
}

// ========== 移动端菜单 ==========
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });
    }
}

// ========== 平滑滚动 ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    // 关闭移动端菜单
                    const mobileMenu = document.getElementById('mobileMenu');
                    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });
}

// ========== 导航栏滚动效果 ==========
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                navbar.classList.add('shadow-lg');
            } else {
                navbar.classList.remove('shadow-lg');
            }
        });
    }
}

// ========== 设置当前年份 ==========
function setCurrentYear() {
    const yearElements = document.querySelectorAll('#currentYear');
    yearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

// ========== 懒加载图片增强 ==========
function enhanceImageLoading() {
    // 为尚未加载的图片添加加载动画
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        if (!img.complete) {
            img.classList.add('opacity-0', 'transition-opacity', 'duration-300');
            img.addEventListener('load', () => {
                img.classList.remove('opacity-0');
            });
        }
    });
}

// ========== 初始化所有功能 ==========
function initAll() {
    // 基础功能
    initTheme();
    setCurrentYear();
    
    // 导航和交互
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    
    // 增强功能
    createBackToTop();
    createReadingProgress();
    createImageViewer();
    enhanceImageLoading();
    
    // 主题切换按钮
    const themeToggles = document.querySelectorAll('#themeToggle, #mobileThemeToggle');
    themeToggles.forEach(toggle => {
        if (toggle) {
            toggle.addEventListener('click', toggleTheme);
        }
    });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

// 导出函数供外部使用
window.LifeJournal = {
    initTheme,
    toggleTheme,
    createBackToTop,
    createReadingProgress,
    createImageViewer
};

