// ============================================================
// 全局变量
// ============================================================
let currentUser = null;
let currentLevel = 'A1';
let allArticles = [];
let sessionArticles = [];
let currentArticleIndex = 0;
let currentArticle = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let answered = false;
const MAX_ARTICLES_PER_SESSION = 10;

// ============================================================
// DOM 引用
// ============================================================
const $ = id => document.getElementById(id);

// ============================================================
// TOKEN 验证
// ============================================================
function getTokenFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('token');
}

function parseToken(token) {
    try {
        const decoded = decodeURIComponent(atob(token));
        return JSON.parse(decoded);
    } catch (e) { return null; }
}

function verifyUser() {
    const token = getTokenFromURL();
    if (!token) {
        showToast(t3('Veuillez vous connecter d\'abord', '请先登录', 'Please log in first'), 'warning');
        setTimeout(() => { window.location.href = '/francais/'; }, 1500);
        return null;
    }
    const userData = parseToken(token);
    if (!userData) {
        showToast(t3('Session invalide', '会话无效', 'Invalid session'), 'error');
        setTimeout(() => { window.location.href = '/francais/'; }, 1500);
        return null;
    }
    // 法语课只允许法语角色：公民课学生 (role 'stu') 的 token 不能进法语考试页
    if (!['stu_fr', 'stu_all', 'teacher', 'admin'].includes(userData.role)) {
        showToast(t3('Accès réservé aux élèves de français', '仅限法语课学生', 'Reserved for French course students'), 'warning');
        setTimeout(() => { window.location.href = '/francais/'; }, 1500);
        return null;
    }
    if (userData.expiry) {
        const expiryDate = new Date(userData.expiry);
        if (expiryDate < new Date()) {
            showToast(t3('Votre session a expiré', '您的会话已过期', 'Your session has expired'), 'error');
            setTimeout(() => { window.location.href = '/francais/'; }, 1500);
            return null;
        }
    }
    return userData;
}

// ============================================================
// TOAST
// ============================================================
// P3 三语：界面文案跟着全局语言 siteLang 走（lang.js，唯一 key siteLang）
function t3(fr, zh, en) {
    var l = 'fr';
    try { l = (window.MVLang && MVLang.get) ? MVLang.get() : (localStorage.getItem('siteLang') || 'fr'); } catch (e) {}
    return l === 'zh' ? zh : (l === 'en' ? en : fr);
}

function showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        container.id = 'toastContainer';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(40px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ============================================================
// 数据加载
// ============================================================
async function loadArticles(level) {
    try {
        if (!window.supabaseAuth.getReadingTexts) {
            console.error('❌ getReadingTexts 未定义');
            return [];
        }
        const texts = await window.supabaseAuth.getReadingTexts(level);
        return texts || [];
    } catch (error) {
        console.error('加载文章失败:', error);
        return [];
    }
}

async function loadQuestionsForArticle(textId) {
    try {
        if (!window.supabaseAuth.getReadingQuestions) {
            console.error('❌ getReadingQuestions 未定义');
            return [];
        }
        const questions = await window.supabaseAuth.getReadingQuestions(textId);
        return questions || [];
    } catch (error) {
        console.error('加载题目失败:', error);
        return [];
    }
}

// ============================================================
// 切换级别
// ============================================================
async function switchLevel(level) {
    currentLevel = level;
    currentArticleIndex = 0;

    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.level === level);
    });

    await loadArticlesForLevel();
    await updateProgress();
}

// ============================================================
// 加载文章
// ============================================================
async function loadArticlesForLevel() {
    const texts = await loadArticles(currentLevel);
    allArticles = texts;

    if (allArticles.length === 0) {
        document.getElementById('articleBody').innerHTML = `
            <div style="text-align:center;padding:40px 0;color:var(--text-muted);">
                <i class="fas fa-info-circle" style="font-size:2rem;"></i>
                <p style="margin-top:10px;">${t3('Aucun article disponible pour ce niveau.', '该级别暂无文章。', 'No articles available for this level.')}</p>
            </div>
        `;
        document.getElementById('articleTitle').textContent = t3('Aucun article', '暂无文章', 'No article');
        document.getElementById('articleCounter').textContent = '0 / 0';
        document.getElementById('articleQuestionCount').textContent = '';
        document.getElementById('exerciseCounter').textContent = '0 / 0';
        document.getElementById('progressFill').style.width = '0%';
        document.getElementById('exercisePreview').innerHTML = '<i class="fas fa-info-circle"></i> ' + t3('Aucun article disponible', '暂无文章', 'No articles available');
        document.getElementById('articleImageContainer').style.display = 'none';
        return;
    }

    const shuffled = [...allArticles];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    sessionArticles = shuffled.slice(0, Math.min(MAX_ARTICLES_PER_SESSION, shuffled.length));
    currentArticleIndex = 0;

    await loadArticle(0);
}

async function loadArticle(index) {
    const article = sessionArticles[index];
    if (!article) return;

    currentArticle = article;

    document.getElementById('articleLevel').textContent = article.level;
    document.getElementById('articleSource').textContent = article.source || 'TCF 250';
    document.getElementById('articleTitle').textContent = article.title || t3('Sans titre', '无标题', 'Untitled');

    // 显示文章图片（如果有）
    const imgContainer = document.getElementById('articleImageContainer');
    const img = document.getElementById('articleImage');
    const caption = document.getElementById('articleImageCaption');

    if (article.image_url && article.image_url.trim() !== '' && article.image_url !== 'null') {
        img.src = article.image_url;
        img.alt = article.image_caption || article.title || t3('Image de l\'article', '文章图片', 'Article image');
        caption.textContent = article.image_caption || '';
        imgContainer.style.display = 'block';
    } else {
        imgContainer.style.display = 'none';
        img.src = '';
        caption.textContent = '';
    }

    // 显示文章内容
    document.getElementById('articleBody').innerHTML = article.content ? article.content.replace(/\n/g, '<br>') : t3('Contenu non disponible.', '暂无内容。', 'Content not available.');
    document.getElementById('articleCounter').textContent = `${index + 1} / ${sessionArticles.length}`;

    // 加载题目
    const questions = await loadQuestionsForArticle(article.id);
    currentQuestions = questions;
    currentQuestionIndex = 0;
    answered = false;

    document.getElementById('articleQuestionCount').textContent = questions.length + ' ' + (questions.length > 1 ? t3('questions', '道题', 'questions') : t3('question', '道题', 'question'));
    document.getElementById('exerciseArticleTitle').textContent = `📄 ${article.title || ''}`;

    document.getElementById('exercisePreview').innerHTML = `
        <i class="fas fa-arrow-left" style="color:var(--orange);"></i>
        ${t3('Lisez l\'article à gauche, puis répondez aux questions.', '请先阅读左侧文章，再回答问题。', 'Read the article on the left, then answer the questions.')}
    `;

    if (questions.length === 0) {
        document.getElementById('questionText').textContent = t3('Aucune question pour cet article.', '该文章暂无题目。', 'No questions for this article.');
        document.getElementById('answerArea').innerHTML = '';
        document.getElementById('exerciseCounter').textContent = '0 / 0';
        document.getElementById('progressFill').style.width = '0%';
        return;
    }

    renderQuestion(0);
}

// ============================================================
// 题目渲染（只显示选项，图片已在左侧文章区域）
// ============================================================
function renderQuestion(index) {
    const q = currentQuestions[index];
    if (!q) return;

    document.getElementById('questionNumber').textContent = `Q${index + 1}`;
    document.getElementById('questionText').textContent = q.question;
    document.getElementById('exerciseCounter').textContent = t3('Question', '问题', 'Question') + ` ${index + 1} / ${currentQuestions.length}`;
    document.getElementById('progressFill').style.width = `${((index + 1) / currentQuestions.length) * 100}%`;

    const feedbackArea = document.getElementById('feedbackArea');
    feedbackArea.classList.remove('show');
    feedbackArea.style.display = 'none';
    answered = false;

    document.getElementById('btnCheck').disabled = false;
    document.getElementById('btnNext').disabled = true;

    const answerArea = document.getElementById('answerArea');

    // 只渲染选项，不显示题目图片
    const options = q.options || [];
    const letters = ['A', 'B', 'C', 'D'];
    let optionsHtml = '<div class="options-grid">';
    options.forEach((opt, i) => {
        let displayText = opt;
        if (/^[A-D]\.\s/.test(opt)) {
            displayText = opt.replace(/^[A-D]\.\s/, '');
        }
        optionsHtml += `
            <div class="option-item" data-index="${i}" onclick="selectOption(this, ${i})">
                <input type="radio" name="questionOption" value="${opt}">
                <span class="option-label">${letters[i]}. ${displayText}</span>
            </div>
        `;
    });
    optionsHtml += '</div>';

    answerArea.innerHTML = optionsHtml;
}

function selectOption(el, index) {
    if (answered) return;

    const radio = el.querySelector('input[type="radio"]');
    if (radio) {
        radio.checked = true;
        document.querySelectorAll('.option-item').forEach(o => o.classList.remove('selected'));
        el.classList.add('selected');
    }
}

// ============================================================
// 答题逻辑
// ============================================================
function checkAnswer() {
    if (answered) return;

    const selected = document.querySelector('input[name="questionOption"]:checked');
    if (!selected) {
        showToast(t3('Veuillez sélectionner une réponse', '请选择一个答案', 'Please select an answer'), 'warning');
        return;
    }

    const q = currentQuestions[currentQuestionIndex];
    const userAnswer = selected.value;
    const correctAnswer = q.correct_answer;

    const getLetter = (str) => {
        const match = str.match(/^([A-D])/);
        return match ? match[1] : str;
    };

    const userLetter = getLetter(userAnswer);
    const correctLetter = getLetter(correctAnswer);
    const isCorrect = userLetter === correctLetter;

    answered = true;
    document.getElementById('btnCheck').disabled = true;
    document.getElementById('btnNext').disabled = false;

    document.querySelectorAll('.option-item').forEach(el => {
        const radio = el.querySelector('input[type="radio"]');
        if (radio) {
            const radioLetter = getLetter(radio.value);
            if (radioLetter === correctLetter) {
                el.classList.add('correct');
            } else if (radio.checked && radioLetter !== correctLetter) {
                el.classList.add('wrong');
            }
        }
    });

    const feedbackArea = document.getElementById('feedbackArea');
    feedbackArea.style.display = 'block';
    feedbackArea.classList.add('show');

    const resultEl = document.getElementById('feedbackResult');
    if (isCorrect) {
        resultEl.className = 'feedback-result correct';
        resultEl.innerHTML = t3('✅ Bonne réponse !', '✅ 回答正确！', '✅ Correct answer!');
    } else {
        resultEl.className = 'feedback-result wrong';
        const correctOption = q.options ? q.options.find(opt => getLetter(opt) === correctLetter) : correctAnswer;
        const displayCorrect = correctOption || correctAnswer;
        window.__lectLastFeedback = isCorrect ? { ok: true } : { ok: false, correct: displayCorrect };
        resultEl.innerHTML = t3('❌ Mauvaise réponse. La bonne réponse est : ', '❌ 回答错误。正确答案是：', '❌ Wrong answer. The correct answer is: ') + `<strong>${displayCorrect}</strong>`;
    }

    document.getElementById('feedbackExplanation').textContent = q.explanation || '';
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion(currentQuestionIndex);
    } else {
        showToast(t3('🎉 Article terminé !', '🎉 文章完成！', '🎉 Article finished!'), 'success');
        setTimeout(() => {
            if (currentArticleIndex < sessionArticles.length - 1) {
                currentArticleIndex++;
                loadArticle(currentArticleIndex);
            } else {
                document.getElementById('questionText').textContent = t3('🎉 Tous les articles de cette série sont terminés !', '🎉 本组所有文章已完成！', '🎉 All articles in this series are finished!');
                document.getElementById('answerArea').innerHTML = '';
                document.getElementById('feedbackArea').style.display = 'none';
                document.getElementById('btnNext').disabled = true;
                document.getElementById('btnCheck').disabled = true;
                showToast(t3('🎉 Série terminée ! Cliquez sur "Nouvelle série" pour continuer.', '🎉 本组已完成！点击“新的一组”继续。', '🎉 Series finished! Click "New series" to continue.'), 'success');
            }
        }, 600);
    }
}

function prevArticle() {
    if (currentArticleIndex > 0) {
        currentArticleIndex--;
        loadArticle(currentArticleIndex);
    } else {
        showToast(t3('C\'est déjà le premier article', '已经是第一篇文章了', 'This is already the first article'), 'info');
    }
}

function nextArticle() {
    if (currentArticleIndex < sessionArticles.length - 1) {
        currentArticleIndex++;
        loadArticle(currentArticleIndex);
    } else {
        showToast(t3('Dernier article de cette série', '已是本组最后一篇文章', 'Last article of this series'), 'info');
    }
}

async function reshuffleArticles() {
    await loadArticlesForLevel();
    showToast(t3('🔄 Nouvelle série chargée !', '🔄 新的一组已加载！', '🔄 New series loaded!'), 'info');
}

// ============================================================
// 图片预览模态框
// ============================================================
function openImageModal(imageUrl, caption) {
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-image"></i> ${t3('Aperçu de l\'image', '图片预览', 'Image preview')}</h3>
                    <button class="close-modal" onclick="closeImageModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <img src="" alt="" id="modalImageView">
                    <p id="modalImageCaption" class="image-caption-text"></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('modalImageView').src = imageUrl;
    document.getElementById('modalImageCaption').textContent = caption || '';
    modal.classList.add('show');

    modal.onclick = function(e) {
        if (e.target === modal) closeImageModal();
    };
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) modal.classList.remove('show');
}

// ============================================================
// 进度
// ============================================================
async function updateProgress() {
    try {
        const progress = await window.supabaseAuth.getReadingProgress(
            currentUser.userId || currentUser.id
        );
        const completed = progress.filter(p => p.status === 'completed');
        const total = allArticles.length || 1;
        const percent = Math.min(Math.round((completed.length / total) * 100), 100);
        document.getElementById('progressBadge').textContent = `📊 ${percent}%`;
    } catch (error) {
        console.error('加载进度失败:', error);
    }
}

// ============================================================
// 键盘快捷键
// ============================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImageModal();
    }
});

// ============================================
// HAMBURGER MENU (mobile drawer, <=768px)
// Same pattern as ia.js initHamburger()
// ============================================
function initHamburger() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (!hamburgerBtn || !navLinks) return;

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        navLinks.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        document.body.classList.remove('menu-open');
    }

    hamburgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const willOpen = !navLinks.classList.contains('active');
        hamburgerBtn.classList.toggle('active', willOpen);
        navLinks.classList.toggle('active', willOpen);
        hamburgerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        document.body.style.overflow = willOpen ? 'hidden' : '';
        document.body.classList.toggle('menu-open', willOpen);
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) closeMenu();
        });
    });

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 &&
            navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburgerBtn.contains(e.target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) closeMenu();
    });
}

// ============================================================
// 初始化
// ============================================================
document.addEventListener('DOMContentLoaded', async function() {
    initHamburger();
    const user = verifyUser();
    if (!user) return;

    currentUser = user;
    document.getElementById('userName').textContent = user.name || t3('Élève', '学生', 'Student');
    // Affichage : prénom + nom d'abord, identifiant en repli (lecture seule par id, token inchangé)
    if (window.MVIdentity && window.supabaseAuth) {
        window.MVIdentity.fetchNames(window.supabaseAuth.getSupabaseClient(), user.userId || user.id).then(function (n) {
            if (n) { user.displayName = MVDisplayName(n) || user.name; document.getElementById('userName').textContent = user.displayName || t3('Élève', '学生', 'Student'); }
        });
    }
    document.title = t3('Lecture · FLE - Mille Voiles', '阅读 · 法语 - Mille Voiles', 'Reading · French - Mille Voiles');

    await loadArticlesForLevel();
    await updateProgress();
});

// ============================================================
// Changement de langue : ré-appliquer les libellés de l'écran courant
// (compteur, nombre de questions, résultat) sans toucher à l'état.
// ============================================================
document.addEventListener('mv:langchange', function () {
    document.title = t3('Lecture · FLE - Mille Voiles', '阅读 · 法语 - Mille Voiles', 'Reading · French - Mille Voiles');
    if (currentQuestions.length) {
        var c = document.getElementById('exerciseCounter');
        if (c) c.textContent = t3('Question', '问题', 'Question') + ' ' + (currentQuestionIndex + 1) + ' / ' + currentQuestions.length;
        var qc = document.getElementById('articleQuestionCount');
        if (qc && qc.textContent.trim() !== '') qc.textContent = currentQuestions.length + ' ' + (currentQuestions.length > 1 ? t3('questions', '道题', 'questions') : t3('question', '道题', 'question'));
    }
    var lf = window.__lectLastFeedback;
    var r = document.getElementById('feedbackResult');
    if (lf && r && answered) {
        r.innerHTML = lf.ok ? t3('✅ Bonne réponse !', '✅ 回答正确！', '✅ Correct answer!')
            : t3('❌ Mauvaise réponse. La bonne réponse est : ', '❌ 回答错误。正确答案是：', '❌ Wrong answer. The correct answer is: ') + '<strong>' + lf.correct + '</strong>';
    }
});

// ============================================================
// 暴露函数
// ============================================================
window.switchLevel = switchLevel;
window.prevArticle = prevArticle;
window.nextArticle = nextArticle;
window.reshuffleArticles = reshuffleArticles;
window.selectOption = selectOption;
window.checkAnswer = checkAnswer;
window.nextQuestion = nextQuestion;
window.showToast = showToast;
window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;