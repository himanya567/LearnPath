// LearnPath modular features: syntax highlighting, DSA visualizers, live code lab, JSON backup, PWA

(function () {
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ---------- 1. Lightweight Zero-Dependency Syntax Highlighter ----------
  const KW_MAP = {
    python: /\b(def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|try|except|finally|with|yield|lambda|pass|break|continue|True|False|None|assert|raise|match|case|nonlocal|global|is|del|async|await)\b/,
    sql: /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|DROP|ALTER|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|ON|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|OFFSET|DISTINCT|AS|AND|OR|NOT|IS|NULL|IN|BETWEEN|LIKE|ESCAPE|EXISTS|UNION|ALL|INTERSECT|EXCEPT|WITH|RECURSIVE|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|TO|PRIMARY|KEY|FOREIGN|REFERENCES|CHECK|DEFAULT|UNIQUE|CASCADE|CONFLICT|DO|EXPLAIN|QUERY|PLAN|PRAGMA|INT|TEXT|COUNT|SUM|AVG|MIN|MAX|COALESCE|ROUND|UPPER|LOWER|TRIM|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|USING|SEARCH|COVERING)\b/i,
    java: /\b(public|private|protected|static|final|class|interface|record|sealed|permits|extends|implements|new|return|if|else|switch|case|default|for|while|do|break|continue|try|catch|finally|throw|throws|void|int|long|double|float|boolean|char|byte|short|var|import|package|super|this|null|true|false|abstract|instanceof|when|synchronized|volatile)\b/,
    cpp: /\b(int|long|double|float|char|bool|void|auto|const|constexpr|static|struct|class|public|private|protected|virtual|override|final|template|typename|namespace|using|return|if|else|for|while|do|break|continue|switch|case|default|new|delete|nullptr|true|false|noexcept|sizeof|decltype|std|include)\b/,
    c: /\b(int|long|short|char|float|double|void|unsigned|signed|const|static|inline|restrict|struct|union|enum|typedef|return|if|else|for|while|do|break|continue|switch|case|default|sizeof|NULL|EOF|include|define|ifdef|endif|ifndef)\b/,
    js: /\b(const|let|var|function|return|if|else|for|of|in|while|do|switch|case|default|break|continue|class|extends|super|new|this|try|catch|finally|throw|async|await|import|export|from|typeof|instanceof|true|false|null|undefined|yield|static|get|set)\b/,
    bash: /\b(git|echo|printf|cd|pwd|ls|mkdir|cp|mv|rm|cat|grep|sort|uniq|wc|head|tail|awk|find|tar|chmod|chown|sudo|curl|ss|ps|kill|for|in|do|done|if|then|else|fi|set|trap|exit|mktemp|command|ssh-keygen)\b/
  };

  const CMT_MAP = {
    python: /#[^\n]*/,
    sql: /--[^\n]*/,
    java: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
    cpp: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
    c: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
    js: /\/\/[^\n]*|\/\*[\s\S]*?\*\//,
    bash: /#[^\n]*/
  };

  window.highlightCode = function (code, lang) {
    const src = String(code || '');
    if (lang === 'html') {
      return esc(src).replace(/(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g, (m, open, tag, attrs, close) => {
        const hiAttrs = attrs.replace(/([a-zA-Z-:]+)(=)(&quot;.*?&quot;|&#39;.*?&#39;)/g,
          '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>');
        return `<span class="tok-tag">${open}${tag}</span>${hiAttrs}<span class="tok-tag">${close}</span>`;
      });
    }
    const kw = KW_MAP[lang] || KW_MAP.python;
    const cmt = CMT_MAP[lang] || CMT_MAP.python;
    const combined = new RegExp(
      `(${cmt.source})|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|(${kw.source})|(\\b\\d+(?:\\.\\d+)?\\b)`,
      lang === 'sql' ? 'gi' : 'g'
    );
    let out = '';
    let last = 0;
    let match;
    while ((match = combined.exec(src)) !== null) {
      if (match.index > last) out += esc(src.slice(last, match.index));
      const full = match[0];
      if (match[1] !== undefined) out += `<span class="tok-cmt">${esc(full)}</span>`;
      else if (match[2] !== undefined) out += `<span class="tok-str">${esc(full)}</span>`;
      else if (match[3] !== undefined) out += `<span class="tok-kw">${esc(full)}</span>`;
      else out += `<span class="tok-num">${esc(full)}</span>`;
      last = match.index + full.length;
    }
    if (last < src.length) out += esc(src.slice(last));
    return out;
  };

  // ---------- 2. Interactive Code Runner (JS Live, HTML Live, Pyodide Optional) ----------
  let labLang = 'js';
  let pyodideInstance = null;

  const DEFAULT_CODE = {
    js: '// Runs natively right in your browser!\nconst nums = [1, 2, 3, 4, 5, 6];\nconst evens = nums.filter(n => n % 2 === 0).map(n => n * n);\nconsole.log("Even squares:", evens);\nconsole.log("Sum:", evens.reduce((a, b) => a + b, 0));',
    html: '<div style="padding:18px;font-family:system-ui,sans-serif;border:1.5px solid #cbd5e1;border-radius:14px;background:#f8fafc;max-width:340px">\n  <span style="display:inline-block;padding:3px 10px;border-radius:99px;background:#ccfbf1;color:#0f766e;font-size:12px;font-weight:700">Live Preview</span>\n  <h3 style="margin:8px 0 4px;color:#0f172a">Hello LearnPath!</h3>\n  <p style="margin:0;color:#475569;font-size:14px">Edit HTML/CSS on the left and press Run.</p>\n</div>',
    python: '# Runs in-browser via Pyodide WebAssembly (loads on demand)\ndef fib(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\n\nprint("Fibonacci:", fib(8))'
  };

  window.setLabLang = function (lang, customCode) {
    labLang = ['js', 'html', 'python'].includes(lang) ? lang : 'js';
    document.querySelectorAll('.lab-lang-btn').forEach(b =>
      b.classList.toggle('active', b.dataset.lang === labLang)
    );
    const editor = document.getElementById('labEditor');
    const outPre = document.getElementById('labOutput');
    const frame = document.getElementById('labFrame');
    const runBtn = document.getElementById('labRunBtn');
    const note = document.getElementById('labLangNote');
    if (!editor) return;

    editor.value = customCode !== undefined ? customCode : DEFAULT_CODE[labLang];
    if (outPre) outPre.classList.toggle('hide', labLang === 'html');
    if (frame) frame.classList.toggle('hide', labLang !== 'html');
    if (runBtn) runBtn.textContent = labLang === 'python' ? (pyodideInstance ? 'Run Python' : 'Load & Run Python') : labLang === 'html' ? 'Render Preview' : 'Run JS';
    if (note) {
      note.textContent = labLang === 'js'
        ? 'Executes JavaScript directly in your browser (zero setup).'
        : labLang === 'html'
          ? 'Renders HTML & CSS inside a sandboxed preview frame.'
          : 'Optional WebAssembly Python runtime (Pyodide via CDN; needs internet on first load).';
    }
    if (outPre) outPre.textContent = 'Output will appear here when you click Run.';
  };

  window.loadIntoLab = function (code, lang) {
    const mapped = lang === 'html' ? 'html' : (lang === 'python' ? 'python' : 'js');
    if (typeof showPage === 'function') showPage('lab');
    setLabLang(mapped, code);
    if (mapped !== 'python') runLabCode();
    else if (typeof showToast === 'function') showToast('Loaded into Python Lab — click Load & Run Python');
  };

  window.runLabCode = async function () {
    const editor = document.getElementById('labEditor');
    const outPre = document.getElementById('labOutput');
    const frame = document.getElementById('labFrame');
    if (!editor) return;
    const code = editor.value;

    if (labLang === 'html') {
      if (frame) frame.srcdoc = code;
      return;
    }

    if (labLang === 'js') {
      const logs = [];
      const mockConsole = {
        log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ')),
        warn: (...a) => logs.push('[warn] ' + a.join(' ')),
        error: (...a) => logs.push('[error] ' + a.join(' '))
      };
      try {
        const fn = new Function('console', `"use strict";\n${code}`);
        const res = fn(mockConsole);
        if (res && typeof res.then === 'function') await res;
        outPre.textContent = logs.length ? logs.join('\n') : '(Ran cleanly with no console output)';
      } catch (err) {
        outPre.textContent = `Error: ${err.message}`;
      }
      return;
    }

    if (labLang === 'python') {
      if (!pyodideInstance) {
        outPre.textContent = 'Loading Pyodide WebAssembly Python runtime...';
        try {
          await new Promise((resolve, reject) => {
            if (window.loadPyodide) return resolve();
            const sc = document.createElement('script');
            sc.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
            sc.onload = resolve;
            sc.onerror = () => reject(new Error('Could not reach CDN (offline or sandboxed network). Copy snippet to run locally with python3.'));
            document.head.appendChild(sc);
          });
          pyodideInstance = await window.loadPyodide();
          const runBtn = document.getElementById('labRunBtn');
          if (runBtn) runBtn.textContent = 'Run Python';
        } catch (err) {
          outPre.textContent = `Pyodide unavailable: ${err.message}`;
          return;
        }
      }
      try {
        let output = '';
        pyodideInstance.setStdout({ batched: s => { output += s + '\n'; } });
        pyodideInstance.setStderr({ batched: s => { output += '[stderr] ' + s + '\n'; } });
        await pyodideInstance.runPythonAsync(code);
        outPre.textContent = output.trim() || '(Ran cleanly with no stdout)';
      } catch (err) {
        outPre.textContent = `Python Error: ${err.message}`;
      }
    }
  };

  // ---------- 3. Interactive DSA Visualizers ----------
  // 3a. Binary Search
  const BS_ARR = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  let bsLo = 0, bsHi = BS_ARR.length - 1, bsMid = -1, bsFound = -1, bsDone = false, bsSteps = 0;

  function renderBs() {
    const el = document.getElementById('bsCells');
    if (!el) return;
    el.innerHTML = BS_ARR.map((v, i) => {
      const cls = ['viz-cell'];
      if (i < bsLo || i > bsHi) cls.push('dim');
      if (i === bsMid) cls.push('mid');
      if (i === bsFound) cls.push('found');
      const tags = [];
      if (i === bsLo && !bsDone) tags.push('L');
      if (i === bsMid) tags.push('M');
      if (i === bsHi && !bsDone) tags.push('H');
      return `<div class="${cls.join(' ')}"><span class="viz-val">${v}</span><small>${tags.join('/') || i}</small></div>`;
    }).join('');
  }

  window.bsReset = function () {
    bsLo = 0; bsHi = BS_ARR.length - 1; bsMid = -1; bsFound = -1; bsDone = false; bsSteps = 0;
    const msg = document.getElementById('bsStatus');
    if (msg) msg.textContent = `Search space: [${bsLo}..${bsHi}]. Click Step to check middle index.`;
    renderBs();
  };

  window.bsStep = function () {
    if (bsDone) return;
    const target = Number(document.getElementById('bsTarget').value);
    const msg = document.getElementById('bsStatus');
    if (bsLo > bsHi) {
      bsDone = true; bsMid = -1;
      msg.textContent = `Target ${target} not found after ${bsSteps} checks.`;
      renderBs(); return;
    }
    bsSteps++;
    bsMid = Math.floor((bsLo + bsHi) / 2);
    if (BS_ARR[bsMid] === target) {
      bsFound = bsMid; bsDone = true;
      msg.textContent = `Found ${target} at index ${bsMid} in ${bsSteps} step(s)! (O(log n))`;
    } else if (BS_ARR[bsMid] < target) {
      msg.textContent = `Step ${bsSteps}: arr[${bsMid}] = ${BS_ARR[bsMid]} < ${target} → move L to ${bsMid + 1}`;
      bsLo = bsMid + 1;
    } else {
      msg.textContent = `Step ${bsSteps}: arr[${bsMid}] = ${BS_ARR[bsMid]} > ${target} → move H to ${bsMid - 1}`;
      bsHi = bsMid - 1;
    }
    renderBs();
  };

  // 3b. Sorting Visualizer
  let sortArr = [], sortFrames = [], sortIdx = 0, sortTimer = null;

  function genBubble(a) {
    const arr = a.slice(), frames = [];
    let comps = 0, swaps = 0;
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comps++;
        frames.push({ arr: arr.slice(), hi: [j, j + 1], doneFrom: arr.length - i, msg: `Compare ${arr[j]} and ${arr[j + 1]} (comps: ${comps}, swaps: ${swaps})` });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          frames.push({ arr: arr.slice(), hi: [j, j + 1], swap: true, doneFrom: arr.length - i, msg: `Swap! → comps: ${comps}, swaps: ${swaps}` });
        }
      }
    }
    frames.push({ arr: arr.slice(), hi: [], doneFrom: 0, msg: `Sorted! (${comps} comparisons, ${swaps} swaps)` });
    return frames;
  }

  function genInsertion(a) {
    const arr = a.slice(), frames = [];
    let comps = 0, swaps = 0;
    for (let i = 1; i < arr.length; i++) {
      let j = i;
      while (j > 0 && (comps++, arr[j - 1] > arr[j])) {
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        swaps++;
        frames.push({ arr: arr.slice(), hi: [j - 1, j], swap: true, doneFrom: arr.length, msg: `Shift left (comps: ${comps}, swaps: ${swaps})` });
        j--;
      }
    }
    frames.push({ arr: arr.slice(), hi: [], doneFrom: 0, msg: `Sorted! (${comps} comparisons, ${swaps} swaps)` });
    return frames;
  }

  function renderSortFrame(frame) {
    const el = document.getElementById('sortBars');
    const msg = document.getElementById('sortStatus');
    if (!el) return;
    const max = Math.max(...frame.arr, 1);
    el.innerHTML = frame.arr.map((v, i) => {
      const cls = ['viz-bar'];
      if (i >= frame.doneFrom) cls.push('sorted');
      if (frame.hi && frame.hi.includes(i)) cls.push(frame.swap ? 'swap' : 'active');
      return `<div class="${cls.join(' ')}" style="height:${Math.round((v / max) * 100)}%"><span>${v}</span></div>`;
    }).join('');
    if (msg) msg.textContent = frame.msg;
  }

  window.sortReset = function () {
    clearInterval(sortTimer); sortTimer = null;
    sortArr = Array.from({ length: 9 }, () => Math.floor(Math.random() * 82) + 12);
    const algo = (document.getElementById('sortAlgo') || {}).value || 'bubble';
    sortFrames = algo === 'insertion' ? genInsertion(sortArr) : genBubble(sortArr);
    sortIdx = 0;
    renderSortFrame({ arr: sortArr, hi: [], doneFrom: sortArr.length, msg: `Ready (${algo} sort). Click Step or Play.` });
  };

  window.sortStep = function () {
    if (!sortFrames.length) sortReset();
    if (sortIdx >= sortFrames.length) return;
    renderSortFrame(sortFrames[sortIdx++]);
  };

  window.sortPlay = function () {
    if (sortTimer) { clearInterval(sortTimer); sortTimer = null; return; }
    if (sortIdx >= sortFrames.length) sortReset();
    sortTimer = setInterval(() => {
      if (sortIdx >= sortFrames.length) { clearInterval(sortTimer); sortTimer = null; return; }
      renderSortFrame(sortFrames[sortIdx++]);
    }, 240);
  };

  // 3c. BFS / DFS Grid Traversal
  const GR = 5, GC = 9;
  const START = [2, 1], GOAL = [2, 7];
  let walls = new Set(['1,4', '2,4', '3,4']);
  let gridVisited = new Set(), gridPath = new Set(), gridTimer = null;

  function renderGrid() {
    const el = document.getElementById('graphGrid');
    if (!el) return;
    let html = '';
    for (let r = 0; r < GR; r++) {
      for (let c = 0; c < GC; c++) {
        const k = `${r},${c}`;
        const isS = r === START[0] && c === START[1];
        const isG = r === GOAL[0] && c === GOAL[1];
        const cls = ['gcell'];
        if (isS) cls.push('start');
        else if (isG) cls.push('goal');
        else if (walls.has(k)) cls.push('wall');
        else if (gridPath.has(k)) cls.push('path');
        else if (gridVisited.has(k)) cls.push('vis');
        html += `<button type="button" class="${cls.join(' ')}" onclick="toggleGridWall(${r},${c})" aria-label="Cell ${r},${c}">${isS ? 'S' : isG ? 'G' : ''}</button>`;
      }
    }
    el.innerHTML = html;
  }

  window.toggleGridWall = function (r, c) {
    if ((r === START[0] && c === START[1]) || (r === GOAL[0] && c === GOAL[1])) return;
    const k = `${r},${c}`;
    if (walls.has(k)) walls.delete(k); else walls.add(k);
    gridVisited.clear(); gridPath.clear();
    renderGrid();
  };

  window.gridClear = function () {
    clearInterval(gridTimer); gridTimer = null;
    gridVisited.clear(); gridPath.clear();
    const st = document.getElementById('gridStatus');
    if (st) st.textContent = 'Click any cell to toggle walls, then run BFS or DFS.';
    renderGrid();
  };

  window.runGrid = function (mode) {
    clearInterval(gridTimer); gridTimer = null;
    gridVisited.clear(); gridPath.clear();
    const startK = START.join(','), goalK = GOAL.join(',');
    const frontier = [START];
    const seen = new Set([startK]);
    const parent = {};
    const order = [];
    const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let found = false;

    while (frontier.length) {
      const [r, c] = mode === 'bfs' ? frontier.shift() : frontier.pop();
      const k = `${r},${c}`;
      order.push(k);
      if (k === goalK) { found = true; break; }
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc, nk = `${nr},${nc}`;
        if (nr < 0 || nr >= GR || nc < 0 || nc >= GC || walls.has(nk) || seen.has(nk)) continue;
        seen.add(nk); parent[nk] = k; frontier.push([nr, nc]);
      }
    }

    let i = 0;
    const st = document.getElementById('gridStatus');
    gridTimer = setInterval(() => {
      if (i < order.length) {
        gridVisited.add(order[i++]);
        renderGrid();
      } else {
        clearInterval(gridTimer); gridTimer = null;
        if (found) {
          let cur = goalK, len = 0;
          while (cur && cur !== startK) { gridPath.add(cur); cur = parent[cur]; len++; }
          if (st) st.textContent = `${mode.toUpperCase()} visited ${order.length} cells · Path length: ${len} ${mode === 'bfs' ? '(guaranteed shortest!)' : '(may not be shortest)'}`;
        } else if (st) {
          st.textContent = `${mode.toUpperCase()}: No path to G (blocked by walls).`;
        }
        renderGrid();
      }
    }, 45);
  };

  // ---------- 4. JSON Export / Import Backup ----------
  window.exportBackup = function () {
    try {
      const data = JSON.stringify(state, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learnpath-backup-${dateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Backup JSON exported!');
    } catch (e) {
      showToast('Could not export backup');
    }
  };

  window.importBackup = function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object' || !parsed.tracks) {
          showToast('Invalid LearnPath backup file');
          return;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        state = loadState();
        applyTheme();
        applyProfileUI();
        renderTrackSwitcher();
        applyTrackLabels();
        initQuizSelect();
        initPracticeFilters();
        renderTopics();
        renderPractice();
        renderCalendar();
        updateUI();
        showToast('Backup restored successfully!');
      } catch (e) {
        showToast('Failed to parse backup JSON');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  // ---------- 5. Init Lab + Register PWA ----------
  window.initLearnPathLab = function () {
    bsReset();
    sortReset();
    renderGrid();
    setLabLang('js');
  };

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
