const TRACKS = window.LEARNPATH_TRACKS || {};
const TRACK_ORDER = ['python', 'dsa', 'sql', 'java', 'cpp', 'web', 'js', 'c', 'git'].filter(id => TRACKS[id]);

const badges = [
  { id: 'first', icon: '★', title: 'First step', desc: 'Complete 1 topic', check: s => s.totalDoneAll >= 1 },
  { id: 'basics', icon: '◆', title: 'Basics done', desc: 'Finish Beginner in any track', check: s => s.anyBasicsDone },
  { id: 'multi', icon: '⇄', title: 'Dual track', desc: 'Finish topics in 2+ tracks', check: s => s.activeTracksWithDone >= 2 },
  { id: 'poly', icon: '❖', title: 'Polyglot', desc: 'Finish topics in 5+ tracks', check: s => s.activeTracksWithDone >= 5 },
  { id: 'streak3', icon: '▲', title: '3-day habit', desc: 'Reach a 3-day streak', check: s => s.longest >= 3 },
  { id: 'streak7', icon: '●', title: 'Week warrior', desc: 'Reach a 7-day streak', check: s => s.longest >= 7 },
  { id: 'quiz100', icon: '✓', title: 'Topic master', desc: 'Score 100% on a topic quiz', check: s => s.perfectTopics >= 1 },
  { id: 'pyall', icon: '♛', title: 'Track finisher', desc: 'Complete every topic in any track', check: s => s.anyTrackFinished }
];

// State persisted in localStorage
const STORAGE_KEY = 'learnpath_v2';

function emptyTrackProgress() {
  return {
    progress: {}, bestScores: {}, missed: [], solvedPractice: {},
    practiceRevision: {}, bookmarks: {}, personalNotes: {},
    attempts: 0, correctTotal: 0
  };
}

function normalizeTrackProgress(raw) {
  if (!raw || typeof raw !== 'object') return emptyTrackProgress();
  return {
    progress: raw.progress && typeof raw.progress === 'object' ? raw.progress : {},
    bestScores: raw.bestScores && typeof raw.bestScores === 'object' ? raw.bestScores : {},
    missed: Array.isArray(raw.missed) ? raw.missed : [],
    solvedPractice: raw.solvedPractice && typeof raw.solvedPractice === 'object' ? raw.solvedPractice : {},
    practiceRevision: raw.practiceRevision && typeof raw.practiceRevision === 'object' ? raw.practiceRevision : {},
    bookmarks: raw.bookmarks && typeof raw.bookmarks === 'object' ? raw.bookmarks : {},
    personalNotes: raw.personalNotes && typeof raw.personalNotes === 'object' ? raw.personalNotes : {},
    attempts: Number(raw.attempts) || 0,
    correctTotal: Number(raw.correctTotal) || 0
  };
}

function loadState() {
  try {
    const rawV2 = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (rawV2 && typeof rawV2 === 'object' && rawV2.tracks) {
      const tracks = {};
      TRACK_ORDER.forEach(id => {
        tracks[id] = normalizeTrackProgress(rawV2.tracks[id]);
      });
      return {
        activeTrack: TRACKS[rawV2.activeTrack] ? rawV2.activeTrack : 'python',
        tracks,
        days: Array.isArray(rawV2.days) ? rawV2.days : [],
        reminders: Array.isArray(rawV2.reminders) ? rawV2.reminders.map(r => ({
          ...r,
          trackId: r.trackId && TRACKS[r.trackId] ? r.trackId : 'python'
        })) : [],
        dailyReminder: rawV2.dailyReminder && typeof rawV2.dailyReminder === 'object'
          ? { enabled: !!rawV2.dailyReminder.enabled, time: rawV2.dailyReminder.time || '19:00', lastNotified: rawV2.dailyReminder.lastNotified || '' }
          : { enabled: false, time: '19:00', lastNotified: '' },
        xp: Number(rawV2.xp) || 0,
        profile: rawV2.profile && typeof rawV2.profile === 'object'
          ? {
              name: String(rawV2.profile.name || '').slice(0, 40),
              email: String(rawV2.profile.email || '').slice(0, 80),
              role: String(rawV2.profile.role || 'Student'),
              dailyGoal: Number(rawV2.profile.dailyGoal) || 1
            }
          : { name: '', email: '', role: 'Student', dailyGoal: 1 },
        theme: rawV2.theme === 'dark' ? 'dark' : 'light'
      };
    }

    // Migrate from v1 single-track keys (learnpath_v1 or learnloop_v2)
    const raw = JSON.parse(localStorage.getItem('learnpath_v1') || localStorage.getItem('learnloop_v2') || 'null');
    if (raw && typeof raw === 'object') {
      const tracks = {};
      TRACK_ORDER.forEach(id => { tracks[id] = emptyTrackProgress(); });
      tracks.python = normalizeTrackProgress(raw);
      return {
        activeTrack: 'python',
        tracks,
        days: Array.isArray(raw.days) ? raw.days : [],
        reminders: Array.isArray(raw.reminders) ? raw.reminders.map(r => ({ ...r, trackId: 'python' })) : [],
        dailyReminder: raw.dailyReminder && typeof raw.dailyReminder === 'object'
          ? { enabled: !!raw.dailyReminder.enabled, time: raw.dailyReminder.time || '19:00', lastNotified: raw.dailyReminder.lastNotified || '' }
          : { enabled: false, time: '19:00', lastNotified: '' },
        xp: Number(raw.xp) || 0,
        profile: raw.profile && typeof raw.profile === 'object'
          ? {
              name: String(raw.profile.name || '').slice(0, 40),
              email: String(raw.profile.email || '').slice(0, 80),
              role: String(raw.profile.role || 'Student'),
              dailyGoal: Number(raw.profile.dailyGoal) || 1
            }
          : { name: '', email: '', role: 'Student', dailyGoal: 1 },
        theme: raw.theme === 'dark' ? 'dark' : 'light'
      };
    }
  } catch (e) {}

  // Migrate legacy ll_progress / ll_days if present
  let progress = {}, days = [];
  try { progress = JSON.parse(localStorage.getItem('ll_progress') || '{}'); } catch (e) {}
  try { days = JSON.parse(localStorage.getItem('ll_days') || '[]'); } catch (e) {}
  const tracks = {};
  TRACK_ORDER.forEach(id => { tracks[id] = emptyTrackProgress(); });
  tracks.python.progress = progress;
  return {
    activeTrack: 'python',
    tracks,
    days,
    reminders: [],
    dailyReminder: { enabled: false, time: '19:00', lastNotified: '' },
    xp: 0,
    profile: { name: '', email: '', role: 'Student', dailyGoal: 1 },
    theme: 'light'
  };
}

let state = loadState();
let calView = new Date();
let selectedCalDate = null;
let bannerAction = null;
let currentModalTopic = null;
let currentModalTrackId = null;
let activeCheatKey = null;
let miniCalView = new Date();
let showAllDashTracks = false;

// Quiz runtime state
let activeQuestions = []; // array of indices into current track's questions
let qIndex = 0;
let answered = false;
let quizScore = 0;
let quizMode = 'quick5';
let quizCompleted = false;
let quizHistory = []; // [{ qIdx, choiceIdx, correct }]
let toastTimer = null;

function getTrack(id = state.activeTrack) {
  return TRACKS[id] || TRACKS.python;
}

function getTrackState(id = state.activeTrack) {
  if (!state.tracks[id]) state.tracks[id] = emptyTrackProgress();
  return state.tracks[id];
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

// Local YYYY-MM-DD (avoids UTC shift bugs in IST and other timezones)
function dateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[ch]));
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// Theme
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('themeLabel').textContent = state.theme === 'dark' ? 'Dark' : 'Light';
}
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
}

// Track Switching
function renderTrackSwitcher() {
  const sel = document.getElementById('trackSelect');
  if (!sel) return;
  sel.innerHTML = TRACK_ORDER.map(id => {
    const t = TRACKS[id];
    const st = getTrackStats(id);
    return `<option value="${id}">${escapeHtml(t.name)} (${st.doneCount}/${st.total})</option>`;
  }).join('');
  sel.value = state.activeTrack;
}

function switchTrack(id, silent = false) {
  if (!TRACKS[id]) return;
  const changed = state.activeTrack !== id;
  state.activeTrack = id;
  saveState();
  if (changed) {
    activeQuestions = [];
    qIndex = 0;
    answered = false;
    quizCompleted = false;
    activeCheatKey = TRACKS[id].defaultCheatKey;
    document.getElementById('topicSearch').value = '';
    document.getElementById('topicFilter').value = 'all';
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('practiceSearch').value = '';
    document.getElementById('practiceTopicFilter').value = 'all';
    const dfEl = document.getElementById('practiceDiffFilter');
    if (dfEl) dfEl.value = 'all';
    document.getElementById('practiceLevelFilter').value = 'all';
    document.getElementById('practiceStatusFilter').value = 'all';
    practiceExpandAll = false;
  }
  applyTrackLabels();
  renderTrackSwitcher();
  initQuizSelect();
  initPracticeFilters();
  renderQuizIdle();
  renderTopics();
  renderPractice();
  renderQuickNotes(TRACKS[id].defaultCheatKey);
  renderTutorChrome();
  if (changed) clearChat();
  updateUI();

  // Refresh page header text for the active page
  const activePage = document.querySelector('.page.active');
  if (activePage) updatePageHeader(activePage.id);
  if (!silent && changed) showToast(`Switched to ${TRACKS[id].name} track`);
}

function applyTrackLabels() {
  const tr = getTrack();
  document.getElementById('navLearnLabel').textContent = `${tr.shortName} path`;
  document.getElementById('navTutorLabel').textContent = `${tr.shortName} tutor`;

  const levelHtml = [
    '<option value="all">All levels</option>',
    `<option value="Basics">${escapeHtml(tr.levelLabels.Basics)}</option>`,
    `<option value="Core">${escapeHtml(tr.levelLabels.Core)}</option>`,
    `<option value="Advanced">${escapeHtml(tr.levelLabels.Advanced)}</option>`
  ].join('');

  ['topicFilter', 'practiceLevelFilter'].forEach(elId => {
    const sel = document.getElementById(elId);
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = levelHtml;
    if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
  });
}

// Profile / Login Info & Personalized Greeting
function getInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'L';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getGreetingText() {
  const name = (state.profile && state.profile.name || '').trim();
  const h = new Date().getHours();
  const base = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return name ? `${base}, ${name}` : 'Welcome back';
}

function getGreetingSub() {
  const p = state.profile || {};
  const tr = getTrack();
  if (p.name && p.name.trim()) {
    const goal = Number(p.dailyGoal) || 1;
    return `${p.role || 'Student'} · Active: ${tr.name} · Goal: ${plural(goal, 'topic')}/day`;
  }
  return tr.tagline;
}

function applyProfileUI() {
  const p = state.profile || { name: '', email: '', role: 'Student', dailyGoal: 1 };
  const hasName = !!(p.name && p.name.trim());
  const initials = getInitials(p.name);
  const hAv = document.getElementById('headerAvatar');
  const sAv = document.getElementById('sideAvatar');
  if (hAv) hAv.textContent = initials;
  if (sAv) sAv.textContent = initials;
  const sName = document.getElementById('sideProfileName');
  const sEmail = document.getElementById('sideProfileEmail');
  if (sName) sName.textContent = hasName ? p.name : 'Set up profile';
  if (sEmail) sEmail.textContent = hasName ? (p.email || `${p.role || 'Student'} · ${plural(Number(p.dailyGoal) || 1, 'topic')}/day`) : 'Personalize greeting';
  const signOutBtn = document.getElementById('signOutBtn');
  if (signOutBtn) signOutBtn.classList.toggle('hide', !hasName && !p.email);

  if (document.getElementById('dashboard').classList.contains('active')) {
    updatePageHeader('dashboard');
  }
}

function openProfileModal() {
  const p = state.profile || { name: '', email: '', role: 'Student', dailyGoal: 1 };
  document.getElementById('profName').value = p.name || '';
  document.getElementById('profEmail').value = p.email || '';
  document.getElementById('profRole').value = p.role || 'Student';
  document.getElementById('profGoal').value = String(p.dailyGoal || 1);
  applyProfileUI();
  document.getElementById('profileModal').classList.add('open');
}

function closeProfileModal() {
  document.getElementById('profileModal').classList.remove('open');
}

function saveProfile(event) {
  event.preventDefault();
  const name = document.getElementById('profName').value.trim();
  const email = document.getElementById('profEmail').value.trim();
  const role = document.getElementById('profRole').value;
  const dailyGoal = Number(document.getElementById('profGoal').value) || 1;
  state.profile = { name, email, role, dailyGoal };
  saveState();
  applyProfileUI();
  updateUI();
  closeProfileModal();
  showToast(name ? `Welcome, ${name}!` : 'Profile saved');
}

function clearProfile() {
  state.profile = { name: '', email: '', role: 'Student', dailyGoal: 1 };
  saveState();
  applyProfileUI();
  updateUI();
  closeProfileModal();
  showToast('Signed out of local profile');
}

// Clipboard helper (works in restricted sandbox previews too)
function copyText(text, successMsg = 'Copied!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => fallbackCopyText(text, successMsg));
  } else {
    fallbackCopyText(text, successMsg);
  }
}
function fallbackCopyText(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(successMsg); }
  catch (e) { showToast('Select and copy manually'); }
  document.body.removeChild(ta);
}

// Navigation
function getPageMeta(id) {
  const tr = getTrack();
  return {
    dashboard: { eyebrow: 'Your personal learning space', title: getGreetingText(), sub: getGreetingSub() },
    learn: { eyebrow: `${tr.name} curriculum`, title: tr.learnTitle, sub: tr.learnSub },
    quiz: { eyebrow: 'Active recall', title: `${tr.shortName} practice quiz`, sub: 'Test understanding and clear your review queue.' },
    practice: { eyebrow: 'Exam & interview prep', title: `${tr.shortName} important questions`, sub: 'Classic questions by topic with approaches, runnable code, and outputs.' },
    lab: { eyebrow: 'Interactive sandbox', title: 'Lab & DSA visualizers', sub: 'Run JavaScript/HTML/Python live and step through Binary Search, Sorting, and BFS/DFS.' },
    streak: { eyebrow: 'Schedule & consistency', title: 'Calendar & streak', sub: 'Plan study sessions, set notifications, and keep your streak alive.' },
    tutor: { eyebrow: 'Instant help', title: tr.tutorTitle, sub: tr.tutorSub }
  }[id] || { eyebrow: 'LearnPath', title: getGreetingText(), sub: getGreetingSub() };
}

function updatePageHeader(id) {
  const m = getPageMeta(id);
  document.getElementById('pageEyebrow').textContent = m.eyebrow;
  document.getElementById('pageTitle').textContent = m.title;
  document.getElementById('pageSub').textContent = m.sub;
}

function showPage(id) {
  if (!['dashboard', 'learn', 'quiz', 'practice', 'lab', 'streak', 'tutor'].includes(id)) id = 'dashboard';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('#mainNav button').forEach(b => b.classList.toggle('active', b.dataset.page === id));
  const shell = document.getElementById('appShell');
  if (shell) shell.classList.toggle('dash-mode', id === 'dashboard');
  const ds = document.getElementById('dashSearchResults');
  if (ds) ds.classList.add('hide');
  updatePageHeader(id);
  if (id === 'dashboard') updateUI();
  if (id === 'learn') renderTopics();
  if (id === 'practice') renderPractice();
  if (id === 'streak') renderCalendar();
  if (id === 'quiz' && activeQuestions.length === 0) renderQuizIdle();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('#mainNav button').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.page));
});

// Stats calculation
function getCurrentStreak() {
  const set = new Set(state.days);
  const d = new Date();
  if (!set.has(dateKey(d))) d.setDate(d.getDate() - 1);
  let count = 0;
  while (set.has(dateKey(d))) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  const today = dateKey();
  const yestDate = new Date(); yestDate.setDate(yestDate.getDate() - 1);
  if (!set.has(today) && !set.has(dateKey(yestDate))) return 0;
  return count;
}

function getLongestStreak() {
  if (!state.days.length) return 0;
  const sorted = [...new Set(state.days)].sort();
  let max = 1, run = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T12:00:00');
    const curr = new Date(sorted[i] + 'T12:00:00');
    const diff = Math.round((curr - prev) / 86400000);
    if (diff === 1) { run++; if (run > max) max = run; }
    else { run = 1; }
  }
  return max;
}

function getTrackStats(trackId) {
  const tr = getTrack(trackId);
  const ts = getTrackState(trackId);
  const doneCount = tr.topics.filter((_, i) => ts.progress[i]).length;
  const levels = { Basics: [0, 0], Core: [0, 0], Advanced: [0, 0] };
  tr.topics.forEach((t, i) => {
    levels[t.level][1]++;
    if (ts.progress[i]) levels[t.level][0]++;
  });
  const perfectTopics = Object.values(ts.bestScores).filter(s => s && s.total > 0 && s.correct === s.total).length;
  return { doneCount, total: tr.topics.length, levels, perfectTopics, missed: ts.missed.length, attempts: ts.attempts, correctTotal: ts.correctTotal };
}

function getSummaryStats() {
  const active = getTrackStats(state.activeTrack);
  let totalDoneAll = 0, activeTracksWithDone = 0, anyBasicsDone = false, perfectTopics = 0, anyTrackFinished = false;
  TRACK_ORDER.forEach(id => {
    const st = getTrackStats(id);
    totalDoneAll += st.doneCount;
    if (st.doneCount >= 1) activeTracksWithDone++;
    if (st.levels.Basics[1] > 0 && st.levels.Basics[0] === st.levels.Basics[1]) anyBasicsDone = true;
    if (st.total > 0 && st.doneCount >= st.total) anyTrackFinished = true;
    perfectTopics += st.perfectTopics;
  });
  const current = getCurrentStreak();
  const longest = Math.max(current, getLongestStreak());
  return {
    ...active,
    totalDoneAll,
    activeTracksWithDone,
    anyBasicsDone,
    anyTrackFinished,
    perfectTopics,
    current,
    longest,
    totalDays: new Set(state.days).size
  };
}

const TRACK_CODES = {
  python: 'PY', dsa: 'DS', sql: 'SQ', java: 'JV', cpp: 'C+',
  web: 'HC', js: 'JS', c: 'C', git: 'GL'
};

function toggleHeatmapDay(key) {
  if (!key) return;
  if (key > dateKey()) { showToast('Future days cannot be marked studied'); return; }
  const idx = state.days.indexOf(key);
  if (idx >= 0) {
    state.days.splice(idx, 1);
    state.xp = Math.max(0, state.xp - 15);
    showToast(`Unmarked ${key}`);
  } else {
    state.days.push(key);
    state.xp += 15;
    showToast(`Marked ${key} studied (+15 XP)`);
  }
  saveState();
  renderCalendar();
  updateUI();
}

function renderDashboardAnalytics() {
  const tr = getTrack();
  const ts = getTrackState();
  const listAll = tr.importantQuestions || [];
  const diffs = ['Easy', 'Medium', 'Hard', 'Expert'];
  const solvedTotal = listAll.filter((_, i) => ts.solvedPractice[String(i)]).length;
  const pillEl = document.getElementById('diffTotalPill');
  if (pillEl) pillEl.textContent = `${solvedTotal} / ${listAll.length} solved`;

  const barsEl = document.getElementById('diffBreakdownBars');
  if (barsEl) {
    barsEl.innerHTML = diffs.map(d => {
      const items = listAll.map((item, idx) => ({ item, idx })).filter(e => e.item.difficulty === d);
      const done = items.filter(e => ts.solvedPractice[String(e.idx)]).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      return `<div class="diff-bar-row"><span><b>${d}</b></span><div class="progress"><i class="${d.toLowerCase()}" style="width:${pct}%"></i></div><span class="muted tabular" style="text-align:right">${done}/${items.length}</span></div>`;
    }).join('');
  }

  const wsEl = document.getElementById('weakStrongBox');
  if (wsEl) {
    const entries = Object.entries(ts.bestScores || {})
      .filter(([k, s]) => s && s.total > 0 && tr.topics[Number(k)])
      .map(([k, s]) => ({ title: tr.topics[Number(k)].title, pct: Math.round((s.correct / s.total) * 100) }))
      .sort((a, b) => b.pct - a.pct);
    if (!entries.length) {
      wsEl.innerHTML = '<div>Take a topic quiz in <b>' + escapeHtml(tr.shortName) + '</b> to unlock strongest &amp; weakest topic insights.</div>';
    } else {
      const best = entries[0];
      const worst = entries[entries.length - 1];
      wsEl.innerHTML = `<div>Strongest: <b>${escapeHtml(best.title)}</b> (${best.pct}%)</div>` +
        (entries.length > 1 ? `<div>Focus next: <b>${escapeHtml(worst.title)}</b> (${worst.pct}%)</div>` : '');
    }
  }

  const hmEl = document.getElementById('studyHeatmap');
  const hmMonthsEl = document.getElementById('hmMonths');
  const hmSum = document.getElementById('heatmapSummary');
  if (hmEl) {
    const daySet = new Set(state.days);
    const today = new Date();
    const todayStr = dateKey(today);
    // Align start to Sunday of the week 11 weeks ago so weekday labels match real rows
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() - 77);
    const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    let lastMonth = -1;
    let monthsHtml = '';
    let colsHtml = '';
    let active84 = 0;
    for (let w = 0; w < 12; w++) {
      const weekFirst = new Date(start);
      weekFirst.setDate(start.getDate() + w * 7);
      const m = weekFirst.getMonth();
      monthsHtml += `<span>${m !== lastMonth ? MONTHS[m] : ''}</span>`;
      lastMonth = m;

      let cells = '';
      for (let d = 0; d < 7; d++) {
        const cur = new Date(start);
        cur.setDate(start.getDate() + w * 7 + d);
        const key = dateKey(cur);
        const isFuture = key > todayStr;
        const hit = daySet.has(key);
        if (hit && !isFuture) active84++;
        const isToday = key === todayStr;
        const lvl = hit ? (isToday ? 'l2' : 'l1') : '';
        const cls = ['hm-cell', lvl, isToday ? 'today' : ''].filter(Boolean).join(' ');
        if (isFuture) {
          cells += `<span class="hm-cell" style="opacity:0.25;cursor:default" aria-hidden="true"></span>`;
        } else {
          cells += `<button type="button" class="${cls}" onclick="toggleHeatmapDay('${key}')" title="${key}${hit ? ' — studied (click to unmark)' : ' — click to mark studied'}" aria-label="${key}${hit ? ' studied' : ''}"></button>`;
        }
      }
      colsHtml += `<div class="hm-col">${cells}</div>`;
    }
    if (hmMonthsEl) hmMonthsEl.innerHTML = monthsHtml;
    hmEl.innerHTML = colsHtml;
    if (hmSum) hmSum.textContent = `${plural(active84, 'active day')} (last 12 wks)`;
  }
}

const STUDY_QUOTES = [
  ['First, solve the problem. Then, write the code.', 'John Johnson'],
  ['Make it work, make it right, make it fast.', 'Kent Beck'],
  ['Simplicity is prerequisite for reliability.', 'Edsger W. Dijkstra'],
  ['The only way to learn a new programming language is by writing programs in it.', 'Dennis Ritchie'],
  ['Talk is cheap. Show me the code.', 'Linus Torvalds'],
  ['Good programmers write code that humans can understand.', 'Martin Fowler'],
  ['Debugging is twice as hard as writing the code in the first place.', 'Brian Kernighan'],
  ['Knowledge is of no value unless you put it into practice.', 'Anton Chekhov'],
  ['An investment in knowledge pays the best interest.', 'Benjamin Franklin'],
  ['Programs must be written for people to read, and only incidentally for machines to execute.', 'Harold Abelson'],
  ['We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'Will Durant'],
  ['Small steps, big progress — show up daily.', 'LearnPath']
];

let quoteIdx = Math.floor(Date.now() / 86400000) % STUDY_QUOTES.length;

function renderQuote() {
  const el = document.getElementById('quoteText');
  if (!el) return;
  const [text, author] = STUDY_QUOTES[quoteIdx % STUDY_QUOTES.length];
  el.innerHTML = `<em>“${escapeHtml(text)}”</em> — ${escapeHtml(author)}`;
}

function nextQuote() {
  quoteIdx = (quoteIdx + 1) % STUDY_QUOTES.length;
  renderQuote();
}

function resumeActiveTopic() {
  const tr = getTrack();
  const ts = getTrackState();
  const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
  openLesson(nextIdx !== -1 ? nextIdx : 0, tr.id);
}

function startActiveNextQuiz() {
  const tr = getTrack();
  const ts = getTrackState();
  const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
  if (nextIdx !== -1) startTopicQuiz(nextIdx, tr.id);
  else startModeQuiz('quick10', tr.id);
}

function toggleAllTracksGrid() {
  showAllDashTracks = !showAllDashTracks;
  const grid = document.getElementById('tracksOverview');
  const btn = document.getElementById('toggleAllTracksBtn');
  if (grid) grid.classList.toggle('hide', !showAllDashTracks);
  if (btn) btn.textContent = showAllDashTracks ? 'Show Less ‹' : 'View All ›';
}

function handleDashSearch(raw) {
  const box = document.getElementById('dashSearchResults');
  if (!box) return;
  const q = String(raw || '').trim().toLowerCase();
  if (!q) {
    box.classList.add('hide');
    box.innerHTML = '';
    return;
  }
  const matches = [];
  for (const tid of TRACK_ORDER) {
    const tr = TRACKS[tid];
    const tName = `${tr.name} ${tr.shortName}`.toLowerCase();
    for (let i = 0; i < tr.topics.length; i++) {
      const t = tr.topics[i];
      const hay = [t.title, t.desc, tName, ...(t.keys || [])].join(' ').toLowerCase();
      if (hay.includes(q)) {
        matches.push({ tid, tr, ti: i, t });
        if (matches.length >= 8) break;
      }
    }
    if (matches.length >= 8) break;
  }
  if (!matches.length) {
    box.innerHTML = `<div class="rr-empty" style="padding:10px 12px">No topics match “${escapeHtml(raw.trim())}”.</div>`;
    box.classList.remove('hide');
    return;
  }
  box.innerHTML = matches.map(({ tid, tr, ti, t }) =>
    `<button type="button" class="ds-item" onclick="selectDashSearchResult('${tid}', ${ti})">
      <span><b>${escapeHtml(t.title)}</b><br><small>${escapeHtml(t.desc).slice(0, 72)}${t.desc.length > 72 ? '…' : ''}</small></span>
      <span class="pill neutral">${escapeHtml(tr.shortName)}</span>
    </button>`
  ).join('');
  box.classList.remove('hide');
}

function selectDashSearchResult(tid, ti) {
  const box = document.getElementById('dashSearchResults');
  const inp = document.getElementById('globalDashSearch');
  if (box) box.classList.add('hide');
  if (inp) inp.value = '';
  openLesson(ti, tid);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest || !e.target.closest('.dash-search-wrap')) {
    const box = document.getElementById('dashSearchResults');
    if (box) box.classList.add('hide');
  }
});

function shiftMiniMonth(delta) {
  miniCalView = new Date(miniCalView.getFullYear(), miniCalView.getMonth() + delta, 1);
  renderMiniCalendar();
}

function onMiniCalDayClick(key) {
  if (key > dateKey()) {
    selectCalDay(key);
    showPage('streak');
    return;
  }
  toggleHeatmapDay(key);
}

function renderMiniCalendar() {
  const grid = document.getElementById('rrCalendar');
  const lbl = document.getElementById('rrMonthLabel');
  if (!grid || !lbl) return;
  const year = miniCalView.getFullYear();
  const month = miniCalView.getMonth();
  const todayStr = dateKey();
  lbl.textContent = miniCalView.toLocaleString(undefined, { month: 'long', year: 'numeric' });

  const daySet = new Set(state.days);
  const remDates = new Set((state.reminders || []).filter(r => !r.done).map(r => r.date));
  const firstOffset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  let html = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<div class="rr-dow">${d}</div>`).join('');
  for (let i = firstOffset - 1; i >= 0; i--) {
    html += `<span class="rr-day muted">${prevMonthDays - i}</span>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const key = dateKey(new Date(year, month, d));
    const isToday = key === todayStr;
    const isStudied = daySet.has(key);
    const hasRem = remDates.has(key);
    const isFuture = key > todayStr;
    const cls = ['rr-day', isStudied && !isToday ? 'studied' : '', isToday ? 'today' : '', hasRem ? 'has-rem' : ''].filter(Boolean).join(' ');
    const title = isFuture
      ? `${key}${hasRem ? ' — reminder scheduled (open Calendar)' : ' — schedule reminder'}`
      : `${key}${isStudied ? ' — studied (click to unmark)' : ' — click to mark studied'}`;
    html += `<button type="button" class="${cls}" onclick="onMiniCalDayClick('${key}')" title="${title}" aria-label="${title}">${d}</button>`;
  }
  const used = firstOffset + daysInMonth;
  const trailing = (7 - (used % 7)) % 7;
  for (let d = 1; d <= trailing; d++) {
    html += `<span class="rr-day muted">${d}</span>`;
  }
  grid.innerHTML = html;
}

function renderDashboardV5() {
  const tr = getTrack();
  const ts = getTrackState();
  const p = state.profile || { name: '', email: '', role: 'Student', dailyGoal: 1 };
  const hasName = !!(p.name && p.name.trim());

  const dateEl = document.getElementById('dashLiveDate');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-GB', {
      weekday: 'long', day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
  const greetEl = document.getElementById('heroGreeting');
  const subEl = document.getElementById('heroSub');
  const resBtn = document.getElementById('heroResumeBtn');
  const qBtn = document.getElementById('heroQuizBtn');
  if (greetEl) {
    const g = getGreetingText();
    greetEl.textContent = g.endsWith('!') ? g : `${g}!`;
  }
  if (subEl) {
    if (nextIdx !== -1) {
      const nt = tr.topics[nextIdx];
      subEl.textContent = `Next in ${tr.name} (${nextIdx + 1}/${tr.topics.length}): ${nt.title} — ${nt.desc}`;
    } else {
      subEl.textContent = `All ${tr.topics.length} ${tr.name} topics finished! Explore another track or stay sharp with a mixed quiz.`;
    }
  }
  if (resBtn) resBtn.textContent = nextIdx !== -1 ? 'Resume lesson' : 'Review topic 1';
  if (qBtn) qBtn.textContent = nextIdx !== -1 ? 'Take quiz' : 'Quick 10 quiz';

  // 3 signature muted gradient featured track cards (active track first, wrapping TRACK_ORDER)
  const featEl = document.getElementById('ltFeaturedTracks');
  if (featEl) {
    const startIdx = Math.max(0, TRACK_ORDER.indexOf(state.activeTrack));
    const featuredIds = [0, 1, 2].map(offset => TRACK_ORDER[(startIdx + offset) % TRACK_ORDER.length]);
    featEl.innerHTML = featuredIds.map((id, slot) => {
      const tObj = TRACKS[id];
      const st = getTrackStats(id);
      const pct = st.total ? Math.round((st.doneCount / st.total) * 100) : 0;
      const impCount = (tObj.importantQuestions || []).length;
      const code = TRACK_CODES[id] || tObj.shortName.slice(0, 2).toUpperCase();
      const pillLabel = slot === 0 ? 'Active' : `${pct}%`;
      const metaSub = st.missed > 0 ? `${plural(st.missed, 'review item')} queued` : `${escapeHtml(tObj.shortName)} · ${st.total} topics`;
      return `<button type="button" class="lt-fcard g${slot}" onclick="switchTrack('${id}')">
        <div class="lt-fcard-top">
          <b>${escapeHtml(tObj.name)}</b>
          <span class="lt-fcard-pill">${pillLabel}</span>
        </div>
        <div class="lt-fcard-dots">
          <span class="lt-mini-chip">${escapeHtml(code)}</span>
          <span class="lt-mini-chip">${st.total}</span>
          <span class="lt-mini-chip count">${tObj.questions.length} quiz · ${impCount} imp</span>
        </div>
        <div class="lt-fcard-meta">
          <span>Completed: ${st.doneCount}/${st.total} (${pct}%)</span>
          <span style="opacity:0.84">${metaSub}</span>
        </div>
        <div class="lt-fcard-bar"><i style="width:${pct}%"></i></div>
      </button>`;
    }).join('');
  }

  // Keep expandable all-9 track grid synced with toggle button state
  const allGrid = document.getElementById('tracksOverview');
  const allBtn = document.getElementById('toggleAllTracksBtn');
  if (allGrid) allGrid.classList.toggle('hide', !showAllDashTracks);
  if (allBtn) allBtn.textContent = showAllDashTracks ? 'Show Less ‹' : 'View All ›';

  // Clean Lessons Table (up to 5 topics starting near first unfinished)
  const ltTitle = document.getElementById('ltLessonsTitle');
  const ltBody = document.getElementById('ltLessonsBody');
  if (ltTitle) ltTitle.textContent = `${tr.shortName} lessons`;
  if (ltBody) {
    const code = TRACK_CODES[tr.id] || tr.shortName.slice(0, 2).toUpperCase();
    const total = tr.topics.length;
    const windowSize = Math.min(5, total);
    let winStart = nextIdx !== -1 ? Math.max(0, nextIdx - 1) : 0;
    if (winStart + windowSize > total) winStart = Math.max(0, total - windowSize);
    const diffMap = { Basics: 'Easy', Core: 'Medium', Advanced: 'Hard' };
    ltBody.innerHTML = tr.topics.slice(winStart, winStart + windowSize).map((t, offset) => {
      const i = winStart + offset;
      const done = !!ts.progress[i];
      const levelLabel = tr.shortLevelLabels[t.level] || t.level;
      const diffText = t.difficulty || diffMap[t.level] || 'Core';
      const diffCls = String(diffText).toLowerCase();
      return `<tr onclick="openLesson(${i}, '${tr.id}')">
        <td class="lt-code-cell">${escapeHtml(code)}</td>
        <td class="topic-name">${i + 1}. ${escapeHtml(t.title)}</td>
        <td>${escapeHtml(levelLabel)}</td>
        <td><span class="pill ${escapeHtml(diffCls)}">${escapeHtml(diffText)}</span></td>
        <td><button type="button" class="lt-row-btn" onclick="event.stopPropagation();openLesson(${i}, '${tr.id}')">Notes</button></td>
        <td><span class="lt-status ${done ? 'done' : 'todo'}"><i aria-hidden="true"></i>${done ? 'Done' : 'Pending'}</span></td>
      </tr>`;
    }).join('');
  }

  // Right Rail Profile, Mini Calendar & Upcoming Reminders
  const rrAv = document.getElementById('rrAvatar');
  const rrName = document.getElementById('rrName');
  const rrRole = document.getElementById('rrRole');
  if (rrAv) rrAv.textContent = getInitials(p.name);
  if (rrName) rrName.textContent = hasName ? p.name : 'Learner';
  if (rrRole) rrRole.textContent = `${p.role || 'Student'} · ${state.xp} XP`;

  renderMiniCalendar();

  const rrRemEl = document.getElementById('rrReminders');
  if (rrRemEl) {
    const upcoming = (state.reminders || [])
      .filter(r => !r.done)
      .sort((a, b) => (`${a.date} ${a.time}`).localeCompare(`${b.date} ${b.time}`))
      .slice(0, 4);
    if (!upcoming.length) {
      rrRemEl.innerHTML = `<div class="rr-empty">No upcoming reminders yet. Tap + to schedule a study alert.</div>`;
    } else {
      rrRemEl.innerHTML = upcoming.map(r =>
        `<button type="button" class="rr-rem-item" onclick="showPage('streak')">
          <span class="rr-rem-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </span>
          <span class="rr-rem-txt">
            <b>${escapeHtml(getReminderLabel(r))}</b>
            <small>${escapeHtml(formatDateNice(r.date))} · ${escapeHtml(formatTime12(r.time))}</small>
          </span>
        </button>`
      ).join('');
    }
  }
}

function updateUI() {
  const tr = getTrack();
  const ts = getTrackState();
  const s = getSummaryStats();
  const pct = tr.topics.length ? Math.round((s.doneCount / tr.topics.length) * 100) : 0;
  const todayDone = state.days.includes(dateKey());
  renderQuote();
  renderDashboardV5();

  // Live Daily Goal meter (now inside Right Rail)
  const goalTarget = Math.max(1, Number((state.profile && state.profile.dailyGoal) || 1));
  const goalPct = todayDone ? 100 : 0;
  const goalRatioEl = document.getElementById('goalRatioText');
  const goalBarEl = document.getElementById('goalBar');
  const goalHintEl = document.getElementById('goalHint');
  if (goalRatioEl) goalRatioEl.textContent = todayDone ? `Done ✓` : `0 / ${goalTarget}`;
  if (goalBarEl) goalBarEl.style.width = `${goalPct}%`;
  if (goalHintEl) goalHintEl.textContent = todayDone
    ? `Streak alive (${plural(s.current, 'day')}).`
    : `Study ${plural(goalTarget, 'topic')} today to log your streak.`;

  // Compact track overview tiles with restrained monogram badges
  document.getElementById('tracksOverview').innerHTML = TRACK_ORDER.map(id => {
    const tObj = TRACKS[id];
    const st = getTrackStats(id);
    const p = st.total ? Math.round((st.doneCount / st.total) * 100) : 0;
    const isAct = id === state.activeTrack;
    const impCount = (tObj.importantQuestions || []).length;
    const subParts = [`${st.doneCount}/${st.total}`, `${tObj.questions.length} quiz`, `${impCount} imp`];
    if (st.missed > 0) subParts.push(`${st.missed} rev`);
    const code = TRACK_CODES[id] || tObj.shortName.slice(0, 2).toUpperCase();
    return `<button type="button" class="track-tile ${isAct ? 'active' : ''}" onclick="switchTrack('${id}')">
      <div class="track-tile-head">
        <span class="track-dot td-${id}" aria-hidden="true">${escapeHtml(code)}</span>
        <div class="track-tile-meta">
          <b>${escapeHtml(tObj.name)}</b>
          <span class="track-tile-sub">${subParts.join(' · ')}</span>
        </div>
        <span class="track-tile-pct">${p}%</span>
      </div>
      <div class="progress green"><i style="width:${p}%"></i></div>
    </button>`;
  }).join('');

  document.getElementById('xpCount').textContent = `${state.xp} XP`;
  document.getElementById('doneCount').textContent = `${s.doneCount} / ${tr.topics.length}`;
  document.getElementById('doneTrackSub').textContent = `${tr.shortName} path`;
  document.getElementById('questionCount').textContent = tr.questions.length;
  document.getElementById('bestAccLabel').textContent = ts.attempts
    ? `${Math.round((ts.correctTotal / ts.attempts) * 100)}% accuracy`
    : 'No attempts yet';

  document.getElementById('streakCount').textContent = plural(s.current, 'day');
  document.getElementById('longestStreakSmall').textContent = `Longest: ${plural(s.longest, 'day')}`;
  document.getElementById('missedCount').textContent = ts.missed.length;
  document.getElementById('missedSub').textContent = ts.missed.length ? 'Ready to review' : 'All caught up';

  const navBadge = document.getElementById('missedNavBadge');
  navBadge.textContent = ts.missed.length;
  navBadge.classList.toggle('hide', ts.missed.length === 0);

  document.getElementById('progressCardTitle').textContent = `${tr.name} topic completion`;
  document.getElementById('completionText').textContent = `${pct}%`;
  document.getElementById('completionBar').style.width = `${pct}%`;

  // Level progress bars
  document.getElementById('levelBars').innerHTML = [
    [tr.levelLabels.Basics, s.levels.Basics],
    [tr.levelLabels.Core, s.levels.Core],
    [tr.levelLabels.Advanced, s.levels.Advanced]
  ].map(([label, [done, total]]) => {
    const p = total ? Math.round((done / total) * 100) : 0;
    return `<div class="mini-bar"><div class="mini-bar-top"><span>${escapeHtml(label)}</span><span>${done}/${total}</span></div><div class="progress green"><i style="width:${p}%"></i></div></div>`;
  }).join('');
  renderDashboardAnalytics();

  // Dynamic Suggested Next Steps
  const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
  const card1 = nextIdx !== -1
    ? `<div class="card next-card">
         <div><span class="pill">Up next · ${escapeHtml(tr.shortName)} #${nextIdx + 1}</span></div>
         <h3>${escapeHtml(tr.topics[nextIdx].title)}</h3>
         <p>${escapeHtml(tr.topics[nextIdx].desc)}</p>
         <div class="next-actions">
           <button class="btn sm" type="button" onclick="openLesson(${nextIdx}, '${tr.id}')">Study lesson</button>
           <button class="btn light sm" type="button" onclick="startTopicQuiz(${nextIdx}, '${tr.id}')">Take quiz</button>
         </div>
       </div>`
    : `<div class="card next-card">
         <div><span class="pill green">Track complete</span></div>
         <h3>You finished ${escapeHtml(tr.name)}!</h3>
         <p>Great work completing all ${tr.topics.length} ${escapeHtml(tr.name)} topics. Keep sharp with a mixed quiz.</p>
         <div class="next-actions">
           <button class="btn sm" type="button" onclick="startModeQuiz('quick10')">Quick 10 quiz</button>
         </div>
       </div>`;

  const card2 = ts.missed.length > 0
    ? `<div class="card next-card">
         <div><span class="pill red">Review queue</span></div>
         <h3>${plural(ts.missed.length, 'missed question')}</h3>
         <p>Revisit ${escapeHtml(tr.name)} questions you missed before to lock them in.</p>
         <div class="next-actions">
           <button class="btn sm" type="button" onclick="startModeQuiz('missed')">Review now</button>
         </div>
       </div>`
    : `<div class="card next-card">
         <div><span class="pill">Active recall</span></div>
         <h3>Quick 5-question quiz</h3>
         <p>Test yourself across random ${escapeHtml(tr.name)} topics in under two minutes.</p>
         <div class="next-actions">
           <button class="btn light sm" type="button" onclick="startModeQuiz('quick5')">Start Quick 5</button>
         </div>
       </div>`;

  const activeRems = (state.reminders || []).filter(r => !r.done).sort((a, b) => (`${a.date} ${a.time}`).localeCompare(`${b.date} ${b.time}`));
  const nextRem = activeRems[0];
  const bellDot = document.getElementById('bellCount');
  const calBadge = document.getElementById('calNavBadge');
  const dueOrTodayCount = activeRems.filter(r => r.date <= dateKey()).length;
  bellDot.textContent = dueOrTodayCount || activeRems.length;
  bellDot.classList.toggle('hide', activeRems.length === 0);
  bellDot.style.background = dueOrTodayCount > 0 ? 'var(--red)' : 'var(--accent)';
  calBadge.textContent = activeRems.length;
  calBadge.classList.toggle('hide', activeRems.length === 0);

  const remHint = nextRem ? ` Next: ${nextRem.date} at ${formatTime12(nextRem.time)}.` : '';
  const card3 = `<div class="card next-card">
       <div><span class="pill ${todayDone ? 'green' : 'amber'}">${todayDone ? 'Done today ✓' : 'Daily habit'}</span></div>
       <h3>${todayDone ? 'Streak kept alive!' : 'Keep your streak'}</h3>
       <p>${todayDone ? `You logged today. Streak: ${plural(s.current, 'day')}.${remHint}` : `Complete a lesson, finish a quiz, or schedule a reminder.${remHint}`}</p>
       <div class="next-actions">
         <button class="btn ${todayDone ? 'success' : 'light'} sm" type="button" onclick="${todayDone ? "showPage('streak')" : 'markToday(true)'}">${todayDone ? 'Open calendar' : 'Mark today (+15 XP)'}</button>
       </div>
     </div>`;

  document.getElementById('nextStepsGrid').innerHTML = card1 + card2 + card3;

  // Streak panel metrics
  document.getElementById('streakBig').textContent = `${plural(s.current, 'day')} streak`;
  document.getElementById('streakBar').style.width = `${Math.min((s.current / 7) * 100, 100)}%`;
  document.getElementById('mCurrent').textContent = s.current;
  document.getElementById('mLongest').textContent = s.longest;
  document.getElementById('mTotalDays').textContent = s.totalDays;

  const markBtn = document.getElementById('markTodayBtn');
  if (todayDone) {
    markBtn.textContent = 'Today marked complete ✓';
    markBtn.classList.add('success');
  } else {
    markBtn.textContent = 'Mark today complete';
    markBtn.classList.remove('success');
  }

  // Badges
  document.getElementById('badgesGrid').innerHTML = badges.map(b => {
    const unlocked = b.check(s);
    return `<div class="badge-item ${unlocked ? 'unlocked' : ''}">
      <div class="badge-icon" aria-hidden="true">${b.icon}</div>
      <div><b>${b.title}</b><small>${b.desc}</small></div>
    </div>`;
  }).join('');
}

// Learning Path
function renderTopics() {
  const tr = getTrack();
  const ts = getTrackState();
  const level = document.getElementById('topicFilter').value;
  const status = document.getElementById('statusFilter').value;
  const q = document.getElementById('topicSearch').value.trim().toLowerCase();

  const items = tr.topics.map((t, i) => ({ t, i })).filter(({ t, i }) => {
    if (level !== 'all' && t.level !== level) return false;
    if (status === 'done' && !ts.progress[i]) return false;
    if (status === 'todo' && ts.progress[i]) return false;
    if (q) {
      const hay = [t.title, t.desc, t.difficulty || '', t.time || '', ...(t.keys || [])].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById('learnSummary').textContent = `${items.length} of ${tr.topics.length} ${tr.name} topics`;
  document.getElementById('learnSub').textContent = tr.learnSub;

  const list = document.getElementById('topicList');
  if (!items.length) {
    list.innerHTML = `<div class="empty-state">No topics match your filters. Try clearing the search box.</div>`;
    return;
  }

  list.innerHTML = items.map(({ t, i }) => {
    const done = !!ts.progress[i];
    const best = ts.bestScores[i];
    const levelLabel = tr.shortLevelLabels[t.level] || t.level;
    const diffPill = t.difficulty
      ? `<span class="pill ${t.difficulty.toLowerCase()}">${escapeHtml(t.difficulty)}</span>`
      : '';
    const timePill = t.time
      ? `<span class="pill neutral">${escapeHtml(t.time)}</span>`
      : '';
    const scorePill = best
      ? `<span class="pill ${best.correct === best.total ? 'green' : 'amber'}">Best ${best.correct}/${best.total}</span>`
      : '';
    const isBookmarked = !!(ts.bookmarks && ts.bookmarks[i]);
    const hasNote = !!(ts.personalNotes && ts.personalNotes[i]);
    const bmPill = isBookmarked ? '<span class="pill amber">★ Saved</span>' : '';
    const notePill = hasNote ? '<span class="pill neutral">Note</span>' : '';
    const docsUrl = tr.getDocsUrl(t);
    const ytQuery = tr.getYtQuery(t);
    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ytQuery)}`;
    return `<article class="topic ${done ? 'done' : ''} ${isBookmarked ? 'bookmarked' : ''}">
      <div class="topic-head">
        <h3>${i + 1}. ${escapeHtml(t.title)}</h3>
        ${done ? '<span class="pill green">Done ✓</span>' : `<span class="pill neutral">${escapeHtml(levelLabel)}</span>`}
      </div>
      <p>${escapeHtml(t.desc)}</p>
      <div class="topic-meta">${diffPill}${timePill}${scorePill}${bmPill}${notePill}</div>
      <div class="topic-actions">
        <button class="btn sm" type="button" onclick="openLesson(${i}, '${tr.id}')">Read notes</button>
        <button class="btn light sm" type="button" onclick="startTopicQuiz(${i}, '${tr.id}')">Topic quiz</button>
      </div>
      <div class="topic-links">
        <span class="topic-link-group">
          <a class="topic-link" target="_blank" rel="noopener noreferrer" href="${docsUrl}">${escapeHtml(tr.docsBtnLabel)}</a>
          <button class="topic-copy-mini" type="button" onclick="copyText('${docsUrl}', 'Copied docs link — paste in a new browser tab!')" title="Copy docs URL">Copy</button>
        </span>
        <span class="topic-link-group">
          <a class="topic-link" target="_blank" rel="noopener noreferrer" href="${ytUrl}">YouTube ↗</a>
          <button class="topic-copy-mini" type="button" onclick="copyText('${ytUrl}', 'Copied YouTube link — paste in a new tab!')" title="Copy YouTube search URL">Copy</button>
        </span>
      </div>
    </article>`;
  }).join('');
}

function getTrackLang(tr) {
  if (tr && tr.lang) return tr.lang;
  if (tr && (tr.id === 'python' || tr.id === 'dsa')) return 'python';
  return 'python';
}

function updateModalBookmarkBtn() {
  const btn = document.getElementById('modalBookmarkBtn');
  if (!btn || currentModalTopic === null) return;
  const ts = getTrackState(currentModalTrackId || state.activeTrack);
  const on = !!(ts.bookmarks && ts.bookmarks[currentModalTopic]);
  btn.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
  btn.className = on ? 'btn light sm' : 'btn outline sm';
}

function toggleTopicBookmark() {
  if (currentModalTopic === null) return;
  const ts = getTrackState(currentModalTrackId || state.activeTrack);
  if (!ts.bookmarks) ts.bookmarks = {};
  if (ts.bookmarks[currentModalTopic]) {
    delete ts.bookmarks[currentModalTopic];
    showToast('Bookmark removed');
  } else {
    ts.bookmarks[currentModalTopic] = true;
    showToast('Topic bookmarked for revision ★');
  }
  saveState();
  updateModalBookmarkBtn();
  renderTopics();
}

function savePersonalNote() {
  if (currentModalTopic === null) return;
  const ts = getTrackState(currentModalTrackId || state.activeTrack);
  if (!ts.personalNotes) ts.personalNotes = {};
  const val = document.getElementById('personalNoteInput').value;
  if (val.trim()) ts.personalNotes[currentModalTopic] = val;
  else delete ts.personalNotes[currentModalTopic];
  saveState();
  const st = document.getElementById('personalNoteStatus');
  if (st) st.textContent = val.trim() ? '(saved ✓)' : '(saved locally)';
  renderTopics();
}

function runLessonInLab() {
  if (currentModalTopic === null) return;
  const tr = getTrack(currentModalTrackId || state.activeTrack);
  const t = tr.topics[currentModalTopic];
  if (!t || typeof loadIntoLab !== 'function') return;
  closeLesson();
  loadIntoLab(t.code, getTrackLang(tr));
}

// Interactive Lesson Modal
function openLesson(i, trackId = state.activeTrack) {
  if (trackId && TRACKS[trackId] && trackId !== state.activeTrack) {
    switchTrack(trackId, true);
  }
  const tr = getTrack(trackId);
  const ts = getTrackState(tr.id);
  const t = tr.topics[i];
  if (!t) return;
  currentModalTrackId = tr.id;
  currentModalTopic = i;

  const lang = getTrackLang(tr);
  const ytQuery = tr.getYtQuery(t);
  document.getElementById('modalLevel').textContent = `${tr.name} · ${tr.levelLabels[t.level] || t.level} · Topic ${i + 1} of ${tr.topics.length}`;
  document.getElementById('modalTitle').textContent = t.title;
  document.getElementById('modalSummary').textContent = t.desc;

  // Show Time / Space / Difficulty bar when provided
  const compBar = document.getElementById('modalComplexityBar');
  if (t.time || t.space || t.difficulty) {
    const parts = [];
    if (t.difficulty) parts.push(`<span class="pill ${t.difficulty.toLowerCase()}">${escapeHtml(t.difficulty)}</span>`);
    if (t.time) parts.push(`<span class="complexity-item">Time: <code>${escapeHtml(t.time)}</code></span>`);
    if (t.space) parts.push(`<span class="complexity-item">Space: <code>${escapeHtml(t.space)}</code></span>`);
    compBar.innerHTML = parts.join('');
    compBar.classList.remove('hide');
  } else {
    compBar.classList.add('hide');
  }

  document.getElementById('modalBody').textContent = t.lesson;
  document.getElementById('modalNotes').innerHTML = (t.notes || []).map(n => `<li>${escapeHtml(n)}</li>`).join('');
  document.getElementById('modalCodeFilename').textContent = tr.codeFilename;
  const codeEl = document.getElementById('modalCode');
  if (typeof highlightCode === 'function') codeEl.innerHTML = highlightCode(t.code, lang);
  else codeEl.textContent = t.code;
  document.getElementById('modalOutput').textContent = t.output;

  const runLabBtn = document.getElementById('runInLabBtn');
  if (runLabBtn) runLabBtn.classList.toggle('hide', !['js', 'html', 'python'].includes(lang));

  const prevBox = document.getElementById('modalHtmlPreviewBox');
  const prevFrame = document.getElementById('modalHtmlPreview');
  if (prevBox && prevFrame) {
    if (lang === 'html') {
      prevFrame.srcdoc = t.code;
      prevBox.classList.remove('hide');
    } else {
      prevBox.classList.add('hide');
      prevFrame.srcdoc = '';
    }
  }

  document.getElementById('modalTip').innerHTML = `<b>Pro tip:</b> ${escapeHtml(t.tip)}`;
  const noteInput = document.getElementById('personalNoteInput');
  if (noteInput) noteInput.value = (ts.personalNotes && ts.personalNotes[i]) || '';
  const noteSt = document.getElementById('personalNoteStatus');
  if (noteSt) noteSt.textContent = (ts.personalNotes && ts.personalNotes[i]) ? '(saved ✓)' : '(saved locally)';

  const docsLink = document.getElementById('modalDocsLink');
  docsLink.textContent = tr.docsModalLabel;
  docsLink.href = tr.getDocsUrl(t);
  document.getElementById('modalYtLink').href = `https://www.youtube.com/results?search_query=${encodeURIComponent(ytQuery)}`;
  document.getElementById('modalYtQuery').textContent = ytQuery;
  document.getElementById('modalPrevBtn').disabled = i <= 0;
  document.getElementById('modalNextBtn').disabled = i >= tr.topics.length - 1;
  updateModalBookmarkBtn();
  updateModalCompleteBtn();
  document.getElementById('lessonModal').classList.add('open');
}

function copyCurrentTopicLink(kind) {
  if (currentModalTopic === null) return;
  const tr = getTrack(currentModalTrackId || state.activeTrack);
  const t = tr.topics[currentModalTopic];
  const query = tr.getYtQuery(t);
  if (kind === 'docs') {
    copyText(tr.getDocsUrl(t), 'Copied reference link!');
  } else if (kind === 'yt') {
    copyText(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, 'Copied YouTube link — paste in a new tab!');
  } else {
    copyText(query, `Copied search: "${query}"`);
  }
}

function stepLesson(delta) {
  if (currentModalTopic === null) return;
  const tr = getTrack(currentModalTrackId || state.activeTrack);
  const next = currentModalTopic + delta;
  if (next >= 0 && next < tr.topics.length) openLesson(next, tr.id);
}

function updateModalCompleteBtn() {
  const btn = document.getElementById('modalCompleteBtn');
  const ts = getTrackState(currentModalTrackId || state.activeTrack);
  const done = !!ts.progress[currentModalTopic];
  btn.textContent = done ? 'Completed ✓ (Undo)' : 'Mark complete (+25 XP)';
  btn.className = done ? 'btn success' : 'btn';
}

function toggleCurrentLessonComplete() {
  if (currentModalTopic === null) return;
  const trackId = currentModalTrackId || state.activeTrack;
  const tr = getTrack(trackId);
  const ts = getTrackState(trackId);
  const i = currentModalTopic;
  if (ts.progress[i]) {
    delete ts.progress[i];
    showToast('Topic unmarked');
  } else {
    ts.progress[i] = true;
    state.xp += 25;
    recordTodaySilent();
    showToast(`Completed "${tr.topics[i].title}" (+25 XP)`);
  }
  saveState();
  updateModalCompleteBtn();
  renderTopics();
  updateUI();
}

function startQuizFromModal() {
  const idx = currentModalTopic;
  const trackId = currentModalTrackId || state.activeTrack;
  closeLesson();
  if (idx !== null) startTopicQuiz(idx, trackId);
}

function openPracticeFromModal() {
  const idx = currentModalTopic;
  const trackId = currentModalTrackId || state.activeTrack;
  closeLesson();
  if (trackId && TRACKS[trackId] && trackId !== state.activeTrack) {
    switchTrack(trackId, true);
  }
  showPage('practice');
  initPracticeFilters();
  if (idx !== null) {
    document.getElementById('practiceTopicFilter').value = String(idx);
    const dfEl = document.getElementById('practiceDiffFilter');
    if (dfEl) dfEl.value = 'all';
    document.getElementById('practiceLevelFilter').value = 'all';
    document.getElementById('practiceStatusFilter').value = 'all';
    document.getElementById('practiceSearch').value = '';
  }
  renderPractice();
}

function closeLesson() {
  document.getElementById('lessonModal').classList.remove('open');
}

function copyLessonCode() {
  const code = document.getElementById('modalCode').textContent;
  const btn = document.getElementById('copyCodeBtn');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => {
      btn.textContent = 'Copied ✓';
      setTimeout(() => btn.textContent = 'Copy code', 1500);
    }).catch(() => fallbackCopy(code, btn));
  } else {
    fallbackCopy(code, btn);
  }
}
function fallbackCopy(text, btn) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); btn.textContent = 'Copied ✓'; } catch (e) {}
  document.body.removeChild(ta);
  setTimeout(() => btn.textContent = 'Copy code', 1500);
}

// Quiz
function initQuizSelect() {
  const tr = getTrack();
  const ts = getTrackState();
  const sel = document.getElementById('quizTopic');
  const opts = [
    '<option value="quick5">Quick 5 (Mixed)</option>',
    '<option value="quick10">Challenge 10 (Mixed)</option>',
    `<option value="all">Full mixed (${tr.questions.length})</option>`,
    `<option value="missed">Review missed (${ts.missed.length})</option>`,
    `<optgroup label="${escapeHtml(tr.name)} topics">` + tr.topics.map((t, i) => `<option value="topic:${i}">${i + 1}. ${escapeHtml(t.title)}</option>`).join('') + '</optgroup>'
  ];
  const prev = sel.value;
  sel.innerHTML = opts.join('');
  if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startTopicQuiz(i, trackId = state.activeTrack) {
  if (trackId && TRACKS[trackId] && trackId !== state.activeTrack) {
    switchTrack(trackId, true);
  }
  showPage('quiz');
  initQuizSelect();
  document.getElementById('quizTopic').value = `topic:${i}`;
  beginQuiz();
}

function startModeQuiz(mode, trackId = state.activeTrack) {
  if (trackId && TRACKS[trackId] && trackId !== state.activeTrack) {
    switchTrack(trackId, true);
  }
  showPage('quiz');
  initQuizSelect();
  document.getElementById('quizTopic').value = mode;
  beginQuiz();
}

function renderQuizIdle() {
  const tr = getTrack();
  document.getElementById('quizLabel').textContent = `${tr.shortName} practice`;
  document.getElementById('quizProgress').textContent = 'Ready';
  document.getElementById('quizProgressBar').style.width = '0%';
  document.getElementById('questionText').textContent = `Choose a ${tr.name} quiz mode above and start practicing (${tr.questions.length} questions with worked solutions).`;
  document.getElementById('questionCode').classList.add('hide');
  document.getElementById('options').innerHTML = '';
  document.getElementById('feedbackBox').classList.add('hide');
  document.getElementById('solutionBox').classList.add('hide');
  document.getElementById('quizReviewWrap').classList.add('hide');
  document.getElementById('studyQuizTopicBtn').classList.add('hide');
  document.getElementById('quizScoreText').textContent = 'Score: 0';
  document.getElementById('nextBtn').textContent = 'Start quiz';
  document.getElementById('nextBtn').disabled = false;
}

function beginQuiz() {
  const tr = getTrack();
  const ts = getTrackState();
  quizMode = document.getElementById('quizTopic').value;
  const shouldShuffle = document.getElementById('shuffleToggle').checked;
  let indices = [];

  if (quizMode === 'missed') {
    indices = ts.missed.filter(idx => idx >= 0 && idx < tr.questions.length);
    if (!indices.length) {
      activeQuestions = [];
      quizHistory = [];
      quizCompleted = false;
      document.getElementById('quizLabel').textContent = 'Review queue';
      document.getElementById('quizProgress').textContent = 'Empty';
      document.getElementById('questionText').textContent = `No missed ${tr.name} questions right now — nice work!`;
      document.getElementById('questionCode').classList.add('hide');
      document.getElementById('options').innerHTML = '';
      document.getElementById('solutionBox').classList.add('hide');
      document.getElementById('quizReviewWrap').classList.add('hide');
      const fb = document.getElementById('feedbackBox');
      fb.textContent = 'Try a Quick 5 or topic quiz to keep practicing.';
      fb.className = 'feedback-box ok';
      document.getElementById('nextBtn').textContent = 'Start Quick 5';
      document.getElementById('nextBtn').disabled = false;
      return;
    }
  } else if (quizMode.startsWith('topic:')) {
    const topicIdx = Number(quizMode.split(':')[1]);
    indices = tr.questions.map((q, idx) => q[0] === topicIdx ? idx : -1).filter(idx => idx !== -1);
  } else {
    indices = tr.questions.map((_, idx) => idx);
  }

  if (shouldShuffle || quizMode === 'quick5' || quizMode === 'quick10') {
    indices = shuffle(indices);
  }
  if (quizMode === 'quick5') indices = indices.slice(0, 5);
  if (quizMode === 'quick10') indices = indices.slice(0, 10);

  activeQuestions = indices;
  quizHistory = [];
  qIndex = 0;
  quizScore = 0;
  answered = false;
  quizCompleted = false;
  renderQuestion();
}

function renderQuestion() {
  const tr = getTrack();
  const fb = document.getElementById('feedbackBox');
  const solBox = document.getElementById('solutionBox');
  const codeEl = document.getElementById('questionCode');
  const revWrap = document.getElementById('quizReviewWrap');
  const studyBtn = document.getElementById('studyQuizTopicBtn');

  if (qIndex >= activeQuestions.length) {
    finishQuiz();
    return;
  }

  const qIdx = activeQuestions[qIndex];
  const q = tr.questions[qIdx];
  answered = false;

  document.getElementById('quizLabel').textContent = `${tr.shortName} · ${tr.topics[q[0]].title}`;
  document.getElementById('quizProgress').textContent = `Question ${qIndex + 1} of ${activeQuestions.length}`;
  document.getElementById('quizProgressBar').style.width = `${(qIndex / activeQuestions.length) * 100}%`;
  document.getElementById('questionText').textContent = q[1];

  if (q[6]) {
    codeEl.textContent = q[6];
    codeEl.classList.remove('hide');
  } else {
    codeEl.textContent = '';
    codeEl.classList.add('hide');
  }

  document.getElementById('quizScoreText').textContent = `Score: ${quizScore} / ${qIndex}`;
  fb.className = 'feedback-box hide';
  solBox.classList.add('hide');
  revWrap.classList.add('hide');
  studyBtn.classList.remove('hide');

  document.getElementById('options').innerHTML = q[2].map((opt, i) =>
    `<button class="quiz-opt" type="button" onclick="chooseAnswer(${i})"><span class="opt-key">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(opt)}</span></button>`
  ).join('');

  document.getElementById('nextBtn').textContent = 'Select an option';
  document.getElementById('nextBtn').disabled = true;
}

function chooseAnswer(choiceIdx) {
  if (answered || qIndex >= activeQuestions.length) return;
  answered = true;

  const tr = getTrack();
  const ts = getTrackState();
  const qIdx = activeQuestions[qIndex];
  const q = tr.questions[qIdx];
  const opts = [...document.querySelectorAll('#options .quiz-opt')];
  const fb = document.getElementById('feedbackBox');
  const solBox = document.getElementById('solutionBox');
  const solText = document.getElementById('solutionText');

  opts.forEach((btn, j) => {
    btn.disabled = true;
    if (j === q[3]) btn.classList.add('correct');
    else if (j === choiceIdx && choiceIdx !== q[3]) btn.classList.add('wrong');
  });

  const isCorrect = choiceIdx === q[3];
  quizHistory.push({ qIdx, choiceIdx, correct: isCorrect });

  ts.attempts++;
  if (isCorrect) {
    quizScore++;
    ts.correctTotal++;
    state.xp += 10;
    ts.missed = ts.missed.filter(m => m !== qIdx);
    fb.textContent = `Correct! ${q[4]}`;
    fb.className = 'feedback-box ok';
  } else {
    if (!ts.missed.includes(qIdx)) ts.missed.push(qIdx);
    fb.textContent = `Not quite. ${q[4]}`;
    fb.className = 'feedback-box bad';
  }

  if (q[5]) {
    solText.textContent = q[5];
    solBox.classList.remove('hide');
  } else {
    solBox.classList.add('hide');
  }

  saveState();
  initQuizSelect();
  document.getElementById('quizScoreText').textContent = `Score: ${quizScore} / ${qIndex + 1}`;
  document.getElementById('quizProgressBar').style.width = `${((qIndex + 1) / activeQuestions.length) * 100}%`;

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = false;
  nextBtn.textContent = qIndex + 1 >= activeQuestions.length ? 'See results' : 'Next question →';
}

function copyCurrentSolution() {
  const txt = document.getElementById('solutionText').textContent;
  if (txt) copyText(txt, 'Copied worked solution!');
}

function finishQuiz() {
  const tr = getTrack();
  const ts = getTrackState();
  quizCompleted = true;
  const total = activeQuestions.length;
  const pct = total ? Math.round((quizScore / total) * 100) : 0;

  if (quizMode.startsWith('topic:')) {
    const topicIdx = Number(quizMode.split(':')[1]);
    const prev = ts.bestScores[topicIdx];
    if (!prev || quizScore > prev.correct || (quizScore === prev.correct && total >= prev.total)) {
      ts.bestScores[topicIdx] = { correct: quizScore, total };
    }
    if (pct >= 50 && !ts.progress[topicIdx]) {
      ts.progress[topicIdx] = true;
      state.xp += 25;
      showToast(`Topic "${tr.topics[topicIdx].title}" completed! (+25 XP)`);
    }
  }

  recordTodaySilent();
  saveState();
  renderTopics();
  initQuizSelect();
  updateUI();

  document.getElementById('quizLabel').textContent = 'Completed';
  document.getElementById('quizProgress').textContent = `${pct}% accuracy`;
  document.getElementById('quizProgressBar').style.width = '100%';
  document.getElementById('questionText').textContent = `Quiz finished! You scored ${quizScore} out of ${total}.`;
  document.getElementById('questionCode').classList.add('hide');
  document.getElementById('options').innerHTML = '';
  document.getElementById('solutionBox').classList.add('hide');
  document.getElementById('studyQuizTopicBtn').classList.add('hide');

  const fb = document.getElementById('feedbackBox');
  fb.textContent = pct === 100
    ? 'Perfect score! Expand any question below to review its worked solution.'
    : pct >= 50
      ? 'Solid progress! Missed questions are expanded below and added to your Review queue.'
      : 'Good warm-up! Review the worked solutions below, then try again.';
  fb.className = pct >= 50 ? 'feedback-box ok' : 'feedback-box bad';

  const revWrap = document.getElementById('quizReviewWrap');
  const revList = document.getElementById('quizReviewList');
  if (quizHistory.length) {
    document.getElementById('quizReviewSub').textContent = `${quizScore} right · ${quizHistory.length - quizScore} to review`;
    revList.innerHTML = quizHistory.map((item, idx) => {
      const q = tr.questions[item.qIdx];
      const userAns = q[2][item.choiceIdx];
      const rightAns = q[2][q[3]];
      const snippetHtml = q[6] ? `<pre>${escapeHtml(q[6])}</pre>` : '';
      const solHtml = q[5] ? `<pre>${escapeHtml(q[5])}</pre>` : '';
      const openAttr = (!item.correct || quizHistory.length <= 4) ? ' open' : '';
      return `<details class="rev-item ${item.correct ? 'ok' : 'bad'}"${openAttr}>
        <summary>
          <span class="rev-q-title">${idx + 1}. ${escapeHtml(q[1])}</span>
          <span class="pill ${item.correct ? 'green' : 'red'}">${item.correct ? 'Correct ✓' : 'Missed'}</span>
        </summary>
        <div class="rev-body">
          ${snippetHtml}
          <div class="rev-ans">
            <span>Your answer: <b>${escapeHtml(userAns)}</b></span>
            ${item.correct ? '' : `<span>Correct answer: <b>${escapeHtml(rightAns)}</b></span>`}
          </div>
          <div>${escapeHtml(q[4])}</div>
          ${solHtml}
        </div>
      </details>`;
    }).join('');
    revWrap.classList.remove('hide');
  } else {
    revWrap.classList.add('hide');
  }

  document.getElementById('nextBtn').disabled = false;
  document.getElementById('nextBtn').textContent = 'Try again';
}

function handleQuizAction() {
  const ts = getTrackState();
  if (!activeQuestions.length) {
    if (quizMode === 'missed' && ts.missed.length === 0) {
      startModeQuiz('quick5');
    } else {
      beginQuiz();
    }
    return;
  }
  if (quizCompleted) {
    beginQuiz();
    return;
  }
  if (!answered) return;
  qIndex++;
  renderQuestion();
}

function openCurrentQuizLesson() {
  const tr = getTrack();
  if (qIndex < activeQuestions.length) {
    const q = tr.questions[activeQuestions[qIndex]];
    openLesson(q[0], tr.id);
  }
}

document.getElementById('quizTopic').addEventListener('change', beginQuiz);

// Keyboard shortcuts for quiz & modals
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (document.getElementById('profileModal').classList.contains('open')) { closeProfileModal(); return; }
    if (document.getElementById('lessonModal').classList.contains('open')) { closeLesson(); return; }
  }
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (!document.getElementById('quiz').classList.contains('active')) return;
  if (document.getElementById('lessonModal').classList.contains('open') || document.getElementById('profileModal').classList.contains('open')) return;

  if (!answered && activeQuestions.length && qIndex < activeQuestions.length) {
    const map = { '1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3 };
    const k = e.key.toLowerCase();
    if (k in map) { e.preventDefault(); chooseAnswer(map[k]); }
  } else if (e.key === 'Enter' && !document.getElementById('nextBtn').disabled) {
    e.preventDefault();
    handleQuizAction();
  }
});

// Streak & Calendar
function recordTodaySilent() {
  const key = dateKey();
  if (!state.days.includes(key)) {
    state.days.push(key);
    state.xp += 15;
  }
}

function markToday(showFeedback = true) {
  const key = dateKey();
  if (!state.days.includes(key)) {
    state.days.push(key);
    state.xp += 15;
    saveState();
    if (showFeedback) showToast('Today marked complete! (+15 XP)');
  } else if (showFeedback) {
    showToast('Today is already marked ✓');
  }
  renderCalendar();
  updateUI();
}

function formatTime12(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return hhmm || '';
  const [hStr, mStr] = hhmm.split(':');
  let h = Number(hStr);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${ampm}`;
}

function formatDateNice(key) {
  const d = new Date(key + 'T12:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function initReminderSelect() {
  const sel = document.getElementById('remTopic');
  if (!sel) return;
  const groups = [
    '<option value="mixed">Mixed practice quiz (active track)</option>',
    '<option value="review">Review missed questions (active track)</option>'
  ];
  TRACK_ORDER.forEach(id => {
    const tr = TRACKS[id];
    groups.push(
      `<optgroup label="${escapeHtml(tr.name)} topics">` +
      tr.topics.map((t, i) => `<option value="${id}:${i}">${i + 1}. ${escapeHtml(t.title)}</option>`).join('') +
      '</optgroup>'
    );
  });
  sel.innerHTML = groups.join('');
}

function toggleDay(key) {
  if (key > dateKey()) return;
  const idx = state.days.indexOf(key);
  if (idx >= 0) {
    state.days.splice(idx, 1);
    if (key === dateKey()) state.xp = Math.max(0, state.xp - 15);
    showToast(`Removed ${key}`);
  } else {
    state.days.push(key);
    if (key === dateKey()) state.xp += 15;
    showToast(`Marked ${key}`);
  }
  saveState();
  renderCalendar();
  updateUI();
}

function selectCalDay(key) {
  selectedCalDate = key;
  const dateInput = document.getElementById('remDate');
  if (dateInput) dateInput.value = key;
  renderCalendar();
}

function toggleSelectedStudied() {
  if (!selectedCalDate || selectedCalDate > dateKey()) return;
  toggleDay(selectedCalDate);
}

function shiftMonth(delta) {
  calView = new Date(calView.getFullYear(), calView.getMonth() + delta, 1);
  renderCalendar();
}

function getReminderLabel(r) {
  const trackId = r.trackId && TRACKS[r.trackId] ? r.trackId : 'python';
  const tr = TRACKS[trackId];
  if (r.topicIdx === 'mixed') return `${tr.shortName}: Mixed practice quiz`;
  if (r.topicIdx === 'review') return `${tr.shortName}: Review missed questions`;
  const t = tr.topics[Number(r.topicIdx)];
  return t ? `${tr.shortName}: ${t.title}` : `${tr.shortName} study`;
}

function launchReminderTarget(trackId, topicIdx) {
  const safeTrack = trackId && TRACKS[trackId] ? trackId : 'python';
  if (topicIdx === 'mixed') startModeQuiz('quick5', safeTrack);
  else if (topicIdx === 'review') startModeQuiz('missed', safeTrack);
  else if (TRACKS[safeTrack].topics[Number(topicIdx)]) openLesson(Number(topicIdx), safeTrack);
  else showPage('streak');
}

function renderReminderItemHTML(r) {
  const trackId = r.trackId && TRACKS[r.trackId] ? r.trackId : 'python';
  const topicText = getReminderLabel(r);
  const noteLine = r.note ? ` · ${escapeHtml(r.note)}` : '';
  const argTopic = (r.topicIdx === 'mixed' || r.topicIdx === 'review') ? `'${r.topicIdx}'` : Number(r.topicIdx);
  return `<div class="rem-item ${r.done ? 'done' : ''}">
    <div class="rem-info">
      <div class="rem-title">${escapeHtml(topicText)}</div>
      <div class="rem-meta">${formatDateNice(r.date)} · ${formatTime12(r.time)}${noteLine}</div>
    </div>
    <div class="rem-actions">
      <button class="btn light sm" type="button" onclick="launchReminderTarget('${trackId}', ${argTopic})">Start</button>
      <button class="btn outline sm" type="button" onclick="exportReminderICS('${r.id}')" title="Download calendar file for phone/Google Calendar">.ics</button>
      <button class="btn outline sm" type="button" onclick="toggleReminderDone('${r.id}')" aria-label="${r.done ? 'Mark incomplete' : 'Mark done'}">${r.done ? '↺' : '✓'}</button>
      <button class="btn outline sm" type="button" onclick="deleteReminder('${r.id}')" aria-label="Delete reminder">×</button>
    </div>
  </div>`;
}

function renderCalendar() {
  const year = calView.getFullYear();
  const month = calView.getMonth();
  const todayKey = dateKey();
  if (!selectedCalDate) selectedCalDate = todayKey;

  const monthName = calView.toLocaleString(undefined, { month: 'long', year: 'numeric' });
  document.getElementById('calMonthLabel').textContent = monthName;

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const daySet = new Set(state.days);
  const remDates = new Set((state.reminders || []).filter(r => !r.done).map(r => r.date));

  let html = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(x => `<div class="cal-dow">${x}</div>`).join('');
  for (let i = 0; i < firstDay; i++) html += '<div></div>';

  for (let d = 1; d <= totalDays; d++) {
    const key = dateKey(new Date(year, month, d));
    const isDone = daySet.has(key);
    const isToday = key === todayKey;
    const isSelected = key === selectedCalDate;
    const hasRem = remDates.has(key);
    html += `<button type="button" class="day ${isDone ? 'done' : ''} ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" onclick="selectCalDay('${key}')" aria-label="${key}${isDone ? ', studied' : ''}${hasRem ? ', has reminder' : ''}">${d}${hasRem ? '<i class="day-dot" aria-hidden="true"></i>' : ''}</button>`;
  }
  document.getElementById('calendar').innerHTML = html;

  const isFuture = selectedCalDate > todayKey;
  const isSelDone = daySet.has(selectedCalDate);
  document.getElementById('selectedDayLabel').textContent = `${formatDateNice(selectedCalDate)}${selectedCalDate === todayKey ? ' (Today)' : ''}`;
  const studiedBtn = document.getElementById('toggleStudiedBtn');
  if (isFuture) {
    studiedBtn.textContent = 'Upcoming date';
    studiedBtn.disabled = true;
    studiedBtn.className = 'btn outline sm';
  } else {
    studiedBtn.disabled = false;
    studiedBtn.textContent = isSelDone ? 'Studied ✓ (Undo)' : 'Mark studied';
    studiedBtn.className = isSelDone ? 'btn success sm' : 'btn outline sm';
  }

  const dayRems = (state.reminders || []).filter(r => r.date === selectedCalDate).sort((a, b) => a.time.localeCompare(b.time));
  document.getElementById('selectedDayReminders').innerHTML = dayRems.length
    ? dayRems.map(renderReminderItemHTML).join('')
    : `<div class="muted" style="font-size:12.5px">No reminders scheduled for this day yet. Use the form to add one.</div>`;

  const allRems = (state.reminders || []).slice().sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return (`${a.date} ${a.time}`).localeCompare(`${b.date} ${b.time}`);
  });
  const activeCount = allRems.filter(r => !r.done).length;
  document.getElementById('upcomingCountPill').textContent = `${activeCount} scheduled`;
  document.getElementById('upcomingReminders').innerHTML = allRems.length
    ? allRems.map(renderReminderItemHTML).join('')
    : `<div class="muted" style="font-size:13px">No study reminders yet. Schedule your next study session on the right!</div>`;
}

function addReminder(event) {
  event.preventDefault();
  const date = document.getElementById('remDate').value;
  const time = document.getElementById('remTime').value;
  const rawVal = document.getElementById('remTopic').value;
  const note = document.getElementById('remNote').value.trim();
  if (!date || !time) return;

  let trackId = state.activeTrack;
  let topicIdx = rawVal;
  if (rawVal.includes(':')) {
    const [tId, idxStr] = rawVal.split(':');
    if (TRACKS[tId]) trackId = tId;
    topicIdx = idxStr;
  }

  const rem = {
    id: 'r_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    date,
    time,
    trackId,
    topicIdx,
    note,
    notified: false,
    done: false
  };
  state.reminders.push(rem);
  selectedCalDate = date;
  const dObj = new Date(date + 'T12:00:00');
  calView = new Date(dObj.getFullYear(), dObj.getMonth(), 1);
  saveState();
  document.getElementById('remNote').value = '';
  renderCalendar();
  updateUI();
  showToast(`Reminder saved for ${formatDateNice(date)} at ${formatTime12(time)}`);
}

function toggleReminderDone(id) {
  const r = state.reminders.find(x => x.id === id);
  if (!r) return;
  r.done = !r.done;
  if (r.done) {
    state.xp += 10;
    recordTodaySilent();
    showToast('Reminder completed! (+10 XP)');
  }
  saveState();
  renderCalendar();
  updateUI();
}

function deleteReminder(id) {
  state.reminders = state.reminders.filter(x => x.id !== id);
  saveState();
  renderCalendar();
  updateUI();
  showToast('Reminder removed');
}

function exportReminderICS(id) {
  const r = state.reminders.find(x => x.id === id);
  if (!r) return;
  const title = `LearnPath — ${getReminderLabel(r)}`;
  const desc = r.note || 'Time for your scheduled study session in LearnPath.';
  const dtStart = r.date.replace(/-/g, '') + 'T' + r.time.replace(':', '') + '00';
  const endDate = new Date(`${r.date}T${r.time}:00`);
  endDate.setMinutes(endDate.getMinutes() + 30);
  const dtEnd = dateKey(endDate).replace(/-/g, '') + 'T' + String(endDate.getHours()).padStart(2, '0') + String(endDate.getMinutes()).padStart(2, '0') + '00';
  const safe = s => String(s).replace(/[,;\\]/g, '\\$&').replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LearnPath//Study Reminder//EN',
    'BEGIN:VEVENT',
    `UID:${r.id}@learnpath.local`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${safe(title)}`,
    `DESCRIPTION:${safe(desc)}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT10M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${safe(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `learnpath-${r.date}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Calendar file (.ics) downloaded');
}

function updateNotifStatusUI() {
  const pill = document.getElementById('notifStatusPill');
  const btn = document.getElementById('enableNotifBtn');
  if (!pill || !btn) return;
  if (!('Notification' in window)) {
    pill.textContent = 'In-app only';
    pill.className = 'pill neutral';
    btn.textContent = 'Browser alerts unavailable';
    btn.disabled = true;
  } else if (Notification.permission === 'granted') {
    pill.textContent = 'Enabled ✓';
    pill.className = 'pill green';
    btn.textContent = 'Browser alerts on';
    btn.disabled = true;
  } else if (Notification.permission === 'denied') {
    pill.textContent = 'In-app only';
    pill.className = 'pill amber';
    btn.textContent = 'Blocked in browser';
    btn.disabled = true;
  } else {
    pill.textContent = 'In-app';
    pill.className = 'pill neutral';
    btn.textContent = 'Enable browser alerts';
    btn.disabled = false;
  }
  const toggle = document.getElementById('dailyRemToggle');
  const timeInput = document.getElementById('dailyRemTime');
  if (toggle && timeInput) {
    toggle.checked = !!state.dailyReminder.enabled;
    timeInput.value = state.dailyReminder.time || '19:00';
  }
}

function enableBrowserNotifications() {
  if (!('Notification' in window)) {
    showToast('In-app reminders are active (browser alerts unsupported here)');
    return;
  }
  Notification.requestPermission().then(perm => {
    updateNotifStatusUI();
    if (perm === 'granted') {
      showToast('Browser notifications enabled!');
      triggerNotification('LearnPath notifications on', 'You will receive alerts for scheduled study sessions.', null, state.activeTrack);
    } else {
      showToast('Browser alerts blocked — in-app alerts still work!');
    }
  }).catch(() => {
    updateNotifStatusUI();
    showToast('Using in-app alerts inside LearnPath');
  });
}

function saveDailyReminder() {
  state.dailyReminder.enabled = document.getElementById('dailyRemToggle').checked;
  state.dailyReminder.time = document.getElementById('dailyRemTime').value || '19:00';
  state.dailyReminder.lastNotified = '';
  saveState();
  showToast(state.dailyReminder.enabled
    ? `Daily reminder set for ${formatTime12(state.dailyReminder.time)}`
    : 'Daily reminder turned off');
}

function triggerNotification(title, body, topicIdx = null, trackId = state.activeTrack) {
  const safeTrack = trackId && TRACKS[trackId] ? trackId : state.activeTrack;
  bannerAction = { trackId: safeTrack, topicIdx };
  document.getElementById('notifBannerTitle').textContent = title;
  document.getElementById('notifBannerBody').textContent = body;
  const act = document.getElementById('notifBannerAction');
  act.textContent = topicIdx === 'mixed'
    ? 'Start quiz'
    : topicIdx === 'review'
      ? 'Review missed'
      : topicIdx !== null && TRACKS[safeTrack].topics[Number(topicIdx)]
        ? 'Open notes'
        : 'Open calendar';
  document.getElementById('notifBanner').classList.remove('hide');

  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification(title, { body }); } catch (e) {}
  }
  showToast(title);
}

function sendTestNotification() {
  const tr = getTrack();
  const ts = getTrackState();
  const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
  const idx = nextIdx >= 0 ? nextIdx : 0;
  triggerNotification(
    'Study reminder (test)',
    `Time to review "${tr.topics[idx].title}" (${tr.name}) and keep your streak alive!`,
    idx,
    tr.id
  );
}

function dismissBanner() {
  document.getElementById('notifBanner').classList.add('hide');
}

function startBannerAction() {
  const target = bannerAction;
  dismissBanner();
  if (target) launchReminderTarget(target.trackId, target.topicIdx);
  else showPage('streak');
}

function checkReminders() {
  const now = new Date();
  const today = dateKey(now);
  const nowHHMM = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  let changed = false;

  (state.reminders || []).forEach(r => {
    if (r.done || r.notified) return;
    if (r.date === today && r.time <= nowHHMM) {
      r.notified = true;
      changed = true;
      triggerNotification(`Time to study: ${getReminderLabel(r)}`, r.note || `Scheduled for ${formatTime12(r.time)} today.`, r.topicIdx, r.trackId);
    }
  });

  if (state.dailyReminder && state.dailyReminder.enabled && state.dailyReminder.lastNotified !== today) {
    if (nowHHMM >= state.dailyReminder.time && !state.days.includes(today)) {
      state.dailyReminder.lastNotified = today;
      changed = true;
      const tr = getTrack();
      const ts = getTrackState();
      const nextIdx = tr.topics.findIndex((_, i) => !ts.progress[i]);
      triggerNotification(`Daily ${tr.shortName} check-in`, 'Take 5 minutes to study one topic and keep your streak alive!', nextIdx >= 0 ? nextIdx : 'mixed', tr.id);
    }
  }

  if (changed) {
    saveState();
    renderCalendar();
    updateUI();
  }
}

function showResetConfirm(show) {
  document.getElementById('resetConfirm').classList.toggle('hide', !show);
}

function resetAllData() {
  const keepTheme = state.theme;
  const keepProfile = state.profile || { name: '', email: '', role: 'Student', dailyGoal: 1 };
  const keepTrack = state.activeTrack;
  const tracks = {};
  TRACK_ORDER.forEach(id => { tracks[id] = emptyTrackProgress(); });
  state = {
    activeTrack: keepTrack,
    tracks,
    days: [],
    reminders: [],
    dailyReminder: { enabled: false, time: '19:00', lastNotified: '' },
    xp: 0,
    profile: keepProfile,
    theme: keepTheme
  };
  saveState();
  showResetConfirm(false);
  activeQuestions = [];
  selectedCalDate = dateKey();
  renderTopics();
  initQuizSelect();
  initPracticeFilters();
  renderPractice();
  renderQuizIdle();
  renderCalendar();
  updateNotifStatusUI();
  updateUI();
  showToast('Progress reset');
}

// Tutor Chat (track-aware, offline rule-based)
function renderTutorChrome() {
  const tr = getTrack();
  document.getElementById('tutorCardTitle').textContent = `${tr.name} study tutor`;
  document.getElementById('tutorCardSub').textContent = tr.tutorSub;
  document.getElementById('chatInput').placeholder = tr.tutorPlaceholder;
  document.getElementById('promptChips').innerHTML = tr.promptChips.map(([label, prompt]) =>
    `<button class="chip" type="button" onclick="askChip('${escapeHtml(prompt).replace(/'/g, '&#39;')}')">${escapeHtml(label)}</button>`
  ).join('');
  document.getElementById('resourceList').innerHTML = tr.resources.map(r => {
    const safeUrl = escapeHtml(r.url);
    const safeLabel = escapeHtml(r.label);
    return `<div class="resource-row">
      <a class="resource-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeLabel} <span>↗</span></a>
      <button class="resource-copy" type="button" onclick="copyText('${r.url}', 'Copied ${safeLabel} link')" aria-label="Copy ${safeLabel} link">Copy</button>
    </div>`;
  }).join('');
}

function addMsg(text, isUser = false, code = '') {
  const box = document.getElementById('chatbox');
  const div = document.createElement('div');
  div.className = 'msg' + (isUser ? ' user' : '');
  div.textContent = text;
  if (code) {
    const pre = document.createElement('pre');
    pre.textContent = code;
    div.appendChild(pre);
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function clearChat() {
  const box = document.getElementById('chatbox');
  box.innerHTML = '';
  addMsg(getTrack().tutorIntro);
}

function askChip(prompt) {
  document.getElementById('chatInput').value = prompt;
  sendChat();
}

function sendChat() {
  const tr = getTrack();
  const ts = getTrackState();
  const input = document.getElementById('chatInput');
  const raw = input.value.trim();
  if (!raw) return;
  addMsg(raw, true);
  input.value = '';
  const s = raw.toLowerCase();

  let reply = '';
  let code = '';

  if (s.includes('next') || s.includes('what should i learn')) {
    const idx = tr.topics.findIndex((_, i) => !ts.progress[i]);
    if (idx === -1) {
      reply = `You have completed all ${tr.topics.length} ${tr.name} topics! Try a Challenge 10 mixed quiz or switch tracks.`;
    } else {
      const t = tr.topics[idx];
      reply = `Your next unfinished ${tr.name} topic is #${idx + 1}: ${t.title}. ${t.lesson}`;
      code = t.code;
    }
  } else if (s.includes('website') || s.includes('edit') || s.includes('how to use')) {
    reply = 'LearnPath saves your progress, streaks, XP, reminders, bookmarks, and personal notes locally in your browser. Switch across all 9 tracks (Python, DSA, SQL, Java, C++, HTML/CSS, JS, C, Git/Linux) using the sidebar dropdown, try live runners & DSA visualizers in Lab, and export JSON backups anytime from Profile.';
  } else if (s.includes('quiz') || s.includes('review')) {
    reply = `Open Practice quiz to pick Quick 5, Challenge 10, a single topic, or Review missed (${ts.missed.length} queued in ${tr.name}). Keys 1–4 and Enter work too.`;
  } else if (s.includes('streak') || s.includes('badge')) {
    const st = getSummaryStats();
    reply = `Your current streak is ${plural(st.current, 'day')} (longest: ${plural(st.longest, 'day')}). Finish a quiz, complete a lesson, or click days in Calendar to log study sessions.`;
  } else {
    const escRe = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matchWord = (text, word) => new RegExp(`\\b${escRe(word)}(?:s|es)?\\b`, 'i').test(text);
    const match = tr.topics.find(t =>
      matchWord(s, t.title.toLowerCase()) || (t.keys || []).some(k => matchWord(s, k))
    );
    if (match) {
      const comp = match.time ? ` (Time: ${match.time}, Space: ${match.space})` : '';
      reply = `${match.title}${comp}: ${match.lesson}\nTip: ${match.tip}`;
      code = match.code;
    } else {
      reply = tr.tutorFallback;
    }
  }

  setTimeout(() => addMsg(reply, false, code), 180);
}

// Built-in Quick Notes Cheat Sheet (track-aware)
function renderQuickNotes(key) {
  const tr = getTrack();
  const qn = tr.quickNotes;
  const chosenKey = (key && qn[key]) ? key : tr.defaultCheatKey;
  activeCheatKey = chosenKey;
  const note = qn[chosenKey];

  document.getElementById('notesCardTitle').textContent = tr.notesTitle;
  document.getElementById('notesCardSub').textContent = tr.notesSub;
  document.getElementById('cheatTabs').innerHTML = Object.entries(qn).map(([k, v]) =>
    `<button type="button" class="cheat-tab ${k === chosenKey ? 'active' : ''}" role="tab" aria-selected="${k === chosenKey}" onclick="renderQuickNotes('${k}')">${escapeHtml(v.label)}</button>`
  ).join('');
  document.getElementById('cheatList').innerHTML = note.items.map(([title, body]) =>
    `<li class="cheat-row"><b>${escapeHtml(title)}</b>${body}</li>`
  ).join('');
  document.getElementById('cheatOpenLessonBtn').textContent = `Open full "${tr.topics[note.topicIdx].title}" notes →`;
}

function openCheatLesson() {
  const tr = getTrack();
  const note = tr.quickNotes[activeCheatKey] || tr.quickNotes[tr.defaultCheatKey];
  openLesson(note.topicIdx, tr.id);
}

// Important Practice Questions (non-quiz with full solutions)
let practiceExpandAll = false;

function initPracticeFilters() {
  const tr = getTrack();
  const sel = document.getElementById('practiceTopicFilter');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = '<option value="all">All topics</option>' +
    tr.topics.map((t, i) => `<option value="${i}">${i + 1}. ${escapeHtml(t.title)}</option>`).join('');
  if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function getDiffPillClass(diff) {
  const d = String(diff || '').toLowerCase();
  if (d === 'easy') return 'easy';
  if (d === 'medium') return 'medium';
  if (d === 'hard') return 'hard';
  if (d === 'expert') return 'expert';
  return 'neutral';
}

function getTagPillClass(tag) {
  const t = String(tag || '').toLowerCase();
  if (t === 'easy') return 'easy';
  if (t === 'medium' || t === 'interview') return 'medium';
  if (t === 'hard') return 'hard';
  if (t === 'expert') return 'expert';
  if (t === 'exam') return 'amber';
  return 'neutral';
}

function printPracticePDF() {
  if (practiceMockMode) {
    window.print();
    return;
  }
  const detailsEls = [...document.querySelectorAll('#practiceList details.imp-sol')];
  const prevStates = detailsEls.map(el => el.open);
  detailsEls.forEach(el => { el.open = true; });
  const restore = () => {
    detailsEls.forEach((el, i) => { el.open = prevStates[i]; });
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);
  window.print();
}

function toggleAllPracticeSolutions() {
  practiceExpandAll = !practiceExpandAll;
  const btn = document.getElementById('toggleAllSolBtn');
  if (btn) btn.textContent = practiceExpandAll ? 'Collapse all solutions' : 'Expand all solutions';
  document.querySelectorAll('#practiceList details.imp-sol').forEach(el => {
    el.open = practiceExpandAll;
  });
}

function togglePracticeSolved(globalIdx) {
  const ts = getTrackState();
  const key = String(globalIdx);
  if (ts.solvedPractice[key]) {
    delete ts.solvedPractice[key];
    state.xp = Math.max(0, state.xp - 10);
    showToast('Marked as to practice');
  } else {
    ts.solvedPractice[key] = true;
    state.xp += 10;
    recordTodaySilent();
    showToast('Question marked solved! (+10 XP)');
  }
  saveState();
  renderPractice();
  updateUI();
}

function copyPracticeCode(globalIdx) {
  const tr = getTrack();
  const item = (tr.importantQuestions || [])[globalIdx];
  if (item && item.code) copyText(item.code, 'Copied solution code!');
}

let practiceMockMode = false;

function toggleMockMode() {
  practiceMockMode = !practiceMockMode;
  const btn = document.getElementById('mockModeBtn');
  if (btn) {
    btn.textContent = practiceMockMode ? 'Exit mock mode' : 'Mock test mode';
    btn.className = practiceMockMode ? 'btn sm' : 'btn light sm';
  }
  const sec = document.getElementById('practice');
  if (sec) sec.classList.toggle('mock-mode', practiceMockMode);
  renderPractice();
  showToast(practiceMockMode ? 'Mock mode ON — solutions hidden (even when printing!)' : 'Solutions visible again');
}

function togglePracticeRevision(globalIdx) {
  const ts = getTrackState();
  if (!ts.practiceRevision) ts.practiceRevision = {};
  const key = String(globalIdx);
  if (ts.practiceRevision[key]) {
    delete ts.practiceRevision[key];
    showToast('Removed from revision list');
  } else {
    ts.practiceRevision[key] = true;
    showToast('Flagged for revision ★');
  }
  saveState();
  renderPractice();
}

function runPracticeInLab(globalIdx) {
  const tr = getTrack();
  const item = (tr.importantQuestions || [])[globalIdx];
  if (item && item.code && typeof loadIntoLab === 'function') {
    loadIntoLab(item.code, getTrackLang(tr));
  }
}

function renderPractice() {
  const tr = getTrack();
  const ts = getTrackState();
  const lang = getTrackLang(tr);
  const canRun = ['js', 'html', 'python'].includes(lang);
  const listAll = tr.importantQuestions || [];
  const listEl = document.getElementById('practiceList');
  if (!listEl) return;

  const pdfBtn = document.getElementById('downloadPdfBtn');
  if (pdfBtn) {
    const file = `learnpath-${tr.id}-bank.pdf`;
    pdfBtn.href = `downloads/${file}`;
    pdfBtn.setAttribute('download', file);
    pdfBtn.textContent = `Download ${tr.shortName} PDF`;
  }

  const solvedTotal = listAll.filter((_, i) => ts.solvedPractice[String(i)]).length;
  const pct = listAll.length ? Math.round((solvedTotal / listAll.length) * 100) : 0;
  document.getElementById('practiceProgressLabel').textContent = `${tr.name} practice progress`;
  document.getElementById('practiceProgressText').textContent = `${solvedTotal} / ${listAll.length} solved`;
  document.getElementById('practiceProgressBar').style.width = `${pct}%`;

  const toggleBtn = document.getElementById('toggleAllSolBtn');
  if (toggleBtn) toggleBtn.textContent = practiceExpandAll ? 'Collapse all solutions' : 'Expand all solutions';

  const topicVal = document.getElementById('practiceTopicFilter').value || 'all';
  const diffEl = document.getElementById('practiceDiffFilter');
  const diffVal = diffEl ? (diffEl.value || 'all') : 'all';
  const levelVal = document.getElementById('practiceLevelFilter').value || 'all';
  const statusVal = document.getElementById('practiceStatusFilter').value || 'all';
  const q = (document.getElementById('practiceSearch').value || '').trim().toLowerCase();

  const filtered = listAll.map((item, idx) => ({ item, idx })).filter(({ item, idx }) => {
    const topic = tr.topics[item.topicIdx];
    if (!topic) return false;
    if (topicVal !== 'all' && item.topicIdx !== Number(topicVal)) return false;
    if (diffVal !== 'all' && (item.difficulty || '') !== diffVal) return false;
    if (levelVal !== 'all' && topic.level !== levelVal) return false;
    const isSolved = !!ts.solvedPractice[String(idx)];
    const isRev = !!(ts.practiceRevision && ts.practiceRevision[String(idx)]);
    if (statusVal === 'done' && !isSolved) return false;
    if (statusVal === 'todo' && isSolved) return false;
    if (statusVal === 'revision' && !isRev) return false;
    if (q) {
      const hay = [topic.title, item.q, item.approach, item.difficulty || '', item.tag || '', item.code || ''].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById('practiceSummary').textContent = `${filtered.length} of ${listAll.length} ${tr.name} important questions`;

  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">No practice questions match your filters. Try resetting filters or search.</div>`;
    return;
  }

  const bannerHtml = practiceMockMode
    ? `<div class="mock-banner">Mock Test Mode active — solutions are hidden for self-testing. Use "Print / Save PDF" for a questions-only test sheet!</div>`
    : '';

  // Group filtered items by topicIdx
  const groups = new Map();
  filtered.forEach(entry => {
    const ti = entry.item.topicIdx;
    if (!groups.has(ti)) groups.set(ti, []);
    groups.get(ti).push(entry);
  });

  listEl.innerHTML = bannerHtml + [...groups.entries()].map(([ti, entries]) => {
    const topic = tr.topics[ti];
    const allForTopic = listAll.map((x, idx) => ({ x, idx })).filter(e => e.x.topicIdx === ti);
    const doneForTopic = allForTopic.filter(e => ts.solvedPractice[String(e.idx)]).length;
    const cardsHtml = entries.map(({ item, idx }) => {
      const isSolved = !!ts.solvedPractice[String(idx)];
      const isRev = !!(ts.practiceRevision && ts.practiceRevision[String(idx)]);
      const diffLabel = item.difficulty || 'Practice';
      const diffClass = getDiffPillClass(item.difficulty);
      const showTag = item.tag && item.tag.toLowerCase() !== diffLabel.toLowerCase();
      const tagHtml = showTag ? `<span class="pill ${getTagPillClass(item.tag)}">${escapeHtml(item.tag)}</span>` : '';
      const outHtml = item.output ? `<div class="imp-out">Output: ${escapeHtml(item.output)}</div>` : '';
      const hiCode = typeof highlightCode === 'function' ? highlightCode(item.code, lang) : escapeHtml(item.code);
      const runHtml = canRun ? `<button type="button" class="sol-copy-btn" onclick="runPracticeInLab(${idx})">Run</button>` : '';
      return `<article class="imp-card ${isSolved ? 'solved' : ''} ${isRev ? 'revision' : ''}">
        <div class="imp-card-top">
          <div class="imp-badges">
            <span class="pill ${diffClass}">${escapeHtml(diffLabel)}</span>
            ${tagHtml}
          </div>
          <div class="imp-act-btns">
            <button type="button" class="star-btn ${isRev ? 'active' : ''}" onclick="togglePracticeRevision(${idx})" title="Flag for revision" aria-label="Toggle revision bookmark">${isRev ? '★' : '☆'}</button>
            <button class="btn ${isSolved ? 'success' : 'outline'} sm" type="button" onclick="togglePracticeSolved(${idx})">${isSolved ? 'Solved ✓' : 'Mark solved'}</button>
          </div>
        </div>
        <p class="imp-q">${escapeHtml(item.q)}</p>
        <details class="imp-sol"${practiceExpandAll ? ' open' : ''}>
          <summary>View solution</summary>
          <div class="imp-sol-body">
            <p class="imp-approach"><b>Approach:</b> ${escapeHtml(item.approach)}</p>
            <div class="imp-code-wrap">
              <div class="solution-head">
                <span>${escapeHtml(tr.codeFilename)}</span>
                <div style="display:flex;gap:5px">${runHtml}<button type="button" class="sol-copy-btn" onclick="copyPracticeCode(${idx})">Copy</button></div>
              </div>
              <pre>${hiCode}</pre>
              ${outHtml}
            </div>
          </div>
        </details>
      </article>`;
    }).join('');

    return `<section class="imp-group">
      <div class="imp-group-head">
        <div class="imp-group-title">
          <h3>${ti + 1}. ${escapeHtml(topic.title)}</h3>
          <span class="pill ${doneForTopic === allForTopic.length ? 'green' : 'neutral'}">${doneForTopic}/${allForTopic.length} solved</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn outline sm" type="button" onclick="openLesson(${ti}, '${tr.id}')">Read notes</button>
          <button class="btn light sm" type="button" onclick="startTopicQuiz(${ti}, '${tr.id}')">Topic quiz</button>
        </div>
      </div>
      <div class="imp-cards">${cardsHtml}</div>
    </section>`;
  }).join('');
}

// Init
applyTheme();
selectedCalDate = dateKey();
renderTrackSwitcher();
applyTrackLabels();
applyProfileUI();
initQuizSelect();
initPracticeFilters();
initReminderSelect();
const remDateEl = document.getElementById('remDate');
if (remDateEl) remDateEl.value = selectedCalDate;
renderTopics();
renderPractice();
renderCalendar();
updateNotifStatusUI();
renderTutorChrome();
renderQuickNotes(getTrack().defaultCheatKey);
renderQuizIdle();
if (typeof initLearnPathLab === 'function') initLearnPathLab();
updateUI();
clearChat();
checkReminders();
setInterval(checkReminders, 15000);
