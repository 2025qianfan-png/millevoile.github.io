// ============================================================
// 全局变量
// ============================================================
let currentUser = null;
let currentTask = 'tache1';
let selectedTopic = null;
let currentTopics = [];
let filteredTopics = [];
let feedbackVisible = true;
let isSubmitting = false;

// ============================================================
// DOM 引用
// ============================================================
const $ = id => document.getElementById(id);
const writingArea = $('writingArea');
const wordCounter = $('wordCounter');
const wordTarget = $('wordTarget');
const topicList = $('topicList');
const topicDetail = $('topicDetail');
const searchInput = $('searchInput');
const tipText = $('tipText');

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
    } catch (e) {
        console.error('Token 解析失败:', e);
        return null;
    }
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
// 切换任务
// ============================================================
async function switchTask(task) {
    currentTask = task;
    selectedTopic = null;
    filteredTopics = [];

    document.querySelectorAll('.task-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.task === task);
    });

    // 清空搜索
    searchInput.value = '';
    searchInput.placeholder = t3('Rechercher un sujet...', '搜索题目…', 'Search a topic...');

    // 更新字数目标
    const targets = {
        'tache1': '30-60',
        'tache2': '40-90',
        'tache3': '40-90'
    };
    wordTarget.textContent = '📏 ' + (targets[task] || '30-60') + ' ' + t3('mots', '词', 'words');

    // 禁用写作区
    writingArea.disabled = true;
    writingArea.placeholder = t3('Chargement des sujets...', '正在加载题目…', 'Loading topics...');

    await loadTopics(task);
}

// ============================================================
// 加载题目
// ============================================================
async function loadTopics(taskType) {
    topicList.innerHTML = `<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> ${t3('Chargement...', '加载中…', 'Loading...')}</div>`;

    try {
        const topics = await window.supabaseAuth.getWritingTopics(taskType, null);
        currentTopics = topics || [];
        filteredTopics = [...currentTopics];

        if (currentTopics.length === 0) {
            topicList.innerHTML = `<div class="empty-state"><i class="fas fa-info-circle"></i><p>${t3('Aucun sujet disponible', '暂无题目', 'No topics available')}</p></div>`;
            return;
        }

        renderTopicList(filteredTopics);

        // 自动选中第一个
        if (filteredTopics.length > 0) {
            selectTopic(filteredTopics[0].id);
        }

    } catch (error) {
        console.error('加载题目失败:', error);
        topicList.innerHTML = `<div class="empty-state"><i class="fas fa-exclamation-triangle"></i><p>${t3('Erreur de chargement', '加载失败', 'Loading error')}</p></div>`;
    }
}

// ============================================================
// 渲染题目列表
// ============================================================
function renderTopicList(topics) {
    if (topics.length === 0) {
        topicList.innerHTML = `<div class="empty-state"><i class="fas fa-search"></i><p>${t3('Aucun résultat', '没有结果', 'No results')}</p></div>`;
        return;
    }

    topicList.innerHTML = topics.map(topic => `
        <div class="topic-item ${selectedTopic && selectedTopic.id === topic.id ? 'active' : ''}" 
             onclick="selectTopic('${topic.id}')">
            <div class="topic-title">${escapeHtml(topic.title)}</div>
            <div class="topic-meta">
                <span class="task-tag">${topic.task_type}</span>
                <span class="word-tag">${topic.word_min}-${topic.word_max} mots</span>
            </div>
        </div>
    `).join('');
}

// ============================================================
// HTML 转义
// ============================================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================
// 搜索过滤
// ============================================================
function filterTopicsBySearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        filteredTopics = [...currentTopics];
    } else {
        filteredTopics = currentTopics.filter(t =>
            t.title.toLowerCase().includes(query) ||
            t.description.toLowerCase().includes(query)
        );
    }
    renderTopicList(filteredTopics);
    // 如果有结果且没有选中，自动选第一个
    if (filteredTopics.length > 0 && !selectedTopic) {
        selectTopic(filteredTopics[0].id);
    } else if (filteredTopics.length === 0) {
        // 清空详情
        topicDetail.innerHTML = `
            <div class="detail-content">
                <div class="detail-empty">
                    <i class="fas fa-search"></i>
                    <p>${t3('Aucun sujet ne correspond', '没有符合的题目', 'No matching topic')}</p>
                </div>
            </div>
        `;
        writingArea.disabled = true;
        writingArea.placeholder = t3('Aucun sujet trouvé', '未找到题目', 'No topic found');
        tipText.textContent = t3('Essayez une autre recherche', '请尝试其他搜索', 'Try another search');
    }
}

// ============================================================
// 随机选题目
// ============================================================
function selectRandomTopic() {
    const available = filteredTopics.length > 0 ? filteredTopics : currentTopics;
    if (available.length === 0) {
        showToast(t3('Aucun sujet disponible', '暂无题目', 'No topics available'), 'warning');
        return;
    }
    const randomIndex = Math.floor(Math.random() * available.length);
    selectTopic(available[randomIndex].id);
    showToast(t3('🎲 Sujet aléatoire !', '🎲 随机题目！', '🎲 Random topic!'), 'info');
}

// ============================================================
// 选择题目
// ============================================================
function selectTopic(topicId) {
    const topic = currentTopics.find(t => t.id === topicId);
    if (!topic) return;

    selectedTopic = topic;

    // 更新列表高亮
    document.querySelectorAll('.topic-item').forEach(el => {
        const onclick = el.getAttribute('onclick');
        el.classList.toggle('active', onclick && onclick.includes(topicId));
    });

    // 更新详情
    topicDetail.innerHTML = `
        <div class="detail-content">
            <div class="detail-title">${escapeHtml(topic.title)}</div>
            <div class="detail-desc">${escapeHtml(topic.description)}</div>
            <div class="detail-meta">
                <span><i class="fas fa-tag"></i> ${topic.task_type}</span>
                <span><i class="fas fa-font"></i> ${topic.word_min}-${topic.word_max} mots</span>
            </div>
            ${topic.example ? `<button class="detail-example-btn" onclick="openExampleModal('${topic.id}')"><i class="fas fa-book-open"></i> Voir un exemple</button>` : ''}
        </div>
    `;

    // 更新字数目标
    wordTarget.textContent = `📏 ${topic.word_min}-${topic.word_max} ` + t3('mots', '词', 'words');

    // 启用写作区
    writingArea.disabled = false;
    writingArea.placeholder = t3('Écrivez votre texte ici...', '请在这里写下您的文本…', 'Write your text here...');
    writingArea.value = '';
    updateWordCount();

    // 更新提示
    tipText.textContent = t3('Sujet : ', '题目：', 'Topic: ') + topic.title;

    // 隐藏反馈
    document.getElementById('feedbackPanel').style.display = 'none';

    // 聚焦
    writingArea.focus();
}

// ============================================================
// 字数统计
// ============================================================
function updateWordCount() {
    const text = writingArea.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    wordCounter.textContent = `${words} ` + t3('mots', '词', 'words');

    if (selectedTopic) {
        const max = selectedTopic.word_max;
        if (words > max) {
            wordCounter.classList.add('over');
        } else {
            wordCounter.classList.remove('over');
        }
    }
}

// ============================================================
// 清空写作区
// ============================================================
async function clearWriting() {
    if (!writingArea.value.trim()) return;
    if (await MV.confirm({fr:'Effacer votre texte ?', zh:'清除您的文本吗？', en:'Clear your text?'}, '', 'warning')) {
        writingArea.value = '';
        updateWordCount();
        document.getElementById('feedbackPanel').style.display = 'none';
        writingArea.focus();
        showToast(t3('Texte effacé', '文本已清除', 'Text cleared'), 'info');
    }
}

// ============================================================
// 提交写作
// ============================================================
async function submitWriting() {
    if (isSubmitting) return;

    const text = writingArea.value.trim();

    if (!selectedTopic) {
        showToast(t3('Sélectionnez un sujet d\'abord', '请先选择一个题目', 'Please select a topic first'), 'warning');
        return;
    }

    if (text.length < 5) {
        showToast(t3('Votre texte est trop court. Écrivez au moins quelques phrases.', '您的文本太短了，请至少写几句话。', 'Your text is too short. Please write at least a few sentences.'), 'warning');
        return;
    }

    const words = text.split(/\s+/).length;
    const min = selectedTopic.word_min;
    const max = selectedTopic.word_max;

    if (words < min) {
        showToast(t3('Minimum : ', '最少：', 'Minimum: ') + min + t3(' mots. Actuel : ', ' 词。当前：', ' words. Current: ') + words + t3(' mots.', ' 词。', ' words.'), 'warning');
        return;
    }

    if (words > max) {
        showToast(t3('Maximum : ', '最多：', 'Maximum: ') + max + t3(' mots. Actuel : ', ' 词。当前：', ' words. Current: ') + words + t3(' mots.', ' 词。', ' words.'), 'warning');
        return;
    }

    // 显示加载
    isSubmitting = true;
    document.getElementById('loadingOverlay').style.display = 'flex';

    try {
        const prompt = window.supabaseAuth.getWritingPrompt(
            currentTask,
            selectedTopic.title,
            selectedTopic.word_min,
            selectedTopic.word_max
        );

        const feedback = await window.supabaseAuth.callAI(prompt, text);

                // ============================================================
        // 解析分数（兼容 /10 和 /20，AI 现在按 TCF IRN 给 /20）
        // ============================================================
        let score = null;
        let maxScore = 20;
        const scoreMatch = feedback.match(/Note\s*[:：]?\s*([\d.]+)\s*\/\s*(\d+)/);
        if (scoreMatch) {
            score = parseFloat(scoreMatch[1]);
            maxScore = parseInt(scoreMatch[2], 10);
        }
        // 如果 AI 没给分，按等级兜底
        if (score === null) {
            const levelMatch0 = feedback.match(/Niveau\s*CECRL[^\n]*?([A-C][12])/i);
            if (levelMatch0) {
                const lv = levelMatch0[1].toUpperCase();
                const fallback = { 'A1': 3, 'A2': 8, 'B1': 12, 'B2': 16 };
                score = fallback[lv] || null;
                maxScore = 20;
            }
        }
                // ============================================================
        // 解析等级（TCF IRN 只会是 A1 / A2 / B1 / B2）
        // ============================================================
        let level = null;
        const levelMatch = feedback.match(/Niveau\s*(?:CECRL)?[^\n]*?([A-C][12])/i);
        if (levelMatch) {
            level = levelMatch[1].toUpperCase();
        }

        // 保存历史
        await window.supabaseAuth.saveWritingHistory({
            user_id: currentUser.userId || currentUser.id || 'unknown',
            user_name: currentUser.displayName || currentUser.name || t3('Élève', '学生', 'Student'),
            topic_id: selectedTopic.id,
            topic_title: selectedTopic.title,
            task_type: currentTask,
            user_text: text,
            ai_feedback: feedback,
            score: score,
            word_count: words
        });

        // 显示反馈
        showFeedback(feedback, score, maxScore, level);
        showToast(t3('✅ Correction terminée !', '✅ 批改完成！', '✅ Correction finished!'), 'success');

    } catch (error) {
        console.error('提交失败:', error);
        showToast(t3('Erreur : ', '错误：', 'Error: ') + error.message, 'error');
    } finally {
        isSubmitting = false;
        document.getElementById('loadingOverlay').style.display = 'none';
    }
}

// ============================================================
// 显示反馈
// ============================================================
function showFeedback(feedback, score, maxScore, level) {
    const panel = document.getElementById('feedbackPanel');
    panel.style.display = 'block';
    feedbackVisible = true;

    // 更新 header
    document.getElementById('feedbackLevel').textContent = level || '—';
    document.getElementById('feedbackScore').textContent = score !== null ? `${score} / ${maxScore}` : '—';
    document.getElementById('feedbackToggleBtn').innerHTML = '<i class="fas fa-chevron-up"></i>';

    // 渲染 body
    const body = document.getElementById('feedbackBody');
    let html = feedback
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/✅/g, '<span class="positive">✅</span>')
        .replace(/🔧/g, '<span class="negative">🔧</span>')
        .replace(/💡/g, '💡')
        .replace(/📝/g, '📝')
        .replace(/📄/g, '📄')
        .replace(/📊/g, '📊')
        .replace(/\n/g, '<br>');

    body.innerHTML = html;
    body.classList.remove('collapsed');

    // 滚动到反馈区
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// 切换反馈折叠
// ============================================================
function toggleFeedback() {
    feedbackVisible = !feedbackVisible;
    const body = document.getElementById('feedbackBody');
    const btn = document.getElementById('feedbackToggleBtn');
    if (feedbackVisible) {
        body.classList.remove('collapsed');
        btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    } else {
        body.classList.add('collapsed');
        btn.innerHTML = '<i class="fas fa-chevron-down"></i>';
    }
}

// ============================================================
// 关闭反馈
// ============================================================
function closeFeedback() {
    document.getElementById('feedbackPanel').style.display = 'none';
}

// ============================================================
// 复制反馈
// ============================================================
function copyFeedback() {
    const body = document.getElementById('feedbackBody');
    const text = body.textContent || body.innerText;
    navigator.clipboard.writeText(text).then(() => {
        showToast(t3('Copié !', '已复制！', 'Copied!'), 'success');
    }).catch(() => {
        const range = document.createRange();
        range.selectNode(body);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        document.execCommand('copy');
        showToast(t3('Copié !', '已复制！', 'Copied!'), 'success');
    });
}

// ============================================================
// 范文弹窗
// ============================================================
function openExampleModal(topicId) {
    const topic = currentTopics.find(t => t.id === topicId);
    if (!topic || !topic.example) return;

    document.getElementById('exampleContent').innerHTML = `
        <span class="example-label">${t3('📄 Exemple de réponse :', '📄 参考范文：', '📄 Sample answer:')}</span>
        ${escapeHtml(topic.example)}
    `;
    document.getElementById('exampleModal').classList.add('show');
}

function closeExampleModal() {
    document.getElementById('exampleModal').classList.remove('show');
}

// ============================================================
// 历史记录
// ============================================================
async function openHistory() {
    const modal = document.getElementById('historyModal');
    modal.classList.add('show');

    const list = document.getElementById('historyList');
    list.innerHTML = `<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> ${t3('Chargement...', '加载中…', 'Loading...')}</div>`;

    try {
        const history = await window.supabaseAuth.getWritingHistory(
            currentUser.userId || currentUser.id || 'unknown',
            currentUser.name || t3('Élève', '学生', 'Student')
        );

        if (history.length === 0) {
            list.innerHTML = `<div class="empty-state"><i class="fas fa-inbox"></i><p>${t3('Aucune production', '暂无习作', 'No writings')}</p></div>`;
            return;
        }

        list.innerHTML = history.map(item => `
            <div class="history-item">
                <div class="h-info">
                    <div class="h-title">${escapeHtml(item.topic_title || t3('Sans titre', '无标题', 'Untitled'))}</div>
                    <div class="h-meta">
                        ${item.task_type || ''} · 
                        ${new Date(item.created_at).toLocaleDateString('fr-FR')} · 
                        ${item.word_count || 0} ${t3('mots', '词', 'words')}
                    </div>
                </div>
                <div class="h-score">${item.score !== null && item.score !== undefined ? item.score + '/20' : '-'}</div>
                <div class="h-actions">
                    <button onclick="viewHistoryItem('${item.id}')"><i class="fas fa-eye"></i></button>
                    <button onclick="deleteHistoryItem('${item.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error('加载历史失败:', error);
        list.innerHTML = `<div class="empty-state"><i class="fas fa-exclamation-triangle"></i><p>${t3('Erreur de chargement', '加载失败', 'Loading error')}</p></div>`;
    }
}

function closeHistory() {
    document.getElementById('historyModal').classList.remove('show');
}

// ============================================================
// 查看历史详情
// ============================================================
async function viewHistoryItem(id) {
    // 先从历史中找
    const list = document.getElementById('historyList');
    const items = list.querySelectorAll('.history-item');
    let targetItem = null;
    for (const el of items) {
        const btn = el.querySelector('.h-actions button');
        if (btn && btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(id)) {
            targetItem = el;
            break;
        }
    }

    if (!targetItem) {
        showToast(t3('Impossible de trouver cette production', '找不到这篇习作', 'Cannot find this writing'), 'error');
        return;
    }

    // 获取数据 - 从存储中重新获取
    try {
        const history = await window.supabaseAuth.getWritingHistory(
            currentUser.userId || currentUser.id || 'unknown',
            currentUser.name || t3('Élève', '学生', 'Student')
        );
        const item = history.find(h => h.id === id);
        if (!item) {
            showToast(t3('Production non trouvée', '未找到习作', 'Writing not found'), 'error');
            return;
        }

        document.getElementById('viewHistoryContent').innerHTML = `
            <div style="margin-bottom:12px;">
                <strong>${escapeHtml(item.topic_title || t3('Sans titre', '无标题', 'Untitled'))}</strong>
                <br>
                <span style="color:var(--text-muted);font-size:0.82rem;">
                    ${item.task_type || ''} · ${new Date(item.created_at).toLocaleDateString('fr-FR')} · ${item.word_count || 0} ${t3('mots', '词', 'words')}
                    ${item.score !== null ? ' · ' + t3('Note : ', '得分：', 'Score: ') + item.score + '/20' : ''}
                </span>
            </div>

            <span class="view-history-label">${t3('✍️ Votre production :', '✍️ 您的习作：', '✍️ Your writing:')}</span>
            <div class="view-history-text">${escapeHtml(item.user_text || '')}</div>

            ${item.ai_feedback ? `
                <span class="view-history-label">${t3('🤖 Correction IA :', '🤖 AI 批改：', '🤖 AI feedback:')}</span>
                <div class="view-history-feedback">${escapeHtml(item.ai_feedback)}</div>
            ` : ''}
        `;

        document.getElementById('viewHistoryModal').classList.add('show');

    } catch (error) {
        console.error('查看历史失败:', error);
        showToast(t3('Erreur', '错误', 'Error'), 'error');
    }
}

function closeViewHistory() {
    document.getElementById('viewHistoryModal').classList.remove('show');
}

// ============================================================
// 删除历史
// ============================================================
async function deleteHistoryItem(id) {
    if (!(await MV.confirm({fr:'Supprimer cette production ?', zh:'删除这篇习作吗？', en:'Delete this writing?'}, '', 'danger'))) return;
    try {
        await window.supabaseAuth.deleteWritingHistory(id);
        showToast(t3('Supprimé', '已删除', 'Deleted'), 'success');
        openHistory();
    } catch (error) {
        showToast(t3('Erreur', '错误', 'Error'), 'error');
    }
}

// ============================================================
// 点击外部关闭模态框
// ============================================================
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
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
document.addEventListener('DOMContentLoaded', function() {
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
    document.title = t3('Expression écrite · FLE - Mille Voiles', '写作 · 法语 - Mille Voiles', 'Writing · French - Mille Voiles');

    // 加载题目
    loadTopics('tache1');

    // 字数实时统计
    writingArea.addEventListener('input', updateWordCount);

    // Ctrl+Enter 提交
    writingArea.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            submitWriting();
        }
    });
});

// ============================================================
// Changement de langue : ré-appliquer les libellés de l'écran courant
// (compteur de mots, objectif, astuce) sans toucher au brouillon.
// ============================================================
document.addEventListener('mv:langchange', function () {
    document.title = t3('Expression écrite · FLE - Mille Voiles', '写作 · 法语 - Mille Voiles', 'Writing · French - Mille Voiles');
    updateWordCount();
    if (selectedTopic) {
        wordTarget.textContent = '📏 ' + selectedTopic.word_min + '-' + selectedTopic.word_max + ' ' + t3('mots', '词', 'words');
        tipText.textContent = t3('Sujet : ', '题目：', 'Topic: ') + selectedTopic.title;
    }
    if (writingArea && writingArea.disabled && !selectedTopic) {
        writingArea.placeholder = t3('Aucun sujet trouvé', '未找到题目', 'No topic found');
    }
    if (typeof searchInput !== 'undefined' && searchInput) {
        searchInput.placeholder = t3('Rechercher un sujet...', '搜索题目…', 'Search a topic...');
    }
});

// ============================================================
// 暴露函数给 HTML
// ============================================================
window.switchTask = switchTask;
window.selectTopic = selectTopic;
window.selectRandomTopic = selectRandomTopic;
window.filterTopicsBySearch = filterTopicsBySearch;
window.submitWriting = submitWriting;
window.clearWriting = clearWriting;
window.openHistory = openHistory;
window.closeHistory = closeHistory;
window.viewHistoryItem = viewHistoryItem;
window.closeViewHistory = closeViewHistory;
window.deleteHistoryItem = deleteHistoryItem;
window.openExampleModal = openExampleModal;
window.closeExampleModal = closeExampleModal;
window.toggleFeedback = toggleFeedback;
window.closeFeedback = closeFeedback;
window.copyFeedback = copyFeedback;
window.updateWordCount = updateWordCount;
window.showToast = showToast;