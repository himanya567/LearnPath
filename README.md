# LearnPath

**LearnPath** is an interactive, responsive **9-track coding & computer science workspace** built with pure HTML, CSS, and JavaScript — zero build step, offline-ready (PWA), and all progress saved locally with JSON backup export/import.

## Project Structure

```text
LearnPath/
├── index.html                    # Semantic layout, Lab/Visualizers page, modals, and PWA hooks
├── styles.css                    # Design tokens, Light/Dark themes, heatmaps, highlighting, print CSS
├── features.js                   # Syntax highlighter, JS/HTML/Pyodide runner, visualizers, JSON backup
├── app.js                        # 9-track state, quiz engine, bookmarks, notes, reminders, tutor
├── manifest.json                 # Web App Manifest (installable PWA)
├── sw.js                         # Service worker for offline static caching
├── .github/workflows/verify.yml  # Automated JS syntax, track count & snippet verification CI
├── data/
│   ├── python.js                 # Python (21 topics · 84 quiz Qs · 84 Easy–Expert imp Qs)
│   ├── dsa.js                    # DSA (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── sql.js                    # SQL (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── java.js                   # Java (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── cpp.js                    # C++ (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── web.js                    # HTML & CSS (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── javascript.js             # JavaScript (15 topics · 60 quiz Qs · 60 Easy–Expert imp Qs)
│   ├── c.js                      # C (12 topics · 48 quiz Qs · 48 Easy–Expert imp Qs)
│   └── gitlinux.js               # Git & Linux (12 topics · 48 quiz Qs · 48 Easy–Expert imp Qs)
├── assets/                       # Editorial vector-style illustrations (hero-books.jpg, help-spot.jpg)
├── downloads/                    # Printable Easy–Expert PDF question banks for all 9 tracks (~3.5 MB total)
├── README.md
└── .gitignore
```

## Totals at a Glance

- **9 tracks** · **135 topics** · **540 quiz questions** · **540 Easy → Expert important practice questions** = **1,080 total questions**
- Code snippets verified directly against `python3`, `sqlite3`, `javac`/`java` (OpenJDK 21), `g++` (C++17), `gcc` (C11), and `node` (v22)

## Key Features

- **3-Column Editorial Dashboard & 9-Track Workspace**
  - Clean 3-column layout (white sidebar + soft gray center well + Dashboard-only right rail) with **cross-track instant search**, **Welcome Hero** with rotating daily quote, **3 featured gradient track cards** (`View All ›` expands all 9), and a **Lessons** table with status indicators
  - Right rail with local monogram profile, Monday-first mini interactive calendar, upcoming reminders, and daily goal tracker (automatically collapses on sub-pages for full-width coding/reading)
  - **Difficulty breakdown** (`Easy / Medium / Hard / Expert`), **Strongest vs. Focus next** topic insights, and clickable **12-week study heatmap**
- **Interactive Lab & DSA Visualizers**
  - **Live Code Runner:** Run **JavaScript** natively in-browser, preview **HTML & CSS** live in a sandboxed frame, or opt-in load **Python (Pyodide WASM)**
  - **Binary Search stepper**, **Sorting bars** (Bubble & Insertion sort), and **BFS vs. DFS grid traversal** (click cells to toggle walls!)
- **Important Practice Questions (540 Qs · Easy → Expert)**
  - 4 questions per topic (`Easy · Medium · Hard · Expert`) with syntax-highlighted solutions, **Approach**, and verified **Output**
  - **Mock test mode** (hides solutions for self-testing, including when printing!), **Needs revision ★** flagging, search, topic/difficulty/level/status filters
  - Downloadable **PDF question banks** (`downloads/`) + **Print / Save PDF** stylesheet
- **Rich Lesson Notes & Workflow**
  - **Topic bookmarks ★**, **personal per-topic notes**, **live HTML component preview**, one-click **Run in Lab**, and **syntax highlighting** across all languages
  - **Export / Import JSON backup** inside the Profile modal to preserve progress across browsers/devices
- **Practice Quiz Engine (540 Questions)**
  - Worked solutions after every answer, end-of-quiz review accordion, **Review missed** spaced-repetition queue, and keyboard shortcuts (`1–4`, `Enter`)
- **Calendar, Reminders & PWA**
  - Local streak tracking, browser & in-app notifications, `.ics` calendar export, **Light / Dark** themes, and installable offline PWA (`manifest.json` + `sw.js`)

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/himanya567/LearnPath.git
   cd LearnPath
   ```
2. Open `index.html` in any modern browser (or run `python3 -m http.server 4173` for PWA service-worker testing).

## Tech Stack

- **HTML5**, **CSS3** (custom properties, Grid/Flexbox, Light/Dark themes, print stylesheet), **Vanilla JavaScript**
- **PWA** (`manifest.json` + `sw.js`), **GitHub Actions CI** (`.github/workflows/verify.yml`), **Headless Chrome PDF generation**

## Notes

- Progress, XP, streaks, bookmarks, personal notes, reminders, and profile preferences are stored locally in `localStorage` (no backend required). Use **Profile → Export backup** anytime.
- The built-in study tutor uses offline rule-based keyword matching with zero external API keys needed.
- Python in the Lab uses optional Pyodide via CDN (requires internet on first load; JavaScript and HTML/CSS run 100% offline).
