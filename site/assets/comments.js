// 评论系统 - 支持多种第三方评论系统集成
class CommentSystem {
    constructor(options = {}) {
        this.type = options.type || 'giscus'; // 默认使用 giscus
        this.container = options.container || '#comments';
        this.config = options.config || {};
        this.init();
    }

    init() {
        const commentContainer = document.querySelector(this.container);
        if (!commentContainer) return;

        // 根据配置加载不同的评论系统
        switch (this.type) {
            case 'giscus':
                this.loadGiscus(commentContainer);
                break;
            case 'utterances':
                this.loadUtterances(commentContainer);
                break;
            case 'disqus':
                this.loadDisqus(commentContainer);
                break;
            case 'waline':
                this.loadWaline(commentContainer);
                break;
            default:
                this.loadDefaultComments(commentContainer);
        }
    }

    // Giscus 评论系统 (基于 GitHub Discussions)
    loadGiscus(container) {
        const script = document.createElement('script');
        script.src = 'https://giscus.app/client.js';
        script.setAttribute('data-repo', this.config.repo || 'your-username/your-repo');
        script.setAttribute('data-repo-id', this.config.repoId || '');
        script.setAttribute('data-category', this.config.category || 'General');
        script.setAttribute('data-category-id', this.config.categoryId || '');
        script.setAttribute('data-mapping', 'pathname');
        script.setAttribute('data-strict', '0');
        script.setAttribute('data-reactions-enabled', '1');
        script.setAttribute('data-emit-metadata', '0');
        script.setAttribute('data-input-position', 'bottom');
        script.setAttribute('data-theme', this.getTheme());
        script.setAttribute('data-lang', 'zh-CN');
        script.crossOrigin = 'anonymous';
        script.async = true;

        container.appendChild(script);

        // 监听主题变化
        this.watchThemeChange();
    }

    // Utterances 评论系统 (基于 GitHub Issues)
    loadUtterances(container) {
        const script = document.createElement('script');
        script.src = 'https://utteranc.es/client.js';
        script.setAttribute('repo', this.config.repo || 'your-username/your-repo');
        script.setAttribute('issue-term', 'pathname');
        script.setAttribute('theme', this.getUtterancesTheme());
        script.setAttribute('crossorigin', 'anonymous');
        script.async = true;

        container.appendChild(script);
        this.watchThemeChange();
    }

    // Disqus 评论系统
    loadDisqus(container) {
        window.disqus_config = function () {
            this.page.url = window.location.href;
            this.page.identifier = window.location.pathname;
        };

        const script = document.createElement('script');
        script.src = `https://${this.config.shortname || 'your-site'}.disqus.com/embed.js`;
        script.setAttribute('data-timestamp', +new Date());
        container.appendChild(script);
    }

    // Waline 评论系统 (轻量级、无后端依赖)
    loadWaline(container) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/@waline/client@v2/dist/waline.js';
        script.onload = () => {
            if (window.Waline) {
                window.Waline.init({
                    el: this.container,
                    serverURL: this.config.serverURL || 'https://your-waline-server.vercel.app',
                    path: window.location.pathname,
                    lang: 'zh-CN',
                    dark: 'auto',
                    meta: ['nick', 'mail', 'link'],
                    requiredMeta: ['nick'],
                    pageSize: 10,
                    wordLimit: [0, 1000],
                    emoji: [
                        'https://unpkg.com/@waline/emojis@1.1.0/weibo',
                        'https://unpkg.com/@waline/emojis@1.1.0/bilibili'
                    ]
                });
            }
        };
        document.head.appendChild(script);

        // 加载样式
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/@waline/client@v2/dist/waline.css';
        document.head.appendChild(link);
    }

    // 默认简易评论系统 (仅UI，需要后端支持)
    loadDefaultComments(container) {
        container.innerHTML = `
            <div class="comments-section">
                <h3 class="text-2xl font-bold mb-6 text-primary dark:text-white">
                    <i class="far fa-comments mr-2 text-accent"></i>评论区
                </h3>
                
                <!-- 评论表单 -->
                <div class="comment-form bg-white dark:bg-gray-800 rounded-xl p-6 mb-8 shadow-md">
                    <form id="commentForm">
                        <div class="grid md:grid-cols-2 gap-4 mb-4">
                            <input 
                                type="text" 
                                name="name" 
                                placeholder="昵称 *" 
                                required
                                class="px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 border-0 focus:ring-2 focus:ring-accent outline-none"
                            >
                            <input 
                                type="email" 
                                name="email" 
                                placeholder="邮箱（不会公开）*" 
                                required
                                class="px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 border-0 focus:ring-2 focus:ring-accent outline-none"
                            >
                        </div>
                        <textarea 
                            name="comment" 
                            rows="4" 
                            placeholder="写下你的评论..." 
                            required
                            class="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 border-0 focus:ring-2 focus:ring-accent outline-none mb-4"
                        ></textarea>
                        <div class="flex items-center justify-between">
                            <div class="text-sm text-gray-500 dark:text-gray-400">
                                支持 Markdown 语法
                            </div>
                            <button 
                                type="submit" 
                                class="px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition"
                            >
                                <i class="fas fa-paper-plane mr-2"></i>发表评论
                            </button>
                        </div>
                    </form>
                </div>
                
                <!-- 评论列表 -->
                <div id="commentsList" class="space-y-6">
                    <div class="text-center text-gray-500 dark:text-gray-400 py-8">
                        <i class="far fa-comment-dots text-4xl mb-3 opacity-50"></i>
                        <p>还没有评论，快来抢沙发吧！</p>
                    </div>
                </div>
            </div>
        `;

        // 绑定表单提交事件
        this.bindCommentForm();
    }

    // 绑定评论表单
    bindCommentForm() {
        const form = document.getElementById('commentForm');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const comment = {
                name: formData.get('name'),
                email: formData.get('email'),
                content: formData.get('comment'),
                timestamp: new Date().toISOString(),
                page: window.location.pathname
            };

            // 这里应该调用后端 API 保存评论
            console.log('提交评论:', comment);

            // 显示成功消息
            this.showMessage('评论提交成功！待审核后显示。', 'success');
            form.reset();
        });
    }

    // 显示消息提示
    showMessage(message, type = 'info') {
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            info: 'bg-blue-500'
        };

        const messageEl = document.createElement('div');
        messageEl.className = `fixed bottom-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300`;
        messageEl.textContent = message;
        document.body.appendChild(messageEl);

        setTimeout(() => {
            messageEl.style.opacity = '0';
            setTimeout(() => messageEl.remove(), 300);
        }, 3000);
    }

    // 获取当前主题
    getTheme() {
        return document.documentElement.classList.contains('dark') 
            ? 'dark' 
            : 'light';
    }

    // 获取 Utterances 主题
    getUtterancesTheme() {
        return document.documentElement.classList.contains('dark')
            ? 'github-dark'
            : 'github-light';
    }

    // 监听主题变化
    watchThemeChange() {
        const observer = new MutationObserver(() => {
            const theme = this.getTheme();
            
            // 更新 giscus 主题
            const giscusFrame = document.querySelector('iframe.giscus-frame');
            if (giscusFrame) {
                const message = {
                    setConfig: {
                        theme: theme
                    }
                };
                giscusFrame.contentWindow.postMessage({ giscus: message }, 'https://giscus.app');
            }

            // 更新 utterances 主题
            const utterancesFrame = document.querySelector('iframe.utterances-frame');
            if (utterancesFrame) {
                const theme = this.getUtterancesTheme();
                const message = {
                    type: 'set-theme',
                    theme: theme
                };
                utterancesFrame.contentWindow.postMessage(message, 'https://utteranc.es');
            }
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
}

// 导出评论系统
window.CommentSystem = CommentSystem;

// 使用示例：
// 1. Giscus (推荐)
/*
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
*/

// 2. Waline (轻量级)
/*
new CommentSystem({
    type: 'waline',
    container: '#comments',
    config: {
        serverURL: 'https://your-waline-server.vercel.app'
    }
});
*/

// 3. 默认简易评论系统
/*
new CommentSystem({
    type: 'default',
    container: '#comments'
});
*/

