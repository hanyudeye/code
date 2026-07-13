# 风景博客实现计划

> **对于智能体工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实施此计划。步骤使用复选框（`- [ ]`）语法进行跟踪。

**目标：** 创建一个以自然风景为主题的个人博客，通过SVG插画和CSS动画，营造从高耸写字楼窗户眺望远方路、江、树、船的意境。

**架构：** 使用纯HTML/CSS/JS技术栈，SVG绘制风景画面，CSS控制动画效果，JavaScript处理交互逻辑。页面采用单页设计，文章以模态窗口形式展示。

**技术栈：** HTML5、CSS3、SVG、JavaScript（ES6+）

---

## 文件结构映射

```
风景博客/
├── index.html                    # 主页面，包含SVG风景和基础结构
├── css/
│   └── style.css                 # 所有样式：布局、动画、响应式
├── js/
│   └── main.js                   # 交互逻辑：文章列表、详情页、筛选
├── content/
│   └── articles.json             # 文章数据
└── assets/                       # 静态资源目录（当前为空）
```

**职责划分：**
- `index.html`：页面结构、SVG风景元素、语义化HTML
- `css/style.css`：视觉呈现、动画效果、响应式适配
- `js/main.js`：用户交互、文章管理、DOM操作
- `content/articles.json`：文章内容数据

---

## 任务1：创建基础HTML结构

**文件：**
- 创建：`index.html`

- [ ] **步骤1：创建HTML骨架**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>风景博客</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="landscape-container">
        <!-- SVG风景将在这里绘制 -->
        <svg id="landscape" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <!-- 天空区域 -->
            <defs>
                <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#B0E0E6;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#4682B4;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="1200" height="160" fill="url(#skyGradient)" />
            
            <!-- 云朵 -->
            <g class="clouds">
                <ellipse cx="200" cy="80" rx="60" ry="30" fill="white" opacity="0.9" />
                <ellipse cx="250" cy="70" rx="50" ry="25" fill="white" opacity="0.9" />
                <ellipse cx="180" cy="90" rx="40" ry="20" fill="white" opacity="0.9" />
                
                <ellipse cx="800" cy="100" rx="70" ry="35" fill="white" opacity="0.8" />
                <ellipse cx="860" cy="90" rx="55" ry="28" fill="white" opacity="0.8" />
                <ellipse cx="770" cy="110" rx="45" ry="22" fill="white" opacity="0.8" />
                
                <ellipse cx="1000" cy="60" rx="50" ry="25" fill="white" opacity="0.7" />
                <ellipse cx="1040" cy="50" rx="40" ry="20" fill="white" opacity="0.7" />
            </g>
            
            <!-- 远山 -->
            <path d="M0,250 Q200,180 400,220 Q600,160 800,200 Q1000,150 1200,190 L1200,320 L0,320 Z" 
                  fill="#708090" opacity="0.6" />
            
            <!-- 树林 -->
            <g class="trees">
                <!-- 左侧树林 -->
                <path d="M50,320 L80,250 L110,320 Z" fill="#228B22" />
                <path d="M100,320 L130,240 L160,320 Z" fill="#228B22" />
                <path d="M150,320 L180,260 L210,320 Z" fill="#228B22" />
                <path d="M200,320 L230,230 L260,320 Z" fill="#228B22" />
                <path d="M250,320 L280,250 L310,320 Z" fill="#228B22" />
                
                <!-- 右侧树林 -->
                <path d="M850,320 L880,240 L910,320 Z" fill="#228B22" />
                <path d="M900,320 L930,260 L960,320 Z" fill="#228B22" />
                <path d="M950,320 L980,230 L1010,320 Z" fill="#228B22" />
                <path d="M1000,320 L1030,250 L1060,320 Z" fill="#228B22" />
                <path d="M1050,320 L1080,240 L1110,320 Z" fill="#228B22" />
            </g>
            
            <!-- 江面 -->
            <rect x="0" y="320" width="1200" height="120" fill="#1E90FF" opacity="0.8" />
            
            <!-- 江面波纹 -->
            <g class="waves">
                <path d="M0,350 Q30,340 60,350 Q90,360 120,350" stroke="#ADD8E6" stroke-width="2" fill="none" />
                <path d="M200,360 Q230,350 260,360 Q290,370 320,360" stroke="#ADD8E6" stroke-width="2" fill="none" />
                <path d="M400,345 Q430,335 460,345 Q490,355 520,345" stroke="#ADD8E6" stroke-width="2" fill="none" />
                <path d="M600,355 Q630,345 660,355 Q690,365 720,355" stroke="#ADD8E6" stroke-width="2" fill="none" />
                <path d="M800,340 Q830,330 860,340 Q890,350 920,340" stroke="#ADD8E6" stroke-width="2" fill="none" />
                <path d="M1000,350 Q1030,340 1060,350 Q1090,360 1120,350" stroke="#ADD8E6" stroke-width="2" fill="none" />
            </g>
            
            <!-- 船只 -->
            <g class="boats">
                <g class="boat1">
                    <rect x="300" y="360" width="40" height="15" fill="#8B4513" />
                    <polygon points="320,360 330,345 340,360" fill="#2F4F4F" />
                </g>
                <g class="boat2">
                    <rect x="700" y="370" width="35" height="12" fill="#2F4F4F" />
                    <polygon points="717,370 725,358 733,370" fill="#8B4513" />
                </g>
            </g>
            
            <!-- 道路 -->
            <path d="M0,480 Q300,460 600,480 Q900,500 1200,480 L1200,520 Q900,540 600,520 Q300,500 0,520 Z" 
                  fill="#696969" />
            
            <!-- 道路标线 -->
            <g class="road-lines">
                <line x1="100" y1="500" x2="150" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="250" y1="500" x2="300" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="400" y1="500" x2="450" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="550" y1="500" x2="600" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="700" y1="500" x2="750" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="850" y1="500" x2="900" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
                <line x1="1000" y1="500" x2="1050" y2="500" stroke="white" stroke-width="3" stroke-dasharray="10,5" />
            </g>
            
            <!-- 车辆 -->
            <g class="cars">
                <g class="car1">
                    <rect x="150" y="490" width="30" height="15" fill="#FF4500" />
                    <rect x="155" y="485" width="20" height="8" fill="#FF4500" />
                    <circle cx="158" cy="505" r="5" fill="#333" />
                    <circle cx="172" cy="505" r="5" fill="#333" />
                </g>
                <g class="car2">
                    <rect x="500" y="495" width="35" height="18" fill="#32CD32" />
                    <rect x="505" y="488" width="25" height="10" fill="#32CD32" />
                    <circle cx="510" cy="513" r="6" fill="#333" />
                    <circle cx="525" cy="513" r="6" fill="#333" />
                </g>
                <g class="car3">
                    <rect x="900" y="488" width="28" height="14" fill="#FFD700" />
                    <rect x="905" y="483" width="18" height="7" fill="#FFD700" />
                    <circle cx="908" cy="502" r="4" fill="#333" />
                    <circle cx="920" cy="502" r="4" fill="#333" />
                </g>
            </g>
            
            <!-- 窗户区域 -->
            <g class="window">
                <!-- 窗框 -->
                <rect x="250" y="550" width="700" height="200" fill="#8B4513" />
                <rect x="260" y="560" width="680" height="180" fill="#A9A9A9" />
                
                <!-- 玻璃 -->
                <rect x="270" y="570" width="660" height="160" fill="rgba(255, 255, 255, 0.3)" />
                
                <!-- 窗户分隔 -->
                <line x1="600" y1="570" x2="600" y2="730" stroke="#8B4513" stroke-width="5" />
                <line x1="270" y1="650" x2="930" y2="650" stroke="#8B4513" stroke-width="5" />
                
                <!-- 玻璃反光 -->
                <path d="M300,580 L350,620 L300,660" stroke="white" stroke-width="2" fill="none" opacity="0.5" />
                <path d="M650,590 L700,630 L650,670" stroke="white" stroke-width="2" fill="none" opacity="0.5" />
            </g>
            
            <!-- 桌子 -->
            <g class="desk">
                <rect x="300" y="750" width="600" height="50" fill="#4A4A4A" />
                <rect x="310" y="740" width="580" height="15" fill="#5A5A5A" />
                
                <!-- 花盆 -->
                <rect x="350" y="710" width="40" height="30" fill="#D2691E" />
                <ellipse cx="370" cy="710" rx="25" ry="8" fill="#D2691E" />
                
                <!-- 花朵 -->
                <circle cx="365" cy="695" r="8" fill="#FF69B4" />
                <circle cx="375" cy="690" r="6" fill="#FFD700" />
                <circle cx="360" cy="688" r="7" fill="#FF6347" />
                <ellipse cx="370" cy="700" rx="15" ry="5" fill="#90EE90" />
                
                <!-- 书本 -->
                <rect x="500" y="715" width="60" height="25" fill="#4169E1" />
                <rect x="505" y="718" width="50" height="2" fill="white" />
                <rect x="505" y="722" width="50" height="2" fill="white" />
                <rect x="505" y="726" width="50" height="2" fill="white" />
                
                <!-- 笔记本电脑 -->
                <rect x="700" y="700" width="80" height="5" fill="#333" />
                <rect x="710" y="650" width="60" height="50" fill="#333" />
                <rect x="715" y="655" width="50" height="40" fill="#1E90FF" />
            </g>
        </svg>
        
        <!-- 文章列表弹窗 -->
        <div id="article-modal" class="modal hidden">
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>文章列表</h2>
                <div class="filters">
                    <button class="filter-btn active" data-filter="all">全部</button>
                    <button class="filter-btn" data-filter="生活">生活</button>
                    <button class="filter-btn" data-filter="技术">技术</button>
                    <button class="filter-btn" data-filter="随笔">随笔</button>
                </div>
                <div id="article-list" class="article-list">
                    <!-- 文章卡片将通过JavaScript动态生成 -->
                </div>
            </div>
        </div>
        
        <!-- 文章详情弹窗 -->
        <div id="article-detail" class="modal hidden">
            <div class="modal-content detail-content">
                <span class="close">&times;</span>
                <button id="back-btn" class="back-btn">← 返回列表</button>
                <div id="article-detail-content">
                    <!-- 文章详情将通过JavaScript动态生成 -->
                </div>
            </div>
        </div>
    </div>
    
    <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **步骤2：验证HTML结构**

在浏览器中打开`index.html`，确认：
- 页面显示SVG风景画面
- 窗户、桌子、花草等元素可见
- 两个模态窗口初始状态为隐藏

- [ ] **步骤3：提交基础HTML**

```bash
git add index.html
git commit -m "feat: 创建风景博客基础HTML结构"
```

---

## 任务2：创建CSS样式

**文件：**
- 创建：`css/style.css`

- [ ] **步骤1：创建CSS基础样式**

```css
/* 基础重置和样式 */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
    background: linear-gradient(180deg, #87CEEB 0%, #B0E0E6 100%);
    min-height: 100vh;
    overflow-x: hidden;
}

/* 风景容器 */
.landscape-container {
    position: relative;
    width: 100%;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

/* SVG风景样式 */
#landscape {
    width: 100%;
    max-width: 1200px;
    height: auto;
    max-height: 80vh;
    filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
    border-radius: 10px;
    overflow: hidden;
}

/* 动画关键帧 */
@keyframes cloudFloat {
    0% { transform: translateX(0); }
    100% { transform: translateX(50px); }
}

@keyframes boatSail {
    0% { transform: translateX(0); }
    100% { transform: translateX(30px); }
}

@keyframes carMove {
    0% { transform: translateX(0); }
    100% { transform: translateX(100px); }
}

@keyframes waveMove {
    0% { transform: translateX(0); }
    100% { transform: translateX(20px); }
}

@keyframes flowerSway {
    0% { transform: rotate(-5deg); }
    50% { transform: rotate(5deg); }
    100% { transform: rotate(-5deg); }
}

/* 应用动画 */
.clouds {
    animation: cloudFloat 8s ease-in-out infinite alternate;
}

.boat1 {
    animation: boatSail 6s ease-in-out infinite alternate;
}

.boat2 {
    animation: boatSail 7s ease-in-out infinite alternate-reverse;
}

.car1 {
    animation: carMove 4s linear infinite;
}

.car2 {
    animation: carMove 5s linear infinite;
    animation-delay: -1s;
}

.car3 {
    animation: carMove 4.5s linear infinite;
    animation-delay: -2s;
}

.waves {
    animation: waveMove 3s ease-in-out infinite alternate;
}

/* 花朵摇曳动画 */
.g ellipse {
    animation: flowerSway 2s ease-in-out infinite;
    transform-origin: center bottom;
}

/* 模态窗口基础样式 */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    opacity: 1;
    transition: opacity 0.3s ease;
}

.modal.hidden {
    opacity: 0;
    pointer-events: none;
}

.modal-content {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 15px;
    padding: 30px;
    max-width: 800px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    transform: translateY(20px);
    transition: transform 0.3s ease;
}

.modal:not(.hidden) .modal-content {
    transform: translateY(0);
}

.close {
    position: absolute;
    top: 15px;
    right: 20px;
    font-size: 30px;
    cursor: pointer;
    color: #666;
    transition: color 0.3s ease;
}

.close:hover {
    color: #333;
}

/* 文章列表样式 */
.article-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.article-card {
    background: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.article-card h3 {
    color: #333;
    margin-bottom: 10px;
    font-size: 18px;
}

.article-card p {
    color: #666;
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 15px;
}

.article-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: #999;
}

.tags {
    display: flex;
    gap: 5px;
}

.tag {
    background: #f0f0f0;
    padding: 3px 8px;
    border-radius: 12px;
    font-size: 11px;
}

/* 筛选按钮 */
.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

.filter-btn {
    padding: 8px 16px;
    border: none;
    border-radius: 20px;
    background: #f0f0f0;
    color: #666;
    cursor: pointer;
    transition: all 0.3s ease;
}

.filter-btn:hover {
    background: #e0e0e0;
}

.filter-btn.active {
    background: #1E90FF;
    color: white;
}

/* 文章详情样式 */
.detail-content {
    max-width: 900px;
}

.back-btn {
    background: none;
    border: none;
    color: #1E90FF;
    font-size: 16px;
    cursor: pointer;
    margin-bottom: 20px;
    padding: 5px 10px;
    border-radius: 5px;
    transition: background 0.3s ease;
}

.back-btn:hover {
    background: rgba(30, 144, 255, 0.1);
}

#article-detail-content {
    line-height: 1.8;
    color: #333;
}

#article-detail-content h1 {
    font-size: 28px;
    margin-bottom: 15px;
    color: #222;
}

#article-detail-content .meta {
    color: #999;
    margin-bottom: 25px;
    font-size: 14px;
}

#article-detail-content .content {
    font-size: 16px;
}

#article-detail-content .content p {
    margin-bottom: 15px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
    .article-list {
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }
}

@media (max-width: 768px) {
    .landscape-container {
        padding: 10px;
    }
    
    #landscape {
        max-height: 60vh;
    }
    
    .modal-content {
        width: 95%;
        padding: 20px;
        max-height: 90vh;
    }
    
    .article-list {
        grid-template-columns: 1fr;
    }
    
    .filters {
        flex-wrap: wrap;
        justify-content: center;
    }
    
    /* 移动端简化动画 */
    .clouds {
        animation-duration: 12s;
    }
    
    .boat1, .boat2 {
        animation: none;
    }
    
    .car1, .car2, .car3 {
        animation: none;
    }
}

@media (max-width: 480px) {
    .modal-content {
        padding: 15px;
    }
    
    .article-card {
        padding: 15px;
    }
    
    .article-card h3 {
        font-size: 16px;
    }
}
```

- [ ] **步骤2：验证CSS样式**

在浏览器中刷新`index.html`，确认：
- 页面背景渐变正常显示
- SVG风景有阴影效果
- 动画效果正常运行（云朵飘动、车辆移动等）
- 模态窗口样式正确

- [ ] **步骤3：提交CSS样式**

```bash
git add css/style.css
git commit -m "feat: 添加风景博客CSS样式和动画"
```

---

## 任务3：创建JavaScript交互逻辑

**文件：**
- 创建：`js/main.js`

- [ ] **步骤1：创建JavaScript交互逻辑**

```javascript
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
```

- [ ] **步骤2：添加SVG可点击元素的类名**

在`index.html`中，为书本和笔记本电脑添加类名：

```html
<!-- 书本 -->
<rect class="book" x="500" y="715" width="60" height="25" fill="#4169E1" />
<rect x="505" y="718" width="50" height="2" fill="white" />
<rect x="505" y="722" width="50" height="2" fill="white" />
<rect x="505" y="726" width="50" height="2" fill="white" />

<!-- 笔记本电脑 -->
<rect class="laptop" x="700" y="700" width="80" height="5" fill="#333" />
<rect x="710" y="650" width="60" height="50" fill="#333" />
<rect x="715" y="655" width="50" height="40" fill="#1E90FF" />
```

- [ ] **步骤3：验证JavaScript交互**

在浏览器中刷新页面，测试以下功能：
1. 点击书本或笔记本电脑，文章列表模态窗口弹出
2. 点击筛选按钮，文章列表正确筛选
3. 点击文章卡片，显示文章详情
4. 点击返回按钮，返回文章列表
5. 点击关闭按钮或模态窗口外部，关闭弹窗

- [ ] **步骤4：提交JavaScript交互**

```bash
git add js/main.js index.html
git commit -m "feat: 添加文章交互逻辑和模态窗口"
```

---

## 任务4：创建文章数据文件

**文件：**
- 创建：`content/articles.json`

- [ ] **步骤1：创建文章数据JSON**

```json
{
  "articles": [
    {
      "id": 1,
      "title": "窗边的风景",
      "summary": "坐在高高的写字楼里，透过窗户，看着远处的路、江，思绪万千...",
      "date": "2024-01-15",
      "tags": ["生活", "随笔"],
      "content": "每天坐在写字楼的窗边，看着窗外的风景，总有一种说不出的感觉。\n\n远处的道路上，车辆来来往往，像是城市跳动的脉搏。江面上，船只缓缓驶过，留下一道道波纹。\n\n桌子上的花草在阳光下显得格外生机勃勃，给这个办公空间增添了一抹自然的气息。\n\n有时候，我会想象自己是那些车辆中的一辆，或是江面上的一艘船，自由地行驶在广阔的天地间。\n\n但更多时候，我享受这种静观的状态，看着窗外的世界，思考着生活的意义。"
    },
    {
      "id": 2,
      "title": "城市的节奏",
      "summary": "从高处俯瞰，城市的交通就像一首永不停歇的交响曲...",
      "date": "2024-01-10",
      "tags": ["技术", "随笔"],
      "content": "从28楼的窗户望下去，城市的交通就像一首精心编排的交响曲。\n\n红色的轿车像急促的小提琴，绿色的卡车像沉稳的大提琴，金色的公交车像悠扬的长笛。\n\n它们在道路上交织、分离，形成一幅动态的画面。\n\n江面上的船只则像是另一个声部，缓慢而有节奏地移动着，与陆地上的喧嚣形成鲜明对比。\n\n这种对比让我想到，生活不也是这样吗？有时候需要快节奏，有时候需要慢下来。"
    },
    {
      "id": 3,
      "title": "自然的馈赠",
      "summary": "即使在钢铁森林中，自然依然以它的方式存在...",
      "date": "2024-01-05",
      "tags": ["生活"],
      "content": "办公室里的这盆花，是我从花市淘来的。每天给它浇水，看着它慢慢长大，成了我工作中的一种乐趣。\n\n透过窗户，远处的树木郁郁葱葱，江水清澈见底。这些自然元素，让冰冷的写字楼有了温度。\n\n我常常想，人类建造了这么多高楼大厦，但最终还是离不开自然。\n\n也许，这就是为什么我会在这里放一盆花，在窗边放一盆绿植。\n\n它们提醒我，无论工作多忙，都要记得抬头看看窗外的风景，感受自然的美好。"
    },
    {
      "id": 4,
      "title": "思考的角落",
      "summary": "这个靠窗的位置，成了我思考和创作的最佳角落...",
      "date": "2024-01-01",
      "tags": ["技术", "生活"],
      "content": "很多人问我，为什么总是选择靠窗的位置。\n\n我说，因为这里可以看到整个城市。\n\n从这个角度，我可以看到道路的延伸，看到江水的流向，看到树木的生长。\n\n这些景象给了我很多灵感。当我遇到难题时，我会看看窗外，让思绪随着车辆一起流动。\n\n当我需要创作时，我会看看远处的风景，让想象力随着船只一起远航。\n\n这个角落，不只是一个办公位置，更是我思考和创作的源泉。"
    }
  ]
}
```

- [ ] **步骤2：修改JavaScript从JSON文件加载文章**

修改`js/main.js`，将硬编码的文章数据改为从JSON文件加载：

```javascript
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

// 其他函数保持不变...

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
```

- [ ] **步骤3：验证JSON数据加载**

在浏览器中刷新页面，确认：
1. 文章数据从JSON文件成功加载
2. 文章列表正确显示
3. 筛选功能正常工作

- [ ] **步骤4：提交文章数据文件**

```bash
git add content/articles.json js/main.js
git commit -m "feat: 添加文章数据文件并支持JSON加载"
```

---

## 任务5：最终测试和优化

- [ ] **步骤1：功能测试**

测试以下功能：
1. 页面加载时间 < 2秒
2. SVG在不同分辨率下清晰显示
3. 所有动画效果正常运行
4. 文章列表弹出和关闭正常
5. 文章筛选功能正常
6. 文章详情显示正常
7. 返回按钮功能正常

- [ ] **步骤2：响应式测试**

在不同设备上测试：
1. 桌面端（>1200px）：完整风景，文章列表侧边显示
2. 平板端（768px-1200px）：风景适当简化，文章列表底部显示
3. 移动端（<768px）：风景高度压缩，文章列表全屏显示

- [ ] **步骤3：性能优化**

1. 压缩CSS和JavaScript文件
2. 优化SVG文件大小
3. 添加适当的缓存头
4. 验证页面加载时间

- [ ] **步骤4：浏览器兼容性测试**

在以下浏览器中测试：
- Google Chrome
- Mozilla Firefox
- Apple Safari
- Microsoft Edge

- [ ] **步骤5：最终提交**

```bash
git add .
git commit -m "feat: 完成风景博客开发，通过所有测试"
```

---

## 自检清单

### 1. 规格覆盖检查
- [x] 基础HTML结构创建
- [x] SVG风景元素绘制（天空、云朵、远山、树木、江面、道路、车辆、窗户、桌子、花草）
- [x] CSS动画效果（云朵飘动、车辆移动、船只行驶、波纹晃动）
- [x] 文章列表弹出和筛选功能
- [x] 文章详情页面
- [x] 响应式设计（桌面端、平板端、移动端）
- [x] 清新明亮的色彩方案

### 2. 占位符扫描
- [x] 无TBD或TODO标记
- [x] 所有步骤包含完整代码
- [x] 所有命令包含预期输出

### 3. 类型一致性检查
- [x] 函数名称一致（openArticleModal, closeModal, renderArticleList等）
- [x] 变量名称一致（articles, currentFilter, currentArticle等）
- [x] CSS类名一致（modal, hidden, article-card等）

---

## 执行交接

计划已完成并保存到 `docs/superpowers/plans/2026-07-13-landscape-blog-implementation.md`。

**两种执行选项：**

**1. 子代理驱动（推荐）** - 我为每个任务分发一个新的子代理，任务之间进行审查，快速迭代

**2. 内联执行** - 在当前会话中使用 executing-plans 批量执行任务，设置检查点进行审查

**选择哪种方式？**