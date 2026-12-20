const TRACKS = window.LEARNPATH_TRACKS || {};
const TRACK_ORDER = ['python', 'dsa'].filter(id => TRACKS[id]);

const badges = [
  { id: 'first', icon: '★', title: 'First step', desc: 'Complete 1 topic', check: s => s.totalDoneAll >= 1 },
  { id: 'basics', icon: '◆', title: 'Basics done', desc: 'Finish Beginner in any track', check: s => s.anyBasicsDone },
  { id: 'multi', icon: '⇄', title: 'Dual track', desc: 'Finish 1 Python & 1 DSA topic', check: s => s.pythonDone >= 1 && s.dsaDone >= 1 },
  { id: 'streak3', icon: '▲', title: '3-day habit', desc: 'Reach a 3-day streak', check: s => s.longest >= 3 },
  { id: 'streak7', icon: '●', title: 'Week warrior', desc: 'Reach a 7-day streak', check: s => s.longest >= 7 },
  { id: 'quiz100', icon: '✓', title: 'Topic master', desc: 'Score 100% on a topic quiz', check: s => s.perfectTopics >= 1 },
  { id: 'pyall', icon: '♛', title: 'Python finisher', desc: 'Complete all 21 Python topics', check: s => s.pythonDone >= s.pythonTotal && s.pythonTotal > 0 },
  { id: 'dsaall', icon: '⬡', title: 'DSA finisher', desc: 'Complete all 15 DSA topics', check: s => s.dsaDone >= s.dsaTotal && s.dsaTotal > 0 }
];

// State persisted in localStorage
const STORAGE_KEY = 'learnpath_v2';

function emptyTrackProgress() {
  return { progress: {}, bestScores: {}, missed: [], attempts: 0, correctTotal: 0 };
}

function normalizeTrackProgress(raw) {
  if (!raw || typeof raw !== 'object') return emptyTrackProgress();
  return {
    progress: raw.progress && typeof raw.progress === 'object' ? raw.progress : {},
    bestScores: raw.bestScores && typeof raw.bestScores === 'object' ? raw.bestScores : {},
    missed: Array.isArray(raw.missed) ? raw.missed : [],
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

// Quiz runtime state
let activeQuestions = []; // array of indices into current track's questions
let qIndex = 0;
let answered = false;
let quizScore = 0;
let quizMode = 'quick5';
let quizCompleted = false;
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
  document.getElementById('trackSwitcher').innerHTML = TRACK_ORDER.map(id => {
    const t = TRACKS[id];
    const active = id === state.activeTrack;
    return `<button type="button" class="track-btn ${active ? 'active' : ''}" role="tab" aria-selected="${active}" onclick="switchTrack('${id}')">${escapeHtml(t.shortName)}</button>`;
  }).join('');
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
  }
  applyTrackLabels();
  renderTrackSwitcher();
  initQuizSelect();
  renderQuizIdle();
  renderTopics();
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

  const sel = document.getElementById('topicFilter');
  const prev = sel.value;
  sel.innerHTML = [
    '<option value="all">All levels</option>',
    `<option value="Basics">${escapeHtml(tr.levelLabels.Basics)}</option>`,
    `<option value="Core">${escapeHtml(tr.levelLabels.Core)}</option>`,
    `<option value="Advanced">${escapeHtml(tr.levelLabels.Advanced)}</option>`
  ].join('');
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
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
  if (!['dashboard', 'learn', 'quiz', 'streak', 'tutor'].includes(id)) id = 'dashboard';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('#mainNav button').forEach(b => b.classList.toggle('active', b.dataset.page === id));
  updatePageHeader(id);
  if (id === 'dashboard') updateUI();
  if (id === 'learn') renderTopics();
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
  const py = getTrackStats('python');
  const dsa = getTrackStats('dsa');
  const current = getCurrentStreak();
  const longest = Math.max(current, getLongestStreak());
  return {
    ...active,
    pythonDone: py.doneCount, pythonTotal: py.total,
    dsaDone: dsa.doneCount, dsaTotal: dsa.total,
    totalDoneAll: py.doneCount + dsa.doneCount,
    anyBasicsDone: (py.levels.Basics[1] > 0 && py.levels.Basics[0] === py.levels.Basics[1]) ||
                   (dsa.levels.Basics[1] > 0 && dsa.levels.Basics[0] === dsa.levels.Basics[1]),
    perfectTopics: py.perfectTopics + dsa.perfectTopics,
    current,
    longest,
    totalDays: new Set(state.days).size
  };
}

function updateUI() {
  const tr = getTrack();
  const ts = getTrackState();
  const s = getSummaryStats();
  const pct = tr.topics.length ? Math.round((s.doneCount / tr.topics.length) * 100) : 0;
  const todayDone = state.days.includes(dateKey());

  // Track overview tiles on Dashboard
  document.getElementById('tracksOverview').innerHTML = TRACK_ORDER.map(id => {
    const tObj = TRACKS[id];
    const st = getTrackStats(id);
    const p = st.total ? Math.round((st.doneCount / st.total) * 100) : 0;
    const isAct = id === state.activeTrack;
    const subParts = [`${st.doneCount}/${st.total} topics`, `${tObj.questions.length} Qs`];
    if (st.missed > 0) subParts.push(`${st.missed} to review`);
    return `<button type="button" class="track-tile ${isAct ? 'active' : ''}" onclick="switchTrack('${id}')">
      <div class="track-tile-top">
        <b>${escapeHtml(tObj.name)} track</b>
        <span class="pill ${isAct ? '' : 'neutral'}">${isAct ? `Active · ${p}%` : `${p}%`}</span>
      </div>
      <div class="track-tile-sub">${subParts.join(' · ')}</div>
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
    const docsUrl = tr.getDocsUrl(t);
    const ytQuery = tr.getYtQuery(t);
    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ytQuery)}`;
    return `<article class="topic ${done ? 'done' : ''}">
      <div class="topic-head">
        <h3>${i + 1}. ${escapeHtml(t.title)}</h3>
        ${done ? '<span class="pill green">Done ✓</span>' : `<span class="pill neutral">${escapeHtml(levelLabel)}</span>`}
      </div>
      <p>${escapeHtml(t.desc)}</p>
      <div class="topic-meta">${diffPill}${timePill}${scorePill}</div>
      <div class="topic-actions">
        <button class="btn sm" type="button" onclick="openLesson(${i}, '${tr.id}')">Read notes</button>
        <button class="btn light sm" type="button" onclick="startTopicQuiz(${i}, '${tr.id}')">Topic quiz</button>
        <a class="btn outline sm" target="_blank" rel="noopener noreferrer" href="${docsUrl}">${escapeHtml(tr.docsBtnLabel)}</a>
        <a class="btn outline sm" target="_blank" rel="noopener noreferrer" href="${ytUrl}">YouTube ↗</a>
        <button class="btn outline sm" type="button" onclick="copyText('${ytUrl}', 'Copied YouTube link — paste in a new tab!')" title="Copy YouTube search URL">Copy YT</button>
      </div>
    </article>`;
  }).join('');
}

// Interactive Lesson Modal
function openLesson(i, trackId = state.activeTrack) {
  if (trackId && TRACKS[trackId] && trackId !== state.activeTrack) {
    switchTrack(trackId, true);
  }
  const tr = getTrack(trackId);
  const t = tr.topics[i];
  if (!t) return;
  currentModalTrackId = tr.id;
  currentModalTopic = i;

  const ytQuery = tr.getYtQuery(t);
  document.getElementById('modalLevel').textContent = `${tr.name} · ${tr.levelLabels[t.level] || t.level} · Topic ${i + 1} of ${tr.topics.length}`;
  document.getElementById('modalTitle').textContent = t.title;
  document.getElementById('modalSummary').textContent = t.desc;

  // Show Time / Space / Difficulty bar when provided (DSA track)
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
  document.getElementById('modalCode').textContent = t.code;
  document.getElementById('modalOutput').textContent = t.output;
  document.getElementById('modalTip').innerHTML = `<b>Pro tip:</b> ${escapeHtml(t.tip)}`;

  const docsLink = document.getElementById('modalDocsLink');
  docsLink.textContent = tr.docsModalLabel;
  docsLink.href = tr.getDocsUrl(t);
  document.getElementById('modalYtLink').href = `https://www.youtube.com/results?search_query=${encodeURIComponent(ytQuery)}`;
  document.getElementById('modalYtQuery').textContent = ytQuery;
  document.getElementById('modalPrevBtn').disabled = i <= 0;
  document.getElementById('modalNextBtn').disabled = i >= tr.topics.length - 1;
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
  document.getElementById('questionText').textContent = `Choose a ${tr.name} quiz mode above and start practicing.`;
  document.getElementById('options').innerHTML = '';
  document.getElementById('feedbackBox').classList.add('hide');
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
      quizCompleted = false;
      document.getElementById('quizLabel').textContent = 'Review queue';
      document.getElementById('quizProgress').textContent = 'Empty';
      document.getElementById('questionText').textContent = `No missed ${tr.name} questions right now — nice work!`;
      document.getElementById('options').innerHTML = '';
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
  qIndex = 0;
  quizScore = 0;
  answered = false;
  quizCompleted = false;
  renderQuestion();
}

function renderQuestion() {
  const tr = getTrack();
  const fb = document.getElementById('feedbackBox');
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
  document.getElementById('quizScoreText').textContent = `Score: ${quizScore} / ${qIndex}`;
  fb.className = 'feedback-box hide';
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

  opts.forEach((btn, j) => {
    btn.disabled = true;
    if (j === q[3]) btn.classList.add('correct');
    else if (j === choiceIdx && choiceIdx !== q[3]) btn.classList.add('wrong');
  });

  ts.attempts++;
  if (choiceIdx === q[3]) {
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

  saveState();
  initQuizSelect();
  document.getElementById('quizScoreText').textContent = `Score: ${quizScore} / ${qIndex + 1}`;
  document.getElementById('quizProgressBar').style.width = `${((qIndex + 1) / activeQuestions.length) * 100}%`;

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = false;
  nextBtn.textContent = qIndex + 1 >= activeQuestions.length ? 'See results' : 'Next question →';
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
  document.getElementById('options').innerHTML = '';
  document.getElementById('studyQuizTopicBtn').classList.add('hide');

  const fb = document.getElementById('feedbackBox');
  fb.textContent = pct === 100
    ? 'Perfect score! Awesome mastery of these concepts.'
    : pct >= 50
      ? 'Solid progress! Missed questions were added to your Review queue.'
      : 'Good warm-up! Open the lesson card to review, then try again.';
  fb.className = pct >= 50 ? 'feedback-box ok' : 'feedback-box bad';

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
    reply = 'LearnPath saves your progress, streaks, XP, reminders, and missed quiz questions right in your browser. Switch between Python and DSA anytime using the track switcher in the sidebar.';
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

// Init
applyTheme();
selectedCalDate = dateKey();
renderTrackSwitcher();
applyTrackLabels();
applyProfileUI();
initQuizSelect();
initReminderSelect();
const remDateEl = document.getElementById('remDate');
if (remDateEl) remDateEl.value = selectedCalDate;
renderTopics();
renderCalendar();
updateNotifStatusUI();
renderTutorChrome();
renderQuickNotes(getTrack().defaultCheatKey);
renderQuizIdle();
updateUI();
clearChat();
checkReminders();
setInterval(checkReminders, 15000);
