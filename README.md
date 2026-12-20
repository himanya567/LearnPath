# LearnPath

**LearnPath** is an interactive, responsive **Python & DSA** learning workspace built with pure HTML, CSS, and JavaScript. It combines structured notes, Time/Space complexity breakdowns, practice quizzes, spaced-repetition review, streaks, and study reminders — with zero build step and all progress saved locally in the browser.

## Project Structure

```text
LearnPath/
├── index.html        # Semantic layout, modals, and navigation
├── styles.css        # Design tokens, responsive grids, Light/Dark themes, track & DSA pills
├── app.js            # Multi-track state, quiz engine, reminder calendar, notifications, tutor
├── data/
│   ├── python.js     # Python track (21 topics, 42 questions, quick notes, resources)
│   └── dsa.js        # DSA track (15 topics, 30 questions, complexity metadata, cheat sheet)
├── README.md
└── .gitignore
```

Adding a future track (such as **HTML** or **Java**) only requires adding a new file under `data/` and registering its ID in `TRACK_ORDER` inside `app.js`.

## Features

- **Multi-Track Switcher (`Python` | `DSA`)**
  - Dedicated progress bars, topic lists, quiz banks, missed-question review queues, quick notes, and tutors per track
  - Shared XP, daily streak, study calendar, and milestone badges across all tracks
  - Overview tiles on the Dashboard to jump between tracks and track pending reviews
- **Python Learning Path (21 Topics · 42 Quiz Questions)**
  - Search plus level (*Beginner / Core Python / Beyond basics*) and completion status filters
  - Built-in **Read notes** modal with summary, key bullet points, runnable syntax example (**Copy code**), output, pro tip, and **Prev / Next** navigation
  - Optional **Docs**, **YouTube**, and one-click **Copy YT / Copy search** helpers
- **DSA Learning Path (15 Topics · 30 Quiz Questions)**
  - Covers *Big-O & Complexity*, *Arrays*, *Strings*, *Recursion*, *Hashing*, *Two Pointers & Sliding Window*, *Binary Search*, *Sorting*, *Linked Lists*, *Stacks & Queues*, *Trees & BST*, *Heaps*, *Graphs (BFS & DFS)*, *Greedy*, and *Dynamic Programming*
  - Displays **Easy / Medium / Hard** difficulty pills and **Time / Space complexity** bars inside lessons
  - Includes runnable Python solutions, 5-tab complexity/pattern cheat sheet, and study links (*NeetCode*, *GeeksforGeeks*, *CP-Algorithms*, *VisuAlgo*, *LeetCode*)
- **Practice Quiz Engine (72 Questions Total)**
  - Modes: *Quick 5*, *Challenge 10*, *Full mixed*, *By topic*, and **Review missed** (spaced-repetition queue)
  - Shuffle toggle, instant color-coded explanations, best-score tracking, and keyboard shortcuts (`1–4` / `A–D` to answer, `Enter` for next)
- **Study Reminder Calendar & Notifications**
  - Click any date to log studied days or schedule reminders for either **Python** or **DSA** topics
  - **In-app alert banner + toast**, optional **browser notifications**, and a **daily reminder** toggle/time picker
  - One-click **`.ics` calendar export** (10-minute alert) for Google Calendar, Apple Calendar, or phone reminders
  - 8 auto-unlocking milestone badges including **Dual track**, **Python finisher**, and **DSA finisher**
- **Personalized Profile & Themes**
  - Local display name, optional email, role/focus, daily goal (`1–5` topics/day), time-of-day greeting, and avatar initials
  - Accessible Light and Dark color palettes persisted in `localStorage`

## Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/himanya567/LearnPath.git
   cd LearnPath
   ```
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) — no server or build step needed.

## Tech Stack

- **HTML5** (semantic markup, accessible labels, inline SVG icons & favicon)
- **CSS3** (custom properties, CSS Grid/Flexbox, responsive breakpoints, Light/Dark themes)
- **Vanilla JavaScript** (modular track data, `localStorage` persistence with legacy migration, Notification API, `.ics` Blob export)

## Notes

- Progress, streaks, reminders, XP, and profile settings are stored locally in the browser (`localStorage`). Existing single-track progress migrates automatically into the Python track.
- The built-in study tutor uses offline rule-based keyword matching rather than an external LLM API.
- Browser/in-app reminder alerts trigger while LearnPath is open; use **`.ics`** export on any reminder for phone/desktop alerts when the tab is closed.

## Roadmap

- HTML & Java learning tracks (`data/html.js`, `data/java.js`)
- JSON progress export / import backup
- Additional code-output quiz questions
- Optional in-browser Python runner (Pyodide)
