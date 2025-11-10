// 搜索功能实现
class SiteSearch {
    constructor() {
        this.searchData = [];
        this.searchInput = null;
        this.searchResults = null;
        this.init();
    }

    init() {
        this.searchInput = document.querySelector('#searchInput, input[type="text"][placeholder*="搜索"]');
        if (!this.searchInput) return;

        this.createSearchModal();
        this.loadSearchData();
        this.bindEvents();
    }

    // 创建搜索模态框
    createSearchModal() {
        const modalHTML = `
            <div id="searchModal" class="fixed inset-0 bg-black/50 z-[100] hidden flex items-start justify-center pt-20 px-4">
                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col">
                    <div class="p-4 border-b dark:border-gray-700">
                        <div class="relative">
                            <input 
                                type="text" 
                                id="modalSearchInput"
                                placeholder="搜索文章、好物、旅行..." 
                                class="w-full px-12 py-3 rounded-lg bg-gray-100 dark:bg-gray-900 border-0 focus:ring-2 focus:ring-accent outline-none"
                                autocomplete="off"
                            >
                            <i class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                            <button id="closeSearch" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>
                    </div>
                    <div id="searchResults" class="flex-1 overflow-y-auto p-4">
                        <div class="text-center text-gray-500 dark:text-gray-400 py-8">
                            <i class="fas fa-search text-4xl mb-4 opacity-50"></i>
                            <p>输入关键词开始搜索</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.searchResults = document.getElementById('searchResults');
        this.modalSearchInput = document.getElementById('modalSearchInput');
    }

    // 加载搜索数据
    async loadSearchData() {
        // 这里应该从 JSON 文件或 API 加载数据
        // 现在我们使用示例数据
        this.searchData = [
            {
                title: '京都一日慢游：鸭川到清水寺',
                category: '旅行',
                url: 'post/kyoto.html',
                description: '在京都的街头漫步，从清晨的鸭川到傍晚的清水寺，感受这座古都的宁静与美好。',
                date: '2024-11-02',
                tags: ['京都', '日本', '旅行', '清水寺', '鸭川']
            },
            {
                title: '我的极简工作台布置指南',
                category: '生活',
                url: 'post/desk-setup.html',
                description: '打造一个舒适高效的工作空间，让每一天的工作都充满动力与创造力。',
                date: '2025-02-28',
                tags: ['工作台', '极简', '生活方式', '效率']
            },
            {
                title: 'Aer Day Sling 3 使用体验',
                category: '好物',
                url: '#',
                description: '一款完美的日常通勤包，简约设计与实用功能的完美结合。',
                price: '¥699',
                tags: ['背包', '通勤', 'Aer', '好物推荐']
            },
            {
                title: 'Sony α7 IV：我的旅行摄影搭档',
                category: '好物',
                url: '#',
                description: '全画幅微单的性能与便携性完美平衡，记录旅途中的每一个精彩瞬间。',
                price: '¥15,999',
                tags: ['相机', '摄影', 'Sony', '旅行']
            },
            {
                title: '手冲咖啡入门套装推荐',
                category: '好物',
                url: '#',
                description: '从器具到豆子，打造属于自己的咖啡时光，享受慢生活的仪式感。',
                price: '¥899',
                tags: ['咖啡', '手冲', '生活方式']
            },
            {
                title: '慢下来，和自己对话的三种方法',
                category: '感悟',
                url: '#',
                description: '在快节奏的生活中，学会慢下来，与自己对话，找到内心的平静与力量。',
                date: '2025-05-12',
                tags: ['感悟', '生活哲学', '慢生活']
            },
            {
                title: '接纳不完美，才是真正的成长',
                category: '感悟',
                url: '#',
                description: '人生没有完美，学会接纳自己的不完美，才能真正地成长与前行。',
                date: '2025-01-22',
                tags: ['成长', '感悟', '人生']
            },
            {
                title: '把房间打扫干净，是最低成本的自我掌控',
                category: '生活',
                url: '#',
                description: '整理空间就是整理心情，一个干净整洁的环境能带来内心的平静与力量。',
                date: '2025-03-18',
                tags: ['整理', '生活方式', '极简']
            }
        ];
    }

    // 绑定事件
    bindEvents() {
        const searchModal = document.getElementById('searchModal');
        const closeSearchBtn = document.getElementById('closeSearch');

        // 点击搜索输入框打开模态框
        if (this.searchInput) {
            this.searchInput.addEventListener('focus', (e) => {
                e.preventDefault();
                this.openSearchModal();
            });
        }

        // 关闭模态框
        if (closeSearchBtn) {
            closeSearchBtn.addEventListener('click', () => {
                this.closeSearchModal();
            });
        }

        // 点击背景关闭
        if (searchModal) {
            searchModal.addEventListener('click', (e) => {
                if (e.target === searchModal) {
                    this.closeSearchModal();
                }
            });
        }

        // 模态框搜索输入
        if (this.modalSearchInput) {
            this.modalSearchInput.addEventListener('input', (e) => {
                this.performSearch(e.target.value);
            });
        }

        // 键盘快捷键 Ctrl+K 或 Cmd+K
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.openSearchModal();
            }
            // ESC 关闭
            if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
                this.closeSearchModal();
            }
        });
    }

    // 打开搜索模态框
    openSearchModal() {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.remove('hidden');
            this.modalSearchInput.focus();
            document.body.style.overflow = 'hidden';
        }
    }

    // 关闭搜索模态框
    closeSearchModal() {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.add('hidden');
            this.modalSearchInput.value = '';
            this.searchResults.innerHTML = `
                <div class="text-center text-gray-500 dark:text-gray-400 py-8">
                    <i class="fas fa-search text-4xl mb-4 opacity-50"></i>
                    <p>输入关键词开始搜索</p>
                </div>
            `;
            document.body.style.overflow = '';
        }
    }

    // 执行搜索
    performSearch(query) {
        if (!query.trim()) {
            this.searchResults.innerHTML = `
                <div class="text-center text-gray-500 dark:text-gray-400 py-8">
                    <i class="fas fa-search text-4xl mb-4 opacity-50"></i>
                    <p>输入关键词开始搜索</p>
                </div>
            `;
            return;
        }

        const results = this.searchData.filter(item => {
            const searchText = `${item.title} ${item.description} ${item.category} ${item.tags?.join(' ')}`.toLowerCase();
            return searchText.includes(query.toLowerCase());
        });

        this.displayResults(results, query);
    }

    // 显示搜索结果
    displayResults(results, query) {
        if (results.length === 0) {
            this.searchResults.innerHTML = `
                <div class="text-center text-gray-500 dark:text-gray-400 py-8">
                    <i class="fas fa-search-minus text-4xl mb-4 opacity-50"></i>
                    <p>未找到与 "<strong>${query}</strong>" 相关的内容</p>
                    <p class="text-sm mt-2">试试其他关键词吧</p>
                </div>
            `;
            return;
        }

        const categoryColors = {
            '好物': 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
            '旅行': 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
            '生活': 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300',
            '感悟': 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300'
        };

        const resultsHTML = `
            <div class="mb-4 text-sm text-gray-600 dark:text-gray-400">
                找到 <strong>${results.length}</strong> 条结果
            </div>
            <div class="space-y-3">
                ${results.map(item => `
                    <a href="${item.url}" class="block p-4 rounded-lg bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition group">
                        <div class="flex items-start gap-3">
                            <div class="flex-1">
                                <div class="flex items-center gap-2 mb-2">
                                    <span class="inline-block px-2 py-1 ${categoryColors[item.category] || 'bg-gray-100 text-gray-600'} rounded text-xs font-medium">
                                        ${item.category}
                                    </span>
                                    ${item.price ? `<span class="text-accent font-bold text-sm">${item.price}</span>` : ''}
                                    ${item.date ? `<span class="text-xs text-gray-500 dark:text-gray-400">${item.date}</span>` : ''}
                                </div>
                                <h3 class="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-accent transition">
                                    ${this.highlightText(item.title, query)}
                                </h3>
                                <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                                    ${this.highlightText(item.description, query)}
                                </p>
                            </div>
                            <i class="fas fa-chevron-right text-gray-400 group-hover:text-accent transition"></i>
                        </div>
                    </a>
                `).join('')}
            </div>
        `;

        this.searchResults.innerHTML = resultsHTML;
    }

    // 高亮搜索关键词
    highlightText(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark class="bg-accent/20 text-accent">$1</mark>');
    }
}

// 页面加载完成后初始化搜索
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new SiteSearch();
    });
} else {
    new SiteSearch();
}

