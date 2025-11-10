// Service Worker for Progressive Web App
const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `lifejournal-${CACHE_VERSION}`;

const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/about.html',
    '/assets/common.js',
    '/assets/favicon.svg',
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// 安装 Service Worker
self.addEventListener('install', (event) => {
    console.log('[SW] Installing Service Worker...', CACHE_VERSION);
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[SW] Caching static assets');
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

// 激活 Service Worker
self.addEventListener('activate', (event) => {
    console.log('[SW] Activating Service Worker...', CACHE_VERSION);
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_NAME)
                    .map((name) => {
                        console.log('[SW] Deleting old cache:', name);
                        return caches.delete(name);
                    })
            );
        })
    );
    self.clients.claim();
});

// 拦截网络请求
self.addEventListener('fetch', (event) => {
    // 跳过非 GET 请求
    if (event.request.method !== 'GET') return;

    // 跳过 Chrome 扩展请求
    if (event.request.url.startsWith('chrome-extension://')) return;

    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            // 如果缓存中有，先返回缓存，同时更新缓存
            if (cachedResponse) {
                // 后台更新缓存
                fetch(event.request).then((response) => {
                    if (response && response.status === 200) {
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, response);
                        });
                    }
                });
                return cachedResponse;
            }

            // 缓存中没有，从网络获取
            return fetch(event.request)
                .then((response) => {
                    // 检查是否是有效响应
                    if (!response || response.status !== 200 || response.type === 'error') {
                        return response;
                    }

                    // 克隆响应，一份给浏览器，一份存入缓存
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });

                    return response;
                })
                .catch(() => {
                    // 网络请求失败，返回离线页面
                    if (event.request.mode === 'navigate') {
                        return caches.match('/404.html');
                    }
                });
        })
    );
});

// 后台同步
self.addEventListener('sync', (event) => {
    console.log('[SW] Background sync:', event.tag);
    if (event.tag === 'sync-data') {
        event.waitUntil(syncData());
    }
});

// 推送通知
self.addEventListener('push', (event) => {
    console.log('[SW] Push notification received');
    const options = {
        body: event.data ? event.data.text() : '您有新的内容更新',
        icon: '/assets/icon-192.png',
        badge: '/assets/badge.png',
        vibrate: [200, 100, 200],
        data: {
            url: '/'
        }
    };

    event.waitUntil(
        self.registration.showNotification('生活志', options)
    );
});

// 点击通知
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data.url || '/')
    );
});

// 同步数据函数
async function syncData() {
    try {
        // 这里可以添加数据同步逻辑
        console.log('[SW] Data synced successfully');
        return Promise.resolve();
    } catch (error) {
        console.error('[SW] Sync failed:', error);
        return Promise.reject(error);
    }
}

