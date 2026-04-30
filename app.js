/* ============================
   THE IRON QUIZ v2 — APP ENGINE
   (Updated with cleaner HUD/game flow)
   ============================ */

// ─── Settings ───
let settings = { sound: true, vibe: true, lore: true, particles: true };
function loadSettings() {
    try { const s = JSON.parse(localStorage.getItem('iq_settings')); if (s) settings = { ...settings, ...s }; } catch(e) {}
    document.getElementById('soundToggle').checked = settings.sound;
    document.getElementById('vibeToggle').checked = settings.vibe;
    document.getElementById('loreToggle').checked = settings.lore;
    document.getElementById('particleToggle').checked = settings.particles;
}
function saveSetting(key, val) {
    settings[key] = val;
    localStorage.setItem('iq_settings', JSON.stringify(settings));
    if (key === 'particles') toggleParticles(val);
}

// ─── DOM refs ───
const scoreLive    = document.getElementById('scoreLive');
const streakBadge  = document.getElementById('streakBadge');
const streakNum    = document.getElementById('streakNum');
const progress     = document.getElementById('progressFill');
const qCounter     = document.getElementById('qCounter');
const qText        = document.getElementById('qText');
const optsGrid     = document.getElementById('optsGrid');
const loreBox      = document.getElementById('loreBox');
const loreText     = document.getElementById('loreText');
const nextBtn      = document.getElementById('btnNext');
const diffTag      = document.getElementById('diffTag');
const catTag       = document.getElementById('catTag');
const catTagIcon   = document.getElementById('catTagIcon');
const catTagText   = document.getElementById('catTagText');
const qSigil       = document.getElementById('qSigil');
const timerCircle  = document.getElementById('timerCircle');
const timerNum     = document.getElementById('timerNum');
const timerRing    = document.getElementById('timerRing');
const quizBox      = document.querySelector('.quiz-box');

// ─── Particles ───
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let parts = [], animating = true;
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas(); addEventListener('resize', resizeCanvas);

class Ember {
    constructor(init) { this.reset(init); }
    reset(init) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + Math.random() * 20;
        this.s = Math.random() * 2.2 + 0.4;
        this.vy = -(Math.random() * 0.45 + 0.12);
        this.vx = (Math.random() - 0.5) * 0.2;
        this.op = Math.random() * 0.45 + 0.15;
        this.life = Math.random() * 280 + 120;
        this.age = init ? Math.random() * this.life : 0;
        this.flicker = Math.random() * 0.3;
        const cols = ['200,168,78','233,69,96','255,140,50','180,155,90','255,200,80'];
        this.c = cols[Math.random()*cols.length|0];
    }
    update() {
        this.y += this.vy; this.x += this.vx + Math.sin(this.age*0.018)*0.18;
        this.age++; if (this.age > this.life || this.y < -10) this.reset(false);
    }
    draw() {
        const f = 1 - this.age/this.life;
        const fl = 1 - Math.sin(this.age*0.2)*this.flicker;
        ctx.globalAlpha = this.op * f * fl;
        ctx.fillStyle = `rgba(${this.c},1)`;
        ctx.shadowBlur = 10 + this.s*3;
        ctx.shadowColor = `rgba(${this.c},0.6)`;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.s*f, 0, Math.PI*2); ctx.fill();
    }
}
for (let i = 0; i < 65; i++) parts.push(new Ember(true));
function animP() {
    if (!animating) { requestAnimationFrame(animP); return; }
    ctx.clearRect(0,0,canvas.width,canvas.height); ctx.shadowBlur=0;
    parts.forEach(p => { p.update(); p.draw(); }); ctx.globalAlpha=1;
    requestAnimationFrame(animP);
}
animP();
function toggleParticles(on) { animating=on; if(!on) ctx.clearRect(0,0,canvas.width,canvas.height); }

// ─── Screens ───
function showScreen(id) {
    AudioEngine.navigate();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (id === 'leaderboardScreen') renderLeaderboard();
}
setTimeout(() => { showScreen('homeScreen'); AudioEngine.ambient(); }, 2000);

// ─── Categories ───
let selectedCategory = 'houses';
function renderCategories() {
    const grid = document.getElementById('categoryGrid');
    grid.innerHTML = '';
    Object.keys(QUESTIONS).forEach(key => {
        const cat = QUESTIONS[key];
        const btn = document.createElement('button');
        btn.className = 'cat-card';
        btn.style.setProperty('--cat-color', cat.color);
        btn.innerHTML = `<svg class="cat-svg" width="36" height="36" style="color:${cat.color}"><use href="${cat.icon}"/></svg>
            <span class="cat-label">${cat.label}</span><span class="cat-desc">${cat.desc}</span>
            <span class="cat-count">${cat.questions.length} questions</span>`;
        btn.onclick = () => { selectedCategory = key; document.getElementById('diffTitle').textContent = cat.label; showScreen('difficultyScreen'); };
        grid.appendChild(btn);
    });
    const all = document.createElement('button');
    all.className = 'cat-card cat-all';
    const total = Object.values(QUESTIONS).reduce((s,c) => s+c.questions.length, 0);
    all.innerHTML = `<svg class="cat-svg" width="36" height="36" style="color:var(--gold)"><use href="#ico-crown"/></svg>
        <span class="cat-label">All Realms</span><span class="cat-desc">Every question combined</span>
        <span class="cat-count">${total} questions</span>`;
    all.onclick = () => { selectedCategory='all'; document.getElementById('diffTitle').textContent='All Realms'; showScreen('difficultyScreen'); };
    grid.appendChild(all);
}

// ============================
// GAME STATE
// ============================
let state = {
    questions: [],
    index: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correct: 0,
    answered: false,
    timerDuration: 15
};
let lastDifficulty = 'medium';
let timerInt = null;
const CIRC = 2 * Math.PI * 17;

// ============================
// UTIL
// ============================
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ============================
// START GAME
// ============================
function startGame(diff) {
    lastDifficulty = diff;
    AudioEngine.start();

    let pool = [];
    if (selectedCategory === 'all') {
        Object.values(QUESTIONS).forEach(c => pool.push(...c.questions));
    } else {
        pool = [...QUESTIONS[selectedCategory].questions];
    }

    const timerMap = { easy: 20, medium: 15, hard: 10, all: 12 };
    state.timerDuration = timerMap[diff] || 15;

    if (diff !== 'all') {
        const filtered = pool.filter(q => q.d === diff);
        pool = filtered.length >= 5 ? filtered : pool;
    }

    shuffle(pool);
    state.questions = pool.slice(0, Math.min(pool.length, 15));
    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.correct = 0;
    state.answered = false;

    showScreen('quizScreen');
    loadQuestion();
}

// ============================
// LOAD QUESTION
// ============================
function loadQuestion() {
    state.answered = false;
    const q = state.questions[state.index];

    qCounter.textContent = `${state.index + 1}/${state.questions.length}`;
    updateHUD();
    updateProgress();

    // Diff tag
    diffTag.textContent = q.d;
    diffTag.className = 'diff-tag ' + q.d;

    // Category tag
    const catData = selectedCategory !== 'all' ? QUESTIONS[selectedCategory] : null;
    if (catData) {
        catTagIcon.innerHTML = `<use href="${catData.icon}"/>`;
        catTagText.textContent = catData.label;
        catTag.style.display = '';
    } else { catTag.style.display = 'none'; }

    // Question sigil
    if (q.sigil) {
        qSigil.innerHTML = `<svg width="40" height="40" class="q-sigil-svg"><use href="${q.sigil}"/></svg>`;
        qSigil.style.display = '';
    } else { qSigil.style.display = 'none'; }

    qText.textContent = q.q;

    // Build options
    optsGrid.innerHTML = '';
    const letters = ['A','B','C','D'];
    q.o.forEach((opt, i) => {
        const card = document.createElement('div');
        card.className = 'opt-card';
        card.innerHTML = `<span class="opt-letter">${letters[i]}</span><span class="opt-text">${opt}</span>`;
        card.addEventListener('click', () => pick(i));
        optsGrid.appendChild(card);

        // Stagger entrance
        requestAnimationFrame(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, i * 80 + 50);
        });
    });

    loreBox.classList.add('hidden');
    nextBtn.classList.add('hidden');
    startTimer();
}

// ============================
// HUD
// ============================
function updateHUD() {
    scoreLive.textContent = state.score;

    if (state.streak >= 3) {
        streakBadge.classList.add("hot");
        streakNum.textContent = state.streak;
        if (state.streak % 3 === 0) AudioEngine.streak();
    } else {
        streakBadge.classList.remove("hot");
        streakNum.textContent = state.streak;
    }
}

// ============================
// LORE
// ============================
function showLore(text) {
    if (!settings.lore) return;
    loreText.textContent = text;
    loreBox.classList.remove("hidden");
}

// ============================
// PROGRESS
// ============================
function updateProgress() {
    let p = ((state.index) / state.questions.length) * 100;
    progress.style.width = p + "%";
}

// ============================
// TIMER
// ============================
function startTimer() {
    let timeLeft = state.timerDuration;
    updateTimerDisplay(timeLeft);
    clearInterval(timerInt);

    timerInt = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);
        if (timeLeft <= 3) AudioEngine.tickUrgent();
        else if (timeLeft <= 5) AudioEngine.tick();
        if (timeLeft <= 0) { clearInterval(timerInt); timesUp(); }
    }, 1000);
}

function updateTimerDisplay(timeLeft) {
    const dur = state.timerDuration;
    timerCircle.style.strokeDasharray = CIRC;
    timerCircle.style.strokeDashoffset = CIRC * (1 - timeLeft / dur);
    timerNum.textContent = timeLeft;
    const warn = timeLeft <= 5;
    timerCircle.classList.toggle('warn', warn);
    timerNum.classList.toggle('warn', warn);
    timerRing.classList.toggle('pulse-warn', timeLeft <= 3 && timeLeft > 0);

    // Store for scoring
    state._timeLeft = timeLeft;
}

function timesUp() {
    if (state.answered) return;
    state.answered = true;
    state.streak = 0;
    AudioEngine.timeup();

    const cards = document.querySelectorAll('.opt-card');
    const correct = state.questions[state.index].a;
    cards.forEach((c, i) => {
        c.classList.add('disabled');
        if (i === correct) c.classList.add('correct');
    });

    updateHUD();
    showLore(state.questions[state.index].lore);
    nextBtn.classList.remove('hidden');
}

// ============================
// PICK ANSWER
// ============================
function pick(i) {
    if (state.answered) return;
    state.answered = true;
    clearInterval(timerInt);
    timerRing.classList.remove('pulse-warn');

    const correct = state.questions[state.index].a;
    const cards = document.querySelectorAll('.opt-card');

    cards.forEach((c, j) => {
        c.classList.add('disabled');
        if (j === correct) c.classList.add('correct');
    });

    if (i === correct) {
        AudioEngine.correct();
        const bonus = Math.ceil((state._timeLeft || 0) / state.timerDuration * 5);
        state.score += 10 + bonus;
        state.streak++;
        state.correct++;
        if (state.streak > state.maxStreak) state.maxStreak = state.streak;
        if (settings.vibe && navigator.vibrate) navigator.vibrate(50);

        quizBox.classList.add('flash-correct');
        setTimeout(() => quizBox.classList.remove('flash-correct'), 400);
    } else {
        cards[i].classList.add('wrong');
        AudioEngine.wrong();
        state.streak = 0;
        if (settings.vibe && navigator.vibrate) navigator.vibrate([50, 30, 50]);

        quizBox.classList.add('flash-wrong');
        setTimeout(() => quizBox.classList.remove('flash-wrong'), 400);
    }

    updateHUD();
    showLore(state.questions[state.index].lore);
    nextBtn.classList.remove('hidden');
}

// ============================
// NEXT
// ============================
nextBtn.onclick = () => {
    AudioEngine.click();
    state.index++;

    if (state.index < state.questions.length) {
        loadQuestion();
    } else {
        endGame();
    }
};

// ============================
// END GAME
// ============================
function endGame() {
    clearInterval(timerInt);

    const total = state.questions.length;
    const accuracy = Math.round((state.correct / total) * 100);

    let sigilRef, title, quote;
    if (accuracy >= 90) {
        sigilRef = '#ico-crown'; title = 'True Ruler of Westeros';
        quote = '"You were born to sit on the Iron Throne."';
        AudioEngine.fanfare();
    } else if (accuracy >= 70) {
        sigilRef = '#ico-sword'; title = 'Lord Commander';
        quote = '"You know enough to command, but winter tests all."';
        AudioEngine.fanfare();
    } else if (accuracy >= 50) {
        sigilRef = '#ico-shield'; title = 'Sworn Sword';
        quote = '"A loyal blade, but much still to learn."';
        AudioEngine.correct();
    } else {
        sigilRef = '#ico-scroll'; title = "Maester's Apprentice";
        quote = '"The Citadel awaits — return to your studies."';
        AudioEngine.defeat();
    }

    document.getElementById('resSigil').innerHTML = `<svg class="res-sigil-svg" width="72" height="72"><use href="${sigilRef}"/></svg>`;
    document.getElementById('resTitle').textContent = title;
    document.getElementById('resQuote').textContent = quote;

    const statsData = [
        ['Score', state.score, '#ico-flame'],
        ['Correct', `${state.correct}/${total}`, '#ico-shield'],
        ['Streak', state.maxStreak, '#ico-flame'],
        ['Accuracy', `${accuracy}%`, '#ico-crown']
    ];
    document.getElementById('resStats').innerHTML = statsData.map(([l, v, ico]) => `
        <div class="rs">
            <svg class="rs-ico" width="16" height="16"><use href="${ico}"/></svg>
            <div class="rs-val">${v}</div>
            <div class="rs-lbl">${l}</div>
        </div>
    `).join('');

    const bar = document.getElementById('resBarFill');
    bar.className = 'res-bar-fill ' + (accuracy >= 70 ? 'great' : accuracy >= 50 ? 'good' : 'poor');
    bar.style.width = '0%';
    setTimeout(() => bar.style.width = accuracy + '%', 300);

    // Update progress to full
    progress.style.width = '100%';

    saveScore();
    showScreen('resultsScreen');
}

// ============================
// STORAGE
// ============================
function saveScore() {
    const catLabel = selectedCategory === 'all' ? 'All Realms' : QUESTIONS[selectedCategory].label;
    let data = JSON.parse(localStorage.getItem("ironQuiz") || "[]");

    data.push({
        score: state.score,
        correct: state.correct,
        total: state.questions.length,
        accuracy: Math.round((state.correct / state.questions.length) * 100),
        streak: state.maxStreak,
        category: catLabel,
        difficulty: lastDifficulty,
        date: new Date().toLocaleDateString()
    });

    data.sort((a, b) => b.score - a.score);
    data = data.slice(0, 10);

    localStorage.setItem("ironQuiz", JSON.stringify(data));
}

function getScores() {
    try { return JSON.parse(localStorage.getItem("ironQuiz")) || []; } catch(e) { return []; }
}

function clearScores() {
    localStorage.removeItem("ironQuiz");
    renderLeaderboard();
}

// ============================
// LEADERBOARD
// ============================
let lbFilter = 'all';
function renderLeaderboard() {
    const scores = getScores();
    const cats = ['all', ...Object.keys(QUESTIONS)];
    const tabsEl = document.getElementById('lbTabs');
    tabsEl.innerHTML = ['All', ...Object.values(QUESTIONS).map(c => c.label)].map((l, i) =>
        `<button class="lb-tab ${cats[i]===lbFilter?'active':''}" onclick="lbFilter='${cats[i]}';renderLeaderboard()">${l}</button>`
    ).join('');

    const filtered = lbFilter === 'all' ? scores : scores.filter(s => s.category === (QUESTIONS[lbFilter]?.label || lbFilter));
    const list = document.getElementById('lbList');
    if (!filtered.length) {
        list.innerHTML = `<div class="lb-empty"><svg width="40" height="40" style="color:var(--muted);opacity:.3"><use href="#ico-scroll"/></svg><p>No scores yet. Play a quiz!</p></div>`;
        return;
    }
    const medals = ['🥇','🥈','🥉'];
    list.innerHTML = filtered.slice(0, 10).map((s, i) => `
        <div class="lb-row" style="animation-delay:${i*0.05}s">
            <span class="lb-rank">${medals[i] || '#'+(i+1)}</span>
            <div class="lb-info">
                <span class="lb-score">${s.score} pts</span>
                <span class="lb-meta">${s.category || 'Classic'} · ${s.accuracy || '?'}% · 🔥${s.streak || 0}</span>
            </div>
            <span class="lb-date">${s.date}</span>
        </div>
    `).join('');
}

// ============================
// INIT
// ============================
loadSettings();
renderCategories();
