// 全局变量
let articles = [];
let currentFilter = 'all';
let currentArticle = null;

// DOM元素
const articleModal = document.getElementById('article-modal');
const articleDetail = document.getElementById('article-detail');
const articleList = document.getElementById('article-list');
const articleDetailContent = document.getElementById('article-detail-content');
const closeButtons = document.querySelectorAll('.close');
const backBtn = document.getElementById('back-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

// 加载文章数据
async function loadArticles() {
    try {
        const response = await fetch('content/articles.json');
        const data = await response.json();
        articles = data.articles;
        renderArticleList();
    } catch (error) {
        console.error('加载文章数据失败:', error);
        articleList.innerHTML = '<p>加载文章数据失败，请稍后重试。</p>';
    }
}

// 点击事件：打开文章列表
document.querySelector('.book').addEventListener('click', openArticleModal);
document.querySelector('.laptop').addEventListener('click', openArticleModal);

// 点击事件：关闭模态窗口
closeButtons.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// 点击事件：返回文章列表
backBtn.addEventListener('click', showArticleList);

// 点击事件：筛选文章
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderArticleList();
    });
});

// 点击模态窗口外部关闭
window.addEventListener('click', (e) => {
    if (e.target === articleModal) {
        closeModal();
    }
    if (e.target === articleDetail) {
        closeModal();
    }
});

// 打开文章列表模态窗口
function openArticleModal() {
    articleModal.classList.remove('hidden');
    renderArticleList();
}

// 关闭模态窗口
function closeModal() {
    articleModal.classList.add('hidden');
    articleDetail.classList.add('hidden');
    currentArticle = null;
}

// 渲染文章列表
function renderArticleList() {
    const filteredArticles = currentFilter === 'all' 
        ? articles 
        : articles.filter(article => article.tags.includes(currentFilter));
    
    articleList.innerHTML = filteredArticles.map(article => `
        <div class="article-card" data-id="${article.id}">
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
            <div class="article-meta">
                <span>${article.date}</span>
                <div class="tags">
                    ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // 添加点击事件
    document.querySelectorAll('.article-card').forEach(card => {
        card.addEventListener('click', () => {
            const articleId = parseInt(card.dataset.id);
            showArticleDetail(articleId);
        });
    });
}

// 显示文章详情
function showArticleDetail(articleId) {
    currentArticle = articles.find(article => article.id === articleId);
    if (!currentArticle) return;
    
    articleDetailContent.innerHTML = `
        <h1>${currentArticle.title}</h1>
        <div class="meta">
            <span>${currentArticle.date}</span>
            <div class="tags">
                ${currentArticle.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
        <div class="content">
            ${currentArticle.content.split('\n').map(p => `<p>${p}</p>`).join('')}
        </div>
    `;
    
    articleModal.classList.add('hidden');
    articleDetail.classList.remove('hidden');
}

// 显示文章列表
function showArticleList() {
    articleDetail.classList.add('hidden');
    articleModal.classList.remove('hidden');
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 加载文章数据
    loadArticles();
    
    // 为SVG中的可点击元素添加样式和事件
    const book = document.querySelector('.book');
    const laptop = document.querySelector('.laptop');
    
    if (book) {
        book.style.cursor = 'pointer';
        book.addEventListener('mouseenter', () => {
            book.style.filter = 'brightness(1.2)';
        });
        book.addEventListener('mouseleave', () => {
            book.style.filter = 'brightness(1)';
        });
    }
    
    if (laptop) {
        laptop.style.cursor = 'pointer';
        laptop.addEventListener('mouseenter', () => {
            laptop.style.filter = 'brightness(1.2)';
        });
        laptop.addEventListener('mouseleave', () => {
            laptop.style.filter = 'brightness(1)';
        });
    }
});
