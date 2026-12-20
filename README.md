# LearnPath

**LearnPath** is an interactive, responsive Python learning workspace built with pure HTML, CSS, and JavaScript. It helps beginners study core Python concepts with structured notes, practice quizzes, spaced-repetition review, streaks, and study reminders — with all progress saved locally in the browser.

## Features

- **Dashboard & Personalization**
  - Time-of-day personalized greeting, avatar initials, role/focus label, and daily topic goal (`1–5` topics/day)
  - Live stats: topics completed, quiz accuracy, current/longest streak, XP, and missed-question review queue
  - Level-by-level progress bars (*Beginner*, *Core Python*, *Beyond basics*)
  - Dynamic **Suggested next steps** cards pointing to your next topic, review queue, and upcoming reminder
- **Python Learning Path (21 Topics)**
  - Search bar plus level (*Beginner / Core / Advanced*) and completion status filters
  - Built-in **Read notes** modal with summary, bulleted key study notes, syntax example with **Copy code**, expected output, pro tip, and **Prev / Next** topic navigation
  - Best quiz score badges and optional **Docs**, **YouTube**, and one-click **Copy YT / Copy search** helpers
- **Practice Quiz Engine (42 Questions)**
  - Modes: *Quick 5*, *Challenge 10*, *Full mixed (42)*, *By topic*, and **Review missed** (spaced-repetition queue)
  - Shuffle toggle, instant color-coded feedback with explanations, and keyboard shortcuts (`1–4` / `A–D` to answer, `Enter` for next)
- **Study Reminder Calendar & Notifications**
  - Click any past, today, or future date to track studied days or schedule reminders with time, topic/goal, and optional note
  - **In-app alert banner + toast**, optional **browser notifications**, and a **daily reminder** toggle/time picker
  - One-click **`.ics` calendar export** (with a 10-minute alert) for Google Calendar, Apple Calendar, or phone reminders
  - Current/longest/total-days streak tracking and 8 auto-unlocking milestone badges
- **Python Study Tutor & Quick Notes**
  - Offline rule-based tutor covering all 21 topics with word-boundary keyword matching, starter prompt chips, and personalized `"What next?"` guidance
  - Built-in 5-tab quick-reference cheat sheet (*Basics*, *Collections*, *Flow & loops*, *Functions*, *OOP & files*)
  - Optional external resource links with one-click **Copy** buttons
- **Light / Dark Theme & Local Privacy**
  - Accessible Light and Dark color palettes
  - Zero build step, zero external runtime dependencies, and all data stored locally in `localStorage` (no passwords stored)

## Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/himanya567/LearnPath.git
   cd LearnPath
   ```
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

## Tech Stack

- **HTML5** (semantic markup, accessible labels, inline SVG favicon & icons)
- **CSS3** (custom properties, CSS Grid/Flexbox, responsive layout, Light/Dark themes)
- **Vanilla JavaScript** (`localStorage` persistence, Notification API, `.ics` Blob export, keyboard navigation)

## Notes

- Progress, streaks, reminders, XP, and profile settings are stored locally in the browser (`localStorage`). Clearing browser site data resets them.
- The built-in Python tutor uses offline rule-based keyword matching rather than an external LLM API.
- Browser/in-app reminder alerts trigger while LearnPath is open; use the **`.ics`** export button on any reminder to receive alerts on your phone or desktop calendar when the tab is closed.

## Roadmap Ideas

- JSON progress export / import backup
- Additional quiz questions (e.g., code output prediction)
- In-browser Python execution (Pyodide)
- Optional live LLM tutor backend and cloud-synced accounts
