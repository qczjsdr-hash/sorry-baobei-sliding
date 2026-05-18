// 应用配置
const config = {
    startDate: '2023-01-15',
    correctAnswer: '宝蓓',
    chapters: [
        { id: 'home', type: 'home', title: '首页' },
        { id: 'verify', type: 'verify', title: '验证' },
        { 
            id: 'date1', 
            type: 'content', 
            title: '第一次约会',
            date: '2023年2月10日',
            desc: '那天阳光很好，你笑起来更好看。从那一刻起，我就知道，我想和你就这样走下去。',
            media: [
                { type: 'image', src: 'images/第一次约会/第一次约会1.jpg' },
                { type: 'image', src: 'images/第一次约会/第一次约会2.jpg' },
                { type: 'image', src: 'images/第一次约会/第一次约会3.jpg' },
                { type: 'image', src: 'images/第一次约会/第一次约会4.jpg' },
                { type: 'image', src: 'images/第一次约会/第一次约会5.jpg' },
                { type: 'video', src: 'images/第一次约会/第一次约会6.mp4' }
            ]
        },
        { 
            id: 'travel', 
            type: 'content', 
            title: '第一次旅行',
            date: '2023年9月26日',
            desc: '和你一起看风景，风景才变得有意义。有你在身边，哪里都是最美的目的地。',
            media: [
                { type: 'image', src: 'images/第一次旅行/第一次旅行1.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行2.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行3.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行4.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行5.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行6.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行7.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行8.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行9.jpg' },
                { type: 'image', src: 'images/第一次旅行/第一次旅行10.jpg' }
            ]
        },
        { 
            id: 'memory', 
            type: 'content', 
            title: '每天都很难忘',
            date: '每一天',
            desc: '和你在一起的每一天，都是值得珍藏的回忆。谢谢你出现在我的生命里。',
            media: [
                { type: 'image', src: 'images/难忘瞬间/难忘瞬间1.jpg' },
                { type: 'image', src: 'images/难忘瞬间/难忘瞬间2.jpg' },
                { type: 'image', src: 'images/难忘瞬间/难忘瞬间3.jpg' },
                { type: 'image', src: 'images/难忘瞬间/难忘瞬间4.jpg' },
                { type: 'image', src: 'images/难忘瞬间/难忘瞬间5.jpg' },
                { type: 'video', src: 'images/难忘瞬间/难忘瞬间6.mp4' }
            ]
        },
        { 
            id: 'apology', 
            type: 'apology', 
            title: '对不起',
            date: '',
            desc: '你开心和我分享，但我扫了你的兴。对不起宝蓓。'
        },
        { id: 'forgive', type: 'forgive', title: '原谅我' }
    ]
};

// 应用状态
let state = {
    currentChapter: 0,
    isVerified: false,
    moodAdded: false,
    isPlaying: false,
    touchStartX: 0,
    touchEndX: 0,
    lightbox: { media: [], current: 0, chapterIndex: -1 },
    carouselTimers: {},
    carouselCurrents: {}
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    renderChapters();
    renderIndicators();
    initSwipe();
    initMusic();
    initAutoCarousels();
    updateUI();
}

// 渲染章节
function renderChapters() {
    const container = document.getElementById('chaptersContainer');
    
    config.chapters.forEach((chapter, index) => {
        const chapterEl = document.createElement('div');
        chapterEl.className = `chapter chapter-${chapter.type}`;
        chapterEl.id = `chapter-${index}`;
        chapterEl.innerHTML = getChapterHTML(chapter, index);
        container.appendChild(chapterEl);
    });
}

// 获取章节HTML
function getChapterHTML(chapter, index) {
    switch(chapter.type) {
        case 'home':
            return renderHomeChapter();
        case 'verify':
            return renderVerifyChapter();
        case 'content':
            return renderContentChapter(chapter, index);
        case 'apology':
            return renderApologyChapter(chapter);
        case 'forgive':
            return renderForgiveChapter();
        default:
            return '';
    }
}

// 首页
function renderHomeChapter() {
    const days = calculateDays();
    return `
        <div class="home-emoji">🥺💝</div>
        <h1 class="home-title">对不起宝蓓</h1>
        <p class="home-subtitle">我知道错了，请检阅我的道歉</p>
        <div class="days-card">
            <span class="days-label">我们在一起</span>
            <span class="days-number">${days}</span>
            <span class="days-unit">天</span>
        </div>
        <button class="start-btn" onclick="goToChapter(1)">
            点我看看他想说什么 💌
        </button>
    `;
}

// 验证页
function renderVerifyChapter() {
    return `
        <div class="verify-icon">🔐</div>
        <h2 class="verify-title">验证身份</h2>
        <p class="verify-subtitle">答对了才能进入哦~</p>
        <div class="question-card">
            <span class="question-label">💭 问题</span>
            <p class="question-text">我最爱叫你什么昵称？</p>
        </div>
        <input type="text" class="verify-input" id="verifyInput" placeholder="请输入答案...">
        <p class="verify-hint">提示：两个字哦~</p>
        <button class="verify-btn" onclick="checkAnswer()">确认答案 ✨</button>
        <div id="errorMsg" class="error-msg hidden"></div>
    `;
}

// 内容章节（自动轮播）
function renderContentChapter(chapter, index) {
    return `
        <div class="chapter-header">
            <p class="chapter-date">${chapter.date}</p>
            <h2 class="chapter-title">${chapter.title}</h2>
        </div>
        <p class="chapter-desc">${chapter.desc}</p>
        <div class="auto-carousel" id="ac-${index}">
            <div class="auto-carousel-container">
                <div class="auto-carousel-track" id="acTrack-${index}">
                    ${chapter.media.map((item, i) => `
                        <div class="auto-carousel-item" onclick="openLightbox(${index}, ${i})">
                            ${item.type === 'image'
                                ? `<img src="${item.src}" alt="照片" loading="lazy">`
                                : `<video src="${item.src}" preload="metadata"></video><div class="video-play-badge">▶</div>`
                            }
                        </div>
                    `).join('')}
                </div>
                <div class="auto-carousel-counter" id="acCounter-${index}">1 / ${chapter.media.length}</div>
            </div>
            <div class="auto-carousel-dots" id="acDots-${index}">
                ${chapter.media.map((_, i) => `
                    <div class="auto-carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
                `).join('')}
            </div>
        </div>
    `;
}

// 道歉章节
function renderApologyChapter(chapter) {
    return `
        <div class="apology-icon">😔</div>
        <h2 class="apology-title">对不起，宝蓓</h2>
        <div class="apology-card">
            <p class="apology-text">${chapter.desc}</p>
        </div>
        <button class="mood-btn" id="moodBtn" onclick="addMood()">
            💗 心情 +1
        </button>
    `;
}

// 原谅章节
function renderForgiveChapter() {
    return `
        <div class="forgive-icon">🎉</div>
        <h2 class="forgive-title">谢谢你原谅我</h2>
        <p class="forgive-subtitle">我会用行动证明我的承诺</p>
        <div class="promise-card">
            <span class="promise-icon">🤴</span>
            <p class="promise-text">我保证以后用王子般完美的姿态回应你的所有分享</p>
        </div>
        <button class="voice-btn" id="voiceBtn" onclick="playVoice()">▶️</button>
        <div class="feedback-area">
            <label class="feedback-label">💌 想对我说的话/要求</label>
            <textarea class="feedback-input" id="feedbackInput" rows="4" placeholder="写下你想对我说的话..."></textarea>
        </div>
        <button class="submit-btn" onclick="submitFeedback()">发送给我 💝</button>
    `;
}

// 自动轮播
function initAutoCarousels() {
    config.chapters.forEach((chapter, index) => {
        if (chapter.media && chapter.media.length > 1) {
            state.carouselCurrents[index] = 0;
            startCarouselTimer(index, chapter.media.length);
        }
    });
}

function startCarouselTimer(chapterIndex, total) {
    // 清除旧定时器
    if (state.carouselTimers[chapterIndex]) {
        clearInterval(state.carouselTimers[chapterIndex]);
    }
    
    state.carouselTimers[chapterIndex] = setInterval(() => {
        // 只在当前章节时轮播
        if (state.currentChapter !== chapterIndex) return;
        
        const current = state.carouselCurrents[chapterIndex] || 0;
        const next = (current + 1) % total;
        state.carouselCurrents[chapterIndex] = next;
        
        const track = document.getElementById(`acTrack-${chapterIndex}`);
        if (track) {
            track.style.transform = `translateX(-${next * 100}%)`;
        }
        
        // 更新指示点
        const dots = document.querySelectorAll(`#acDots-${chapterIndex} .auto-carousel-dot`);
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === next);
        });
        
        // 更新计数器
        const counter = document.getElementById(`acCounter-${chapterIndex}`);
        if (counter) {
            counter.textContent = `${next + 1} / ${total}`;
        }
    }, 3000);
}

// 灯箱功能（点击放大查看）
function openLightbox(chapterIndex, mediaIndex) {
    const chapter = config.chapters[chapterIndex];
    if (!chapter.media) return;
    
    state.lightbox.media = chapter.media;
    state.lightbox.current = mediaIndex;
    state.lightbox.chapterIndex = chapterIndex;
    
    renderLightbox();
}

function renderLightbox() {
    // 移除已有灯箱
    const existing = document.getElementById('lightbox');
    if (existing) existing.remove();
    
    const { media, current } = state.lightbox;
    const item = media[current];
    
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox show';
    lightbox.id = 'lightbox';
    lightbox.onclick = function(e) {
        if (e.target === lightbox) closeLightbox();
    };
    
    lightbox.innerHTML = `
        <button class="lightbox-close" onclick="closeLightbox()">✕</button>
        ${media.length > 1 ? `
            <button class="lightbox-nav prev" onclick="lightboxPrev()">‹</button>
            <button class="lightbox-nav next" onclick="lightboxNext()">›</button>
        ` : ''}
        <div class="lightbox-content">
            ${item.type === 'image'
                ? `<img src="${item.src}" alt="照片">`
                : `<video src="${item.src}" controls autoplay></video>`
            }
        </div>
        ${media.length > 1 ? `
            <div class="lightbox-counter">${current + 1} / ${media.length}</div>
        ` : ''}
    `;
    
    document.body.appendChild(lightbox);
    
    // 禁止背景滚动
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('show');
        setTimeout(() => lightbox.remove(), 300);
    }
    document.body.style.overflow = '';
    
    // 停止视频播放
    const video = document.querySelector('.lightbox-content video');
    if (video) video.pause();
}

function lightboxPrev() {
    if (state.lightbox.current > 0) {
        state.lightbox.current--;
        renderLightbox();
    }
}

function lightboxNext() {
    if (state.lightbox.current < state.lightbox.media.length - 1) {
        state.lightbox.current++;
        renderLightbox();
    }
}

// 灯箱键盘控制
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev();
    if (e.key === 'ArrowRight') lightboxNext();
});

// 灯箱触摸滑动
let lbTouchStartX = 0;
document.addEventListener('touchstart', function(e) {
    if (document.getElementById('lightbox')) {
        lbTouchStartX = e.changedTouches[0].screenX;
    }
}, { passive: true });

document.addEventListener('touchend', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    const diff = lbTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) lightboxNext();
        else lightboxPrev();
    }
}, { passive: true });

// 渲染页面指示器
function renderIndicators() {
    const container = document.getElementById('pageIndicator');
    container.innerHTML = config.chapters.map((_, i) => `
        <div class="indicator-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join('');
}

// 初始化滑动
function initSwipe() {
    const container = document.getElementById('chaptersContainer');
    
    // 触摸事件
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // 鼠标事件（用于桌面端测试）
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseup', handleMouseUp);
}

function handleTouchStart(e) {
    state.touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    state.touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}

function handleMouseDown(e) {
    state.touchStartX = e.screenX;
}

function handleMouseUp(e) {
    state.touchEndX = e.screenX;
    handleSwipe();
}

function handleSwipe() {
    const diff = state.touchStartX - state.touchEndX;
    const threshold = 50;
    
    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            // 左滑 - 下一页
            goToNextChapter();
        } else {
            // 右滑 - 上一页
            goToPrevChapter();
        }
    }
}

// 章节导航
function goToChapter(index) {
    // 验证检查
    if (index > 1 && !state.isVerified) {
        showModal('请先通过验证', '🔐');
        return;
    }
    
    // 心情检查
    if (index === 6 && !state.moodAdded) {
        showModal('请先点击"心情+1"', '💗');
        return;
    }
    
    state.currentChapter = index;
    updateUI();
}

function goToNextChapter() {
    if (state.currentChapter < config.chapters.length - 1) {
        goToChapter(state.currentChapter + 1);
    }
}

function goToPrevChapter() {
    if (state.currentChapter > 0) {
        state.currentChapter--;
        updateUI();
    }
}

// 更新UI
function updateUI() {
    const container = document.getElementById('chaptersContainer');
    container.style.transform = `translateX(-${state.currentChapter * 100}%)`;
    
    // 更新指示器
    document.querySelectorAll('.indicator-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === state.currentChapter);
    });
    
    // 显示/隐藏滑动提示
    const hint = document.getElementById('swipeHint');
    if (state.currentChapter === 0 || state.currentChapter === config.chapters.length - 1) {
        hint.classList.add('hidden');
    } else {
        hint.classList.remove('hidden');
    }
}

// 验证答案
function checkAnswer() {
    const input = document.getElementById('verifyInput');
    const errorMsg = document.getElementById('errorMsg');
    const answer = input.value.trim();
    
    if (answer === config.correctAnswer) {
        state.isVerified = true;
        showModal('答对啦！🎉', '✨');
        setTimeout(() => {
            closeModal();
            goToNextChapter();
        }, 1500);
    } else {
        errorMsg.textContent = '🥺 呜呜答错了，再试一次好不好';
        errorMsg.classList.remove('hidden');
        input.value = '';
        
        // 震动反馈
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }
    }
}

// 增加心情
function addMood() {
    const btn = document.getElementById('moodBtn');
    state.moodAdded = true;
    
    btn.textContent = '💖 心情 +1 ✓';
    btn.classList.add('clicked');
    
    // 震动反馈
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
    
    showModal('心情已记录！', '💕');
    setTimeout(closeModal, 1500);
}

// 播放语音
function playVoice() {
    const btn = document.getElementById('voiceBtn');
    const audio = document.getElementById('voiceAudio');
    
    if (!audio) {
        // 创建音频元素
        const newAudio = document.createElement('audio');
        newAudio.id = 'voiceAudio';
        newAudio.src = 'audio/apology_voice.mp3';
        document.body.appendChild(newAudio);
    }
    
    const voiceAudio = document.getElementById('voiceAudio');
    
    if (state.isPlaying) {
        voiceAudio.pause();
        btn.textContent = '▶️';
        state.isPlaying = false;
    } else {
        voiceAudio.play().catch(() => {
            showModal('音频文件未找到', '🎵');
        });
        btn.textContent = '⏸️';
        state.isPlaying = true;
        
        voiceAudio.onended = () => {
            btn.textContent = '▶️';
            state.isPlaying = false;
        };
    }
}

// 提交反馈
function submitFeedback() {
    const input = document.getElementById('feedbackInput');
    const feedback = input.value.trim();
    
    if (!feedback) {
        showModal('写点什么吧~', '💌');
        return;
    }
    
    // 保存到本地存储
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    feedbacks.push({
        text: feedback,
        time: new Date().toISOString()
    });
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    
    // 自动发送到邮箱
    sendToEmail(feedback);
    
    showModal('发送成功！', '💝');
    input.value = '';
    
    // 震动反馈
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 100]);
    }
}

// 发送到邮箱（使用mailto链接）
function sendToEmail(feedback) {
    const subject = encodeURIComponent('宝蓓的回复 - 对不起宝蓓');
    const body = encodeURIComponent(
        `宝蓓说：\n\n${feedback}\n\n` +
        `时间：${new Date().toLocaleString('zh-CN')}\n` +
        `---\n来自「对不起宝蓓」网页`
    );
    
    // 使用mailto打开邮箱客户端
    window.location.href = `mailto:1004310951@qq.com?subject=${subject}&body=${body}`;
}

// 音乐控制
function initMusic() {
    const control = document.getElementById('musicControl');
    const audio = document.getElementById('bgMusic');
    const icon = document.getElementById('musicIcon');
    
    // 确保音频加载
    audio.load();
    
    control.addEventListener('click', () => {
        if (state.isPlaying) {
            audio.pause();
            icon.textContent = '🔇';
            state.isPlaying = false;
        } else {
            audio.play().then(() => {
                icon.textContent = '🎵';
                state.isPlaying = true;
            }).catch(() => {
                showModal('点击页面任意处开启音乐', '🎵');
            });
        }
    });
    
    // 首次触摸/点击页面自动播放音乐
    function tryPlayMusic() {
        audio.play().then(() => {
            icon.textContent = '🎵';
            state.isPlaying = true;
        }).catch(() => {});
        document.removeEventListener('touchstart', tryPlayMusic);
        document.removeEventListener('click', tryPlayMusic);
    }
    document.addEventListener('touchstart', tryPlayMusic, { once: false });
    document.addEventListener('click', tryPlayMusic, { once: false });
}

// 弹窗
function showModal(text, icon = '💕') {
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.id = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-icon">${icon}</div>
            <p class="modal-text">${text}</p>
        </div>
    `;
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }, 2000);
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// 计算天数
function calculateDays() {
    const start = new Date(config.startDate);
    const today = new Date();
    const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    return diff;
}
