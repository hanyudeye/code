// 文章数据
const articles = [
    {
        id: 1,
        title: "窗边的风景",
        summary: "坐在高高的写字楼里，透过窗户，看着远处的路、江，思绪万千...",
        date: "2024-01-15",
        tags: ["生活", "随笔"],
        content: `<p>每天坐在写字楼的窗边，看着窗外的风景，总有一种说不出的感觉。</p>
                 <p>远处的道路上，车辆来来往往，像是城市跳动的脉搏。江面上，船只缓缓驶过，留下一道道波纹。</p>
                 <p>桌子上的花草在阳光下显得格外生机勃勃，给这个办公空间增添了一抹自然的气息。</p>
                 <p>有时候，我会想象自己是那些车辆中的一辆，或是江面上的一艘船，自由地行驶在广阔的天地间。</p>
                 <p>但更多时候，我享受这种静观的状态，看着窗外的世界，思考着生活的意义。</p>`
    },
    {
        id: 2,
        title: "城市的节奏",
        summary: "从高处俯瞰，城市的交通就像一首永不停歇的交响曲...",
        date: "2024-01-10",
        tags: ["技术", "随笔"],
        content: `<p>从28楼的窗户望下去，城市的交通就像一首精心编排的交响曲。</p>
                 <p>红色的轿车像急促的小提琴，绿色的卡车像沉稳的大提琴，金色的公交车像悠扬的长笛。</p>
                 <p>它们在道路上交织、分离，形成一幅动态的画面。</p>
                 <p>江面上的船只则像是另一个声部，缓慢而有节奏地移动着，与陆地上的喧嚣形成鲜明对比。</p>
                 <p>这种对比让我想到，生活不也是这样吗？有时候需要快节奏，有时候需要慢下来。</p>`
    },
    {
        id: 3,
        title: "自然的馈赠",
        summary: "即使在钢铁森林中，自然依然以它的方式存在...",
        date: "2024-01-05",
        tags: ["生活"],
        content: `<p>办公室里的这盆花，是我从花市淘来的。每天给它浇水，看着它慢慢长大，成了我工作中的一种乐趣。</p>
                 <p>透过窗户，远处的树木郁郁葱葱，江水清澈见底。这些自然元素，让冰冷的写字楼有了温度。</p>
                 <p>我常常想，人类建造了这么多高楼大厦，但最终还是离不开自然。</p>
                 <p>也许，这就是为什么我会在这里放一盆花，在窗边放一盆绿植。</p>
                 <p>它们提醒我，无论工作多忙，都要记得抬头看看窗外的风景，感受自然的美好。</p>`
    },
    {
        id: 4,
        title: "思考的角落",
        summary: "这个靠窗的位置，成了我思考和创作的最佳角落...",
        date: "2024-01-01",
        tags: ["技术", "生活"],
        content: `<p>很多人问我，为什么总是选择靠窗的位置。</p>
                 <p>我说，因为这里可以看到整个城市。</p>
                 <p>从这个角度，我可以看到道路的延伸，看到江水的流向，看到树木的生长。</p>
                 <p>这些景象给了我很多灵感。当我遇到难题时，我会看看窗外，让思绪随着车辆一起流动。</p>
                 <p>当我需要创作时，我会看看远处的风景，让想象力随着船只一起远航。</p>
                 <p>这个角落，不只是一个办公位置，更是我思考和创作的源泉。</p>`
    }
];

// 全局变量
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
            ${currentArticle.content}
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
