window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'HTML document & semantics',
      desc: 'Build clean page structure with DOCTYPE, header, nav, main, article, footer.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Semantic HTML uses meaningful tags (`<header>`, `<main>`, `<nav>`, `<article>`) instead of endless generic `<div>` tags, boosting accessibility, SEO, and readability.',
      notes: [
        'Start every HTML5 file with `<!DOCTYPE html>` and `<html lang="en">`.',
        'Use exactly one `<h1>` per page and keep headings sequential (`h1` → `h2` → `h3`).',
        'Always include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.'
      ],
      code: '<article style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;font-family:sans-serif">\n  <h3 style="margin:0 0 4px">LearnPath Card</h3>\n  <p style="margin:0;color:#475569">Semantic HTML is accessible and clean.</p>\n</article>',
      output: 'Renders a styled semantic article card',
      tip: 'Use `<button>` for actions and `<a href>` for navigation — never clickable `<div>`s.',
      keys: ['html', 'semantic', 'doctype', 'header', 'main', 'article']
    },
    {
      title: 'Links, images & media',
      desc: 'Write accessible anchors, responsive images, alt text, and lazy loading.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Links connect documents; images and media enrich them. Always add descriptive `alt` text and explicit dimensions to prevent Cumulative Layout Shift (CLS).',
      notes: [
        'External links with `target="_blank"` should include `rel="noopener noreferrer"`.',
        'Use `loading="lazy"` on below-the-fold images for faster initial loads.',
        'Use `<figure>` + `<figcaption>` to pair images with captions.'
      ],
      code: '<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer" style="color:#4f46e5;font-weight:700;font-family:sans-serif">MDN Web Docs ↗</a>',
      output: 'Renders a safe external link',
      tip: 'Decorative icons get `alt=""` (empty) so screen readers skip them cleanly.',
      keys: ['link', 'anchor', 'img', 'alt', 'noopener', 'lazy']
    },
    {
      title: 'Forms & validation',
      desc: 'Build accessible inputs, labels, semantic types, and native HTML validation.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'HTML forms natively validate `required`, `type="email"`, `min`, `max`, and `pattern` before any JavaScript runs.',
      notes: [
        'Link every `<label for="id">` to its `<input id="id">` for click focus and screen readers.',
        'Choose proper `type` (`email`, `number`, `date`, `tel`) for mobile keyboards.',
        'Use `autocomplete` attributes to help password managers and users.'
      ],
      code: '<form style="display:flex;gap:8px;font-family:sans-serif" onsubmit="event.preventDefault();this.lastElementChild.textContent=\'Valid!\'">\n  <input type="email" required placeholder="you@example.com" style="padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px">\n  <button type="submit" style="padding:6px 12px;border:0;border-radius:6px;background:#4f46e5;color:#fff">Join</button>\n  <span style="align-self:center;color:#15803d;font-weight:700"></span>\n</form>',
      output: 'Interactive validated email form',
      tip: 'Always re-validate form data on the server — HTML validation is UX, not security.',
      keys: ['form', 'input', 'label', 'required', 'validation']
    },
    {
      title: 'Tables & lists',
      desc: 'Present structured data with ul/ol/dl and thead/tbody/th scope.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Use `<table>` strictly for tabular data (never page layout!). Adding `<thead>`, `<tbody>`, and `<th scope="col">` helps screen readers navigate rows and columns.',
      notes: [
        '`<ul>` = unordered bullets; `<ol>` = ordered steps; `<dl>` = term/definition pairs.',
        '`border-collapse: collapse;` removes double borders between cells.',
        'Wrap wide tables in `overflow-x: auto;` for mobile screens.'
      ],
      code: '<table style="width:100%;border-collapse:collapse;font-family:sans-serif">\n  <thead><tr style="background:#f1f5f9"><th style="padding:6px;text-align:left">Track</th><th style="padding:6px;text-align:left">Topics</th></tr></thead>\n  <tbody><tr><td style="padding:6px;border-top:1px solid #e2e8f0">HTML &amp; CSS</td><td style="padding:6px;border-top:1px solid #e2e8f0">15</td></tr></tbody>\n</table>',
      output: 'Clean collapsed data table',
      tip: 'Remember `scope="col"` on headers so assistive tools announce column names.',
      keys: ['table', 'thead', 'tbody', 'list', 'ul', 'ol']
    },
    {
      title: 'CSS selectors & specificity',
      desc: 'Target elements precisely and calculate specificity without !important.',
      level: 'Basics',
      difficulty: 'Medium',
      lesson: 'When rules conflict, CSS resolves by origin → importance → specificity (`inline > #id > .class > tag`) → source order.',
      notes: [
        'Specificity scores: `(inline, IDs, classes/attrs/pseudo-classes, elements)`.',
        'Avoid `!important`; prefer keeping selector depth flat with classes.',
        'Combinators: `A B` (descendant), `A > B` (direct child), `A + B` (adjacent sibling).'
      ],
      code: '<style>.demo-p{color:#475569;font-family:sans-serif}.demo-p.hi{color:#0f766e;font-weight:700}</style>\n<p class="demo-p">Base class (0,1,0)</p>\n<p class="demo-p hi">Higher specificity (0,2,0)</p>',
      output: 'Second line wins with higher class specificity',
      tip: 'Use `:where(...)` to wrap selectors with zero specificity when building reusable styles.',
      keys: ['selector', 'specificity', 'cascade', 'important', 'combinator']
    },
    {
      title: 'CSS Box Model',
      desc: 'Master content, padding, border, margin, and box-sizing: border-box.',
      level: 'Core',
      difficulty: 'Easy',
      lesson: 'Every HTML element is a rectangular box made of content, padding, border, and margin. Setting `box-sizing: border-box` keeps declared widths predictable.',
      notes: [
        'Always reset globally: `*, *::before, *::after { box-sizing: border-box; }`.',
        'Vertical margins between adjacent normal-flow blocks can collapse (`max(m1, m2)`).',
        'Flex and Grid items do NOT collapse margins.'
      ],
      code: '<div style="box-sizing:border-box;width:220px;padding:12px 16px;border:3px solid #6366f1;border-radius:10px;background:#eef2ff;font-family:sans-serif">\n  Total width stays <b>220px</b>!\n</div>',
      output: 'Border-box container exactly 220px wide',
      tip: 'Use `gap` inside Flex/Grid containers instead of stacking child margins.',
      keys: ['box model', 'box-sizing', 'padding', 'margin', 'border']
    },
    {
      title: 'Display & positioning',
      desc: 'Compare block, inline, relative, absolute, fixed, sticky, and z-index.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: '`display` controls how boxes flow; `position` offsets elements relative to flow, nearest positioned ancestor (`absolute`), or viewport (`fixed`).',
      notes: [
        '`position: absolute` anchors to the nearest ancestor with `position` ≠ `static`.',
        '`position: sticky` toggles between relative and fixed when scrolling past `top`.',
        '`z-index` only applies on positioned, flex, or grid items within the same stacking context.'
      ],
      code: '<div style="position:relative;padding:18px;border:1px solid #cbd5e1;border-radius:10px;font-family:sans-serif">\n  Card body\n  <span style="position:absolute;top:8px;right:8px;padding:2px 8px;border-radius:99px;background:#0f766e;color:#fff;font-size:11px">NEW</span>\n</div>',
      output: 'Badge pinned top-right inside relative card',
      tip: 'Never put `overflow: hidden` on an ancestor of a `position: sticky` sidebar — it breaks sticking!',
      keys: ['position', 'absolute', 'relative', 'sticky', 'fixed', 'z-index']
    },
    {
      title: 'Flexbox layout',
      desc: 'Align 1D rows and columns effortlessly with justify, align, gap, and flex.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Flexbox excels at one-dimensional layouts (navbars, button bars, centered cards). Control main axis with `justify-content` and cross axis with `align-items`.',
      notes: [
        '`flex: 1` expands an item to share leftover space along the main axis.',
        'Add `min-width: 0` on flex children holding long text so ellipsis/wrapping works.',
        '`flex-wrap: wrap` lets rows flow cleanly on narrow phones.'
      ],
      code: '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-family:sans-serif">\n  <b>LearnPath</b>\n  <div style="display:flex;gap:6px"><span style="padding:4px 10px;background:#4f46e5;color:#fff;border-radius:6px;font-size:12px">Start</span></div>\n</div>',
      output: 'Navbar aligned cleanly via Flexbox',
      tip: 'Quick centering cheat code: `display: grid; place-items: center;` or Flex center/center.',
      keys: ['flexbox', 'justify-content', 'align-items', 'flex', 'gap']
    },
    {
      title: 'CSS Grid layout',
      desc: 'Design responsive 2D layouts with fr units, repeat, minmax, and auto-fit.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'CSS Grid shines for two-dimensional dashboards and galleries where both rows and columns align together.',
      notes: [
        '`grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))` adapts with zero media queries!',
        '`fr` divides leftover free space proportionally.',
        'Use `minmax(0, 1fr)` instead of bare `1fr` so wide code blocks cannot blow out columns.'
      ],
      code: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:8px;font-family:sans-serif;text-align:center">\n  <div style="padding:10px;background:#e0f2fe;border-radius:8px">1</div>\n  <div style="padding:10px;background:#dcfce7;border-radius:8px">2</div>\n  <div style="padding:10px;background:#fef3c7;border-radius:8px">3</div>\n</div>',
      output: '3 equal responsive Grid cards',
      tip: 'Pair Flexbox for small inline bars with CSS Grid for outer page structure.',
      keys: ['grid', 'fr', 'minmax', 'auto-fit', 'grid-template-columns']
    },
    {
      title: 'Responsive design & media queries',
      desc: 'Adapt UI smoothly using rem, %, clamp(), and mobile-first breakpoints.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Mobile-first design starts with compact stacked rules and layers `@media (min-width: ...)` enhancements as screen width grows.',
      notes: [
        'Use `rem` for typography/spacing so user zoom preferences work.',
        '`clamp(1.25rem, 4vw, 2.5rem)` creates fluid headings with no jumps.',
        'Container queries (`@container`) style components by parent size instead of viewport.'
      ],
      code: '<h2 style="font-family:sans-serif;font-size:clamp(18px,3vw,28px);margin:4px 0;color:#0f172a">Fluid Heading with clamp()</h2>',
      output: 'Heading scales smoothly with viewport width',
      tip: 'Always test layouts at 360px (phone), 768px (tablet), and 1280px (desktop).',
      keys: ['responsive', 'media query', 'clamp', 'rem', 'mobile-first']
    },
    {
      title: 'CSS variables & theming',
      desc: 'Organize design tokens with custom properties for light/dark themes.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'CSS custom properties (`--accent`) cascade through the DOM and update dynamically at runtime via JS or `data-theme="dark"` attributes.',
      notes: [
        'Declare defaults on `:root` and overrides on `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)`.',
        'Provide fallback values when reading: `var(--btn, #4f46e5)`.',
        'Use semantic token names (`--surface`, `--ink`, `--muted`) instead of `--blue`.'
      ],
      code: '<div style="--brand:#0f766e;--soft:#ccfbf1;padding:10px 14px;border-radius:10px;background:var(--soft);color:var(--brand);font-weight:700;font-family:sans-serif">Scoped CSS Variable Token</div>',
      output: 'Themed component powered by CSS custom properties',
      tip: 'Never rely on color alone for errors or states — add icons or text labels too.',
      keys: ['variable', 'custom property', 'root', 'dark mode', 'theme']
    },
    {
      title: 'Transitions & animations',
      desc: 'Animate smoothly using transform and opacity at 60fps.',
      level: 'Advanced',
      difficulty: 'Medium',
      lesson: 'Smooth CSS motion animates compositor-only properties (`transform` and `opacity`) and respects `prefers-reduced-motion`.',
      notes: [
        'Avoid animating `width`, `height`, `top`, or `left` (triggers expensive layout reflow).',
        'Use `transition: transform 0.2s ease;` for interactive hover states.',
        'Respect accessibility with `@media (prefers-reduced-motion: reduce)`.'
      ],
      code: '<style>@keyframes lpPulse{0%,100%{opacity:1}50%{opacity:.45}}.lp-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:#10b981;animation:lpPulse 1.6s infinite}</style>\n<div style="font-family:sans-serif"><span class="lp-dot"></span> Smooth GPU opacity pulse</div>',
      output: 'Pulsing green indicator dot',
      tip: 'Keep micro-interactions crisp: 150ms–250ms feels snappy; >400ms feels sluggish.',
      keys: ['transition', 'animation', 'keyframes', 'transform', 'opacity']
    },
    {
      title: 'Pseudo-classes & pseudo-elements',
      desc: 'Style states with :hover, :focus-visible, :has(), and ::before/::after.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Pseudo-classes target element state (`:focus-visible`, `:checked`); pseudo-elements style generated virtual boxes (`::before`, `::after`).',
      notes: [
        'Prefer `:focus-visible` over removing `outline: none` so keyboard users stay oriented.',
        '`:has()` acts as a parent selector (e.g. `.card:has(input:checked)`).',
        '`::before` and `::after` require `content: "";` to render.'
      ],
      code: '<style>.lp-tag::before{content:"● ";color:#10b981}</style>\n<span class="lp-tag" style="font-family:sans-serif;font-weight:700">Live Status</span>',
      output: 'Green bullet injected via ::before',
      tip: 'Never put essential readable text inside CSS `content:` — screen readers may ignore it.',
      keys: ['pseudo-class', 'pseudo-element', 'hover', 'focus-visible', 'has', 'before']
    },
    {
      title: 'Web accessibility (a11y)',
      desc: 'Apply WCAG contrast, ARIA attributes, keyboard focus, and landmarks.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Accessible websites work for keyboard, screen-reader, low-vision, and touch users. Semantic HTML gets you 80% of the way automatically.',
      notes: [
        'Minimum contrast ratio: **4.5:1** for body text, **3:1** for large text/UI borders.',
        'Use `aria-label` on icon-only buttons and `aria-live="polite"` for dynamic status messages.',
        'First rule of ARIA: don’t use ARIA if a native HTML element already works.'
      ],
      code: '<button type="button" aria-label="Close dialog" style="width:32px;height:32px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-size:18px;cursor:pointer">×</button>',
      output: 'Icon button with accessible aria-label',
      tip: 'Tab through your entire app without touching the mouse — every action should be reachable.',
      keys: ['accessibility', 'a11y', 'aria', 'wcag', 'contrast', 'keyboard']
    },
    {
      title: 'Modern CSS & performance',
      desc: 'Boost speed with @layer, aspect-ratio, font loading, and logical properties.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Modern CSS reduces hacks: `aspect-ratio` reserves media space, `@layer` tames cascade ordering, and logical properties (`margin-inline`) support RTL languages.',
      notes: [
        '`aspect-ratio: 16 / 9;` stops video/image jumping while loading.',
        '`content-visibility: auto;` skips rendering offscreen sections until scrolled close.',
        'Logical properties: `padding-inline`, `margin-block`, `inset-inline-start`.'
      ],
      code: '<div style="width:200px;aspect-ratio:16/9;background:linear-gradient(135deg,#0ea5e9,#0f766e);border-radius:10px;display:grid;place-items:center;color:#fff;font-family:sans-serif;font-weight:700">16 : 9</div>',
      output: 'Box locked to 16:9 aspect ratio',
      tip: 'Inline critical SVG icons and subset fonts to keep Largest Contentful Paint fast.',
      keys: ['layer', 'aspect-ratio', 'logical property', 'performance', 'lcp']
    }
  ];

  const questions = [
    [0, 'Which tag wraps the primary unique content of a document?', ['<div class="main">', '<main>', '<head>', '<meta>'], 1, 'Only one visible `<main>` landmark should exist per page.', '<main>...</main>'],
    [0, 'What tag should trigger an in-page JS action (not navigate)?', ['<a href="#">', '<button type="button">', '<span>', '<div>'], 1, 'Buttons provide keyboard activation (Enter/Space) and proper role.', '<button type="button">Save</button>'],
    [0, 'What declaration enables HTML5 standards mode?', ['<html5>', '<!DOCTYPE html>', '<meta html="5">', '<?html?>'], 1, 'Prevents browsers from entering legacy quirks mode.', '<!DOCTYPE html> at line 1'],
    [0, 'How many `<h1>` elements are recommended per page?', ['One primary h1', 'At least 5', 'Zero', 'One per paragraph'], 0, 'Keep headings sequential (`h1` -> `h2` -> `h3`).', 'Use CSS for font size, not heading level.'],
    [1, 'Which `rel` attributes protect `target="_blank"` links?', ['nofollow', 'noopener noreferrer', 'external safe', 'blank-safe'], 1, 'Prevents the opened page from touching `window.opener`.', '<a target="_blank" rel="noopener noreferrer">'],
    [1, 'What `alt` value should a purely decorative icon have?', ['alt="icon"', 'alt="" (empty string)', 'Omit alt completely', 'alt="image"'], 1, 'Empty alt tells screen readers to skip the decorative image.', 'Meaningful images need descriptive alt text.'],
    [1, 'Which attribute defers loading offscreen images?', ['defer', 'loading="lazy"', 'async', 'preload="none"'], 1, 'Native lazy loading saves bandwidth and speeds initial load.', '<img src="a.jpg" loading="lazy" width="400" height="300">'],
    [1, 'Why specify `width` and `height` on `<img>` tags?', ['Prevents layout shift (CLS)', 'Enables WebP', 'Required syntax', 'Adds borders'], 0, 'Browsers reserve exact aspect ratio before download finishes.', 'Combine with `max-width: 100%; height: auto;`'],
    [2, 'How do you bind a `<label>` to an `<input>`?', ['name matches', 'label `for` matches input `id`', 'class matches', 'placeholder matches'], 1, 'Clicking the label focuses the input and aids screen readers.', '<label for="em">Email</label><input id="em">'],
    [2, 'Is HTML client-side validation (`required`) sufficient for security?', ['Yes', 'No — always validate again on the backend', 'Only for emails', 'Only on HTTPS'], 1, 'Anyone can bypass HTML attributes via DevTools or curl.', 'HTML validation = UX; server validation = security.'],
    [2, 'Which `<button>` default inside a `<form>` surprises beginners?', ['Defaults to type="button"', 'Defaults to type="submit"', 'Defaults to reset', 'Does nothing'], 1, 'Set `type="button"` on non-submit buttons inside forms.', '<button type="button" onclick="...">Cancel</button>'],
    [2, 'Which input type opens a numeric/email-friendly mobile keyboard?', ['type="text"', 'type="email" / type="tel"', 'type="hidden"', 'type="box"'], 1, 'Semantic input types improve usability on phones.', '<input type="email" autocomplete="email">'],
    [3, 'Which HTML element should define column headers inside a table?', ['<td>', '<th scope="col">', '<header>', '<caption>'], 1, '`scope="col"` associates cells with their column header.', '<thead><tr><th scope="col">Name</th></tr></thead>'],
    [3, 'Which CSS removes doubled gaps between adjacent table borders?', ['border-gap: 0', 'border-collapse: collapse', 'table-merge: true', 'margin: 0'], 1, 'Collapses neighboring cell borders into crisp single lines.', 'table { border-collapse: collapse; }'],
    [3, 'Should `<table>` be used to build multi-column webpage layouts?', ['Yes', 'No — use Flexbox or CSS Grid', 'Only on mobile', 'Only for headers'], 1, 'Tables are strictly for tabular data.', 'Grid/Flex give accessible responsive layouts.'],
    [3, 'Which list element represents term-definition pairs?', ['<ul>', '<ol>', '<dl> with <dt> and <dd>', '<list>'], 2, 'Description lists suit glossaries and metadata pairs.', '<dl><dt>HTML</dt><dd>Markup</dd></dl>'],
    [4, 'Which selector has higher specificity: `#nav a` or `.nav .menu a.active`?', ['#nav a (1,0,1)', '.nav .menu a.active (0,3,1)', 'Equal', 'Depends on order'], 0, 'A single ID `(1,0,0)` beats any number of classes `(0,3,0)`.', 'Avoid IDs in CSS styling to keep specificity low.'],
    [4, 'What does `A > B` select?', ['All B inside A', 'Only direct children B of A', 'B immediately after A', 'All siblings'], 1, '`>` restricts matching to direct children.', '.card > h3'],
    [4, 'If two rules have identical specificity, which one wins?', ['The first one', 'The one appearing later in the cascade', 'Shortest selector', 'Alphabetical'], 1, 'Source order breaks ties when specificity matches.', 'Load theme overrides after base styles.'],
    [4, 'Which pseudo-class wraps selectors with ZERO specificity?', [':is()', ':where()', ':not()', ':has()'], 1, '`:where()` makes library defaults effortless to override.', ':where(h1, h2) { margin: 0; }'],
    [5, 'With `box-sizing: border-box`, what is total rendered width of `width: 200px; padding: 20px; border: 5px;`?', ['250px', '200px', '240px', '150px'], 1, 'Padding and border fit INSIDE the declared 200px width.', 'content-box would expand it to 250px.'],
    [5, 'Which CSS area sits OUTSIDE the border?', ['padding', 'margin', 'content', 'outline-offset only'], 1, 'Inside to out: content -> padding -> border -> margin.', 'Margin creates space between neighboring boxes.'],
    [5, 'When do vertical margins collapse into `max(m1, m2)`?', ['Inside Flexbox', 'Adjacent normal-flow block elements', 'Inside CSS Grid', 'Inline spans'], 1, 'Block flow margins collapse; Flex/Grid gaps do not.', 'Prefer `gap` in Flex/Grid layouts.'],
    [5, 'Can padding accept negative values?', ['Yes', 'No (only margin can be negative)', 'Only top padding', 'Only in Grid'], 1, 'Negative margin pulls boxes; negative padding is invalid.', 'padding: -10px; is ignored by browsers.'],
    [6, 'An element with `position: absolute` positions itself relative to:', ['Always the body', 'Nearest ancestor with position ≠ static (or viewport)', 'Its sibling', 'Always parent div'], 1, 'Add `position: relative` on the intended container parent.', '.card { position: relative; } .badge { position: absolute; }'],
    [6, 'What CSS property on an ancestor commonly breaks `position: sticky`?', ['background', 'overflow: hidden', 'border-radius', 'font-size'], 1, 'Use `overflow: clip` if clipping is required without breaking sticky.', 'Also sticky needs a threshold like `top: 0;`'],
    [6, 'Does `z-index` work on default `position: static` normal-flow blocks?', ['Yes', 'No — needs positioned, flex, or grid item', 'Only negative values', 'Only on images'], 1, 'Set `position: relative` (or flex/grid child) to use `z-index`.', 'New stacking contexts trap child z-index values!'],
    [6, 'Difference between `display: none` and `visibility: hidden`?', ['Identical', 'display:none removes from layout flow; visibility:hidden keeps space', 'visibility:hidden deletes DOM', 'display:none keeps space'], 1, 'Hidden space stays reserved with `visibility: hidden`.', 'Use display:none (or hidden attr) to collapse completely.'],
    [7, 'In a `flex-direction: row` container, which property aligns horizontally?', ['align-items', 'justify-content', 'vertical-align', 'place-self'], 1, '`justify-content` controls the main axis; `align-items` controls cross axis.', 'Swap mentally when `flex-direction: column`!'],
    [7, 'Why add `min-width: 0` to a flex child containing a long code line or title?', ['Centers text', 'Overrides default min-width:auto so child can shrink & scroll/truncate', 'Adds padding', 'Prevents wrapping'], 1, 'Otherwise long unbreakable text overflows the flex container.', 'Works the same in CSS Grid with `minmax(0, 1fr)`!'],
    [7, 'What property lets flex items flow onto a second line on small screens?', ['flex-flow: nowrap', 'flex-wrap: wrap', 'flex-break: auto', 'display: wrap'], 1, 'Without wrap, items shrink past readable widths or overflow.', 'gap works seamlessly across wrapped rows.'],
    [7, 'What does `flex: 1` mean?', ['1px wide', 'Grow/shrink to fill remaining space equally', 'Fixed 100%', 'Order 1'], 1, 'Shorthand for `flex: 1 1 0%`.', 'Two items with flex:1 share leftover width 50/50.'],
    [8, 'What does `repeat(auto-fit, minmax(220px, 1fr))` build?', ['Fixed 3 columns', 'Responsive grid wrapping automatically without media queries', 'Single vertical stack', 'Table layout'], 1, 'Adds as many ≥220px columns as fit and stretches leftover space.', 'Huge productivity boost for card galleries.'],
    [8, 'Why prefer `minmax(0, 1fr)` over `1fr` in Grid layouts?', ['Faster paint', 'Prevents wide `<pre>` or tables from forcing column overflow', 'Smaller gap', 'Dark mode fix'], 1, 'Bare `1fr` equals `minmax(auto, 1fr)`.', 'Always use `minmax(0, 1fr)` in dashboard tracks!'],
    [8, 'When should you pick Grid over Flexbox?', ['Single row of buttons', 'Two-dimensional alignment across both rows AND columns', 'Styling text color', 'Sticky header'], 1, 'Flex = 1D; Grid = 2D (combine both freely).', 'App shells and card matrices suit Grid perfectly.'],
    [8, 'Which shorthand centers an item both horizontally and vertically in Grid?', ['text-align: center', 'place-items: center', 'float: center', 'margin: center'], 1, 'Sets both `align-items` and `justify-items` to center.', 'display: grid; place-items: center;'],
    [9, 'What does `font-size: clamp(1rem, 2.5vw, 2rem)` do?', ['Locks at 2rem', 'Scales smoothly between 1rem min and 2rem max', 'Only works on Safari', 'Shrinks to 0'], 1, 'Fluid typography with built-in min/max guardrails.', 'clamp(min, preferred, max)'],
    [9, 'Why use `rem` instead of fixed `px` for font sizes?', ['Shorter to type', 'Respects user browser font-size accessibility settings', 'Renders sharper', 'Required by Grid'], 1, '`1rem` scales cleanly with root font size.', 'px is still fine for 1px hairline borders.'],
    [9, 'What does "mobile-first" CSS use?', ['max-width queries only', 'Base mobile styles + min-width progressive enhancements', 'Separate HTML files', 'JS device sniffing'], 1, 'Phones download minimal layout overrides first.', '@media (min-width: 768px) { ... }'],
    [9, 'What do Container Queries (`@container`) respond to?', ['Screen height only', 'The width/size of a parent container component', 'Browser version', 'Network speed'], 1, 'Lets reusable cards adapt inside sidebars OR wide columns.', 'container-type: inline-size;'],
    [10, 'How do you read a CSS custom property with a fallback value?', ['var(--bg || #fff)', 'var(--bg, #fff)', 'env(--bg, #fff)', 'get(--bg)'], 1, 'Second argument is used if variable is unset.', 'color: var(--ink, #111827);'],
    [10, 'Where should global theme tokens normally be declared?', ['body > div', ':root', '*', 'head'], 1, '`:root` matches `<html>`, cascading tokens everywhere.', 'Override under `html[data-theme="dark"]`'],
    [10, 'Can CSS variables be updated live via JavaScript?', ['No', 'Yes via `element.style.setProperty("--k", v)`', 'Only after reload', 'Only colors'], 1, 'Custom properties stay live in the DOM unlike Sass variables.', 'Sass `$var` vanishes at compile time.'],
    [10, 'Why prefer semantic names (`--surface`) over visual names (`--white`)?', ['Shorter', 'In dark mode `--white` becoming black is confusing', 'Faster CSS', 'Browser requirement'], 1, 'Semantic names describe role rather than raw hex.', '--bg, --surface, --ink, --accent'],
    [11, 'Which two CSS properties animate smoothly on the GPU without layout reflow?', ['width & height', 'transform & opacity', 'top & left', 'margin & padding'], 1, 'Compositor properties keep animations silky at 60fps.', 'Use translate/scale instead of top/left/width.'],
    [11, 'Which media query disables heavy animations for sensitive users?', ['prefers-contrast', 'prefers-reduced-motion: reduce', 'no-motion', 'display-mode: static'], 1, 'Essential for vestibular accessibility.', '@media (prefers-reduced-motion: reduce) { * { animation: none; } }'],
    [11, 'Difference between `transition` and `@keyframes` animation?', ['None', 'transition smoothly responds to state changes; keyframes run multi-step timelines', 'keyframes need JS', 'transition loops forever'], 1, 'Use transition for hover/focus; keyframes for pulses/spinners.', 'Hover lift = transition: transform .18s ease'],
    [11, 'What does `animation-fill-mode: forwards` do?', ['Reverses animation', 'Keeps the styles from the final keyframe after finishing', 'Starts paused', 'Runs twice'], 1, 'Prevents elements from snapping back to initial state.', 'Great for fade-in entrance keyframes.'],
    [12, 'Why prefer `:focus-visible` over `outline: none`?', ['Hides mouse ring while keeping visible ring for keyboard users', 'Faster click', 'Disables Tab', 'Dark mode only'], 0, 'Never leave keyboard navigation completely blind.', 'a:focus-visible { outline: 2px solid var(--accent); }'],
    [12, 'Which CSS rule is required for `::before` / `::after` to appear?', ['display: block', 'content: ""', 'position: absolute', 'z-index: 1'], 1, 'Without `content`, pseudo-elements are not generated.', '.badge::before { content: ""; ... }'],
    [12, 'What capability does `:has()` unlock?', ['Loops', 'Styling a parent based on its children (parent selector)', 'SQL queries', 'Animations'], 1, 'Supported across all modern browsers.', '.field:has(input:invalid) { border-color: red; }'],
    [12, 'Should critical labels live inside CSS `::before { content: ... }`?', ['Yes', 'No — keep essential text in HTML for screen readers/copy', 'Only headings', 'Only links'], 1, 'CSS is for presentation, HTML is for real content.', 'Use pseudo-elements for decorative accents only.'],
    [13, 'Minimum WCAG AA contrast ratio for normal body text?', ['2.0 : 1', '4.5 : 1', '10 : 1', '1.5 : 1'], 1, 'Large text (≥18pt or bold ≥14pt) requires 3:1.', 'Test both light and dark modes!'],
    [13, 'Which attribute announces live toast/status updates to screen readers?', ['role="style"', 'aria-live="polite"', 'tabindex="-1"', 'alt="toast"'], 1, 'Screen readers read updates automatically without stealing focus.', 'Use `assertive` only for urgent errors.'],
    [13, 'When should an icon-only `<button>` include `aria-label`?', ['Never', 'Always, so assistive tools know the button action', 'Only if red', 'Only on mobile'], 1, 'An × glyph alone gives no clear label without aria-label.', '<button aria-label="Close modal">×</button>'],
    [13, 'What does the first rule of ARIA state?', ['Always add role=', 'Use native HTML elements first before reaching for ARIA', 'Put aria on divs', 'Never use buttons'], 1, '`<button>` beats `<div role="button">`.', 'Native elements bring free keyboard behavior.'],
    [14, 'What does `aspect-ratio: 16 / 9;` do on a responsive video box?', ['Crops text', 'Locks height proportionally to width, preventing layout shift', 'Hides overflow', 'Adds border'], 1, 'Works cleanly on images, iframes, and thumbnails.', 'width: 100%; aspect-ratio: 16 / 9;'],
    [14, 'Why use logical properties like `margin-inline-start` instead of `margin-left`?', ['Shorter', 'Adapts automatically to RTL languages (Arabic/Hebrew)', 'Faster GPU', 'Required in HTML5'], 1, 'Logical properties map to writing direction.', 'padding-inline = left + right in LTR.'],
    [14, 'What problem do CSS `@layer` cascade layers solve?', ['Images', 'Predictable override ordering between resets, base, and utilities', 'Fonts', 'Shadows'], 1, 'Later layers beat earlier layers regardless of selector bloat.', '@layer reset, base, components, utilities;'],
    [14, 'Which property lets the browser skip rendering far-offscreen sections?', ['display: skip', 'content-visibility: auto', 'opacity: 0', 'will-change: none'], 1, 'Speeds initial render on long documentation/feed pages.', 'Pair with contain-intrinsic-size for scrollbars.']
  ];

  const quickNotes = {
    html: {
      label: 'HTML',
      topicIdx: 0,
      items: [
        ['Semantics', '<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>footer</code>.'],
        ['Controls', '<code>&lt;button&gt;</code> for actions; <code>&lt;a href&gt;</code> for navigation.'],
        ['Safe links', 'Add <code>rel="noopener noreferrer"</code> on <code>target="_blank"</code>.'],
        ['Forms', 'Pair every <code>&lt;label for&gt;</code> with its input <code>id</code>.']
      ]
    },
    layout: {
      label: 'Flex & Grid',
      topicIdx: 7,
      items: [
        ['Flexbox (1D)', '<code>justify-content</code> (main) · <code>align-items</code> (cross).'],
        ['Grid (2D)', '<code>repeat(auto-fit, minmax(220px, 1fr))</code>.'],
        ['Overflow fix', 'Use <code>min-width: 0</code> (Flex) and <code>minmax(0, 1fr)</code> (Grid).'],
        ['Centering', '<code>display: grid; place-items: center;</code>.']
      ]
    },
    box: {
      label: 'Cascade & Box',
      topicIdx: 5,
      items: [
        ['Reset', '<code>*, *::before, *::after { box-sizing: border-box; }</code>.'],
        ['Specificity', '<code>inline &gt; #id &gt; .class &gt; tag</code> (avoid <code>!important</code>).'],
        ['Position', '<code>absolute</code> anchors to nearest non-static ancestor.'],
        ['Sticky trap', 'Avoid <code>overflow: hidden</code> on sticky ancestors.']
      ]
    },
    a11y: {
      label: 'A11y & Perf',
      topicIdx: 13,
      items: [
        ['Contrast', 'Body text ≥ <strong>4.5:1</strong>; large UI ≥ <strong>3:1</strong>.'],
        ['Focus', 'Use <code>:focus-visible</code> instead of wiping outlines.'],
        ['60fps motion', 'Animate only <code>transform</code> and <code>opacity</code>.'],
        ['Zero CLS', 'Set <code>width/height</code> or <code>aspect-ratio</code> on media.']
      ]
    },
    modern: {
      label: 'Modern CSS',
      topicIdx: 10,
      items: [
        ['Tokens', 'Semantic <code>:root</code> vars + <code>[data-theme="dark"]</code>.'],
        ['Fluid type', '<code>clamp(1rem, 2.5vw, 2rem)</code>.'],
        ['Parent check', '<code>.card:has(input:checked)</code>.'],
        ['Layers', '<code>@layer base, components, utilities;</code>.']
      ]
    }
  };

  const importantQuestions = [
    // 0: Semantics
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Build a semantic card with `<article>`, heading, and description.', approach: 'Avoid wrapping everything in generic `<div>` tags.', code: '<article style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;font-family:sans-serif">\n  <h3 style="margin:0 0 4px">Course Card</h3>\n  <p style="margin:0;color:#475569">Semantic HTML structure.</p>\n</article>', output: 'Semantic article card' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Create a landmark layout shell with `<header>`, `<nav>`, `<main>`, and `<footer>`.', approach: 'Use one `<main>` per page and aria-label on `<nav>`.', code: '<div style="font-family:sans-serif;display:grid;gap:6px">\n  <header style="background:#e0e7ff;padding:6px 10px;border-radius:6px">Header</header>\n  <nav aria-label="Primary" style="background:#f1f5f9;padding:6px 10px;border-radius:6px">Nav</nav>\n  <main style="background:#fff;border:1px solid #e2e8f0;padding:10px;border-radius:6px">Main content</main>\n  <footer style="font-size:12px;color:#64748b">Footer</footer>\n</div>', output: 'Full HTML5 landmark skeleton' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Design', q: 'Create a native zero-JS collapsible FAQ accordion using `<details>` & `<summary>`.', approach: 'Built-in keyboard, ARIA, and open/close state with zero JavaScript.', code: '<details style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 12px;font-family:sans-serif">\n  <summary style="font-weight:700;cursor:pointer">Why use semantic HTML?</summary>\n  <p style="margin:6px 0 0;color:#475569">Better accessibility, SEO, and free keyboard support.</p>\n</details>', output: 'Interactive native HTML accordion' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'System', q: 'Include a proper skip-navigation link for keyboard users.', approach: 'Keep it visually hidden offscreen until `:focus` brings it into view.', code: '<style>.skip{position:absolute;left:-9999px}.skip:focus{position:static;background:#111;color:#fff;padding:6px 10px;display:inline-block}</style>\n<a class="skip" href="#main-demo">Skip to content</a>\n<span style="font-family:sans-serif;font-size:12px;color:#64748b">(Press Tab to reveal skip link)</span>', output: 'Keyboard-accessible skip link' },
    // 1: Links/media
    { topicIdx: 1, difficulty: 'Easy', tag: 'Exam', q: 'Write a secure external link opening in a new tab.', approach: 'Always pair target="_blank" with rel="noopener noreferrer".', code: '<a href="https://web.dev" target="_blank" rel="noopener noreferrer" style="color:#0f766e;font-weight:700;font-family:sans-serif">web.dev ↗</a>', output: 'Safe external link' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Coding', q: 'Wrap an SVG badge in `<figure>` and `<figcaption>`.', approach: 'Pairs visual content with descriptive caption semantically.', code: '<figure style="margin:0;text-align:center;font-family:sans-serif">\n  <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#0f766e"/><text x="24" y="29" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">LP</text></svg>\n  <figcaption style="font-size:12px;color:#475569">LearnPath emblem</figcaption>\n</figure>', output: 'SVG emblem with semantic caption' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Optimization', q: 'Show a zero-CLS responsive media container using `aspect-ratio`.', approach: 'Reserve exact space before image loads.', code: '<div style="width:100%;max-width:260px;aspect-ratio:16/9;background:#0f172a;color:#e2e8f0;border-radius:10px;display:grid;place-items:center;font-family:sans-serif">Zero CLS 16:9 Slot</div>', output: 'Reserved 16:9 responsive slot' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'Design', q: 'Build a clean responsive `<picture>` element syntax demo.', approach: 'Serve AVIF/WebP `<source>` formats with fallback `<img>` last.', code: '<pre style="margin:0;font-size:12px;font-family:monospace">&lt;picture&gt;\n  &lt;source srcset="hero.avif" type="image/avif"&gt;\n  &lt;source srcset="hero.webp" type="image/webp"&gt;\n  &lt;img src="hero.jpg" alt="Hero" loading="lazy"&gt;\n&lt;/picture&gt;</pre>', output: 'Modern format fallback snippet' },
    // 2: Forms
    { topicIdx: 2, difficulty: 'Easy', tag: 'Exam', q: 'Create an accessible labeled text input.', approach: 'Match `<label for>` to `<input id>`.', code: '<div style="font-family:sans-serif"><label for="lpName" style="font-weight:700;display:block;margin-bottom:4px">Name</label><input id="lpName" placeholder="Asha Rao" style="padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px"></div>', output: 'Accessible labeled input' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Coding', q: 'Add native regex pattern validation for a 6-digit PIN code.', approach: 'Use `pattern="[0-9]{6}"` with helpful `title`.', code: '<form style="display:flex;gap:8px;font-family:sans-serif" onsubmit="event.preventDefault();alert(\'Valid PIN!\')"><input required pattern="[0-9]{6}" maxlength="6" placeholder="6-digit PIN" title="Enter 6 digits" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px"><button type="submit" style="padding:6px 12px;border:0;background:#0f766e;color:#fff;border-radius:6px">Check</button></form>', output: 'Regex-validated PIN form' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'Design', q: 'Group related radio options semantically with `<fieldset>` and `<legend>`.', approach: 'Screen readers announce the legend before each radio option.', code: '<fieldset style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 12px;font-family:sans-serif"><legend style="font-weight:700">Track</legend><label><input type="radio" name="tr" checked> SQL</label> <label><input type="radio" name="tr"> Java</label></fieldset>', output: 'Grouped accessible radio buttons' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'Design', q: 'Provide native autocomplete suggestions without JS using `<datalist>`.', approach: 'Bind `input[list]` to `<datalist id>` for zero-JS typeahead.', code: '<div style="font-family:sans-serif"><input list="langs" placeholder="Pick track..." style="padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px"><datalist id="langs"><option value="Python"><option value="SQL"><option value="Java"><option value="C++"></datalist></div>', output: 'Zero-JS autocomplete input' },
    // 3: Tables
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Create a clean semantic table with header row and body.', approach: 'Use thead, tbody, and border-collapse.', code: '<table style="width:100%;border-collapse:collapse;font-family:sans-serif"><thead><tr><th scope="col" style="text-align:left;border-bottom:2px solid #cbd5e1;padding:6px">Lang</th><th scope="col" style="text-align:left;border-bottom:2px solid #cbd5e1;padding:6px">Use</th></tr></thead><tbody><tr><td style="padding:6px">SQL</td><td style="padding:6px">Databases</td></tr></tbody></table>', output: 'Accessible collapsed table' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Coding', q: 'Style zebra-striped table rows using `:nth-child(even)`.', approach: 'Apply subtle background to even tbody rows for scanability.', code: '<style>.zb{width:100%;border-collapse:collapse;font-family:sans-serif}.zb td{padding:6px 8px}.zb tr:nth-child(even){background:#f1f5f9}</style><table class="zb"><tr><td>Row 1</td></tr><tr><td>Row 2 (stripe)</td></tr><tr><td>Row 3</td></tr></table>', output: 'Zebra-striped rows' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'Design', q: 'Make a wide table scroll horizontally on phones without overflowing page.', approach: 'Wrap table in `<div style="overflow-x:auto">`.', code: '<div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:8px"><table style="min-width:460px;border-collapse:collapse;font-family:sans-serif"><tr><td style="padding:8px">Col 1</td><td style="padding:8px">Col 2</td><td style="padding:8px">Col 3</td><td style="padding:8px">Col 4</td></tr></table></div>', output: 'Horizontally scrollable mobile table' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'Design', q: 'Keep table header row stuck while scrolling a long tbody.', approach: 'Apply `position: sticky; top: 0;` to `<th>` cells.', code: '<div style="max-height:76px;overflow:auto;border:1px solid #e2e8f0"><table style="width:100%;border-collapse:collapse;font-family:sans-serif"><thead><tr><th style="position:sticky;top:0;background:#0f172a;color:#fff;padding:5px;text-align:left">Sticky Header</th></tr></thead><tbody><tr><td style="padding:5px">Row 1</td></tr><tr><td style="padding:5px">Row 2</td></tr><tr><td style="padding:5px">Row 3</td></tr></tbody></table></div>', output: 'Table with sticky header' },
    // 4: Specificity
    { topicIdx: 4, difficulty: 'Easy', tag: 'Concept', q: 'Override element selector `p` using a class selector `.note`.', approach: 'Class `(0,1,0)` always beats element `(0,0,1)`.', code: '<style>.spec-demo{color:#0f766e;font-weight:700;font-family:sans-serif}</style><p class="spec-demo">Class wins over tag!</p>', output: 'Teal bold paragraph' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Interview', q: 'Target only direct child `<li>` items using `>`.', approach: 'Prevents nested sub-lists from inheriting top-level separators.', code: '<style>.dir>li{font-weight:700;color:#4f46e5;font-family:sans-serif}.dir li li{font-weight:400;color:#475569}</style><ul class="dir" style="margin:0;padding-left:18px"><li>Parent<ul><li>Nested child</li></ul></li></ul>', output: 'Direct child styled distinctly' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Design', q: 'Use `:where()` so base resets have zero specificity and are effortless to override.', approach: '`:where(.btn)` contributes `(0,0,0)`.', code: '<style>:where(.lp-b){background:#e2e8f0;color:#111;padding:6px 12px;border:0;border-radius:6px}.lp-b-primary{background:#0f766e;color:#fff}</style><button class="lp-b lp-b-primary">Easy Override</button>', output: 'Zero-specificity base overridden cleanly' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'Deep dive', q: 'Organize resets vs utilities deterministically using `@layer`.', approach: 'Unlayered rules beat layered; later layers beat earlier layers.', code: '<style>@layer base{.l-box{background:#fee2e2;padding:8px;border-radius:8px;font-family:sans-serif}}@layer theme{.l-box{background:#dcfce7;color:#166534;font-weight:700}}</style><div class="l-box">@layer theme wins cleanly!</div>', output: 'Cascade layer override' },
    // 5: Box model
    { topicIdx: 5, difficulty: 'Easy', tag: 'Exam', q: 'Demonstrate `box-sizing: border-box` keeping width exact.', approach: 'Padding + border fit inside `width`.', code: '<div style="box-sizing:border-box;width:180px;padding:14px;border:4px solid #0f766e;background:#f0fdfa;font-family:sans-serif">Exact 180px box</div>', output: 'Predictable box width' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Coding', q: 'Use `outline` vs `border` without shifting layout.', approach: 'Outline draws outside the box model and takes zero space.', code: '<span style="display:inline-block;padding:6px 12px;border:1px solid #cbd5e1;outline:3px solid #6366f1;outline-offset:2px;border-radius:6px;font-family:sans-serif">Focus ring</span>', output: 'Non-shifting outline ring' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Interview', q: 'Eliminate margin collapse using `display: flow-root` or Flex `gap`.', approach: 'Flex column with `gap` spaces children predictably.', code: '<div style="display:flex;flex-direction:column;gap:8px;font-family:sans-serif"><div style="background:#e0f2fe;padding:6px 10px">Item A</div><div style="background:#e0f2fe;padding:6px 10px">Item B</div></div>', output: 'Consistent 8px gap without margin collapse' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'Design', q: 'Apply logical padding (`padding-inline`) and `margin-block` for RTL readiness.', approach: 'Replaces physical left/right/top/bottom.', code: '<div dir="rtl" style="padding-inline:16px;padding-block:8px;border-inline-start:4px solid #0f766e;background:#f8fafc;font-family:sans-serif">RTL Logical Border Start</div>', output: 'Border flips seamlessly in RTL' },
    // 6: Positioning
    { topicIdx: 6, difficulty: 'Easy', tag: 'Coding', q: 'Pin a notification badge to the top-right corner of a button.', approach: 'Relative parent + absolute child with negative offset.', code: '<button style="position:relative;padding:8px 16px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;font-family:sans-serif">Alerts<span style="position:absolute;top:-6px;right:-6px;background:#dc2626;color:#fff;font-size:10px;padding:1px 5px;border-radius:99px">3</span></button>', output: 'Button with corner pill badge' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'Interview', q: 'Show a centered overlay ribbon using `transform: translate(-50%, -50%)`.', approach: 'Combine `top: 50%; left: 50%;` with negative half translate.', code: '<div style="position:relative;height:68px;background:#e2e8f0;border-radius:8px;font-family:sans-serif"><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#0f172a;color:#fff;padding:4px 12px;border-radius:99px;font-size:12px">Centered</span></div>', output: 'Dead-center absolute overlay' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'Interview', q: 'Isolate child `z-index` stacking contexts cleanly using `isolation: isolate`.', approach: 'Prevents nested overlays from bleeding above page headers.', code: '<div style="isolation:isolate;position:relative;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font-family:sans-serif">Isolated stacking context (z-index stays scoped)</div>', output: 'Scoped stacking context' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'Design', q: 'Use `inset: 0;` shorthand instead of top/right/bottom/left: 0.', approach: 'Covers parent cleanly in one declaration.', code: '<div style="position:relative;height:56px;border-radius:8px;overflow:hidden;font-family:sans-serif"><div style="position:absolute;inset:0;background:linear-gradient(90deg,#0f766e,#0ea5e9);color:#fff;display:grid;place-items:center;font-weight:700">inset: 0 overlay</div></div>', output: 'Full-bleed inset overlay' },
    // 7: Flexbox
    { topicIdx: 7, difficulty: 'Easy', tag: 'Coding', q: 'Create a horizontal row of evenly spaced badges.', approach: 'display: flex; gap: 8px; flex-wrap: wrap;', code: '<div style="display:flex;gap:8px;flex-wrap:wrap;font-family:sans-serif"><span style="padding:4px 10px;background:#e0e7ff;border-radius:99px;font-size:12px">SQL</span><span style="padding:4px 10px;background:#dcfce7;border-radius:99px;font-size:12px">Java</span><span style="padding:4px 10px;background:#fef3c7;border-radius:99px;font-size:12px">JS</span></div>', output: 'Wrapping pill row' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Coding', q: 'Push the last item of a flex navbar to the far right edge.', approach: 'Give that item `margin-left: auto;` (or `margin-inline-start: auto;`).', code: '<div style="display:flex;gap:8px;padding:8px;background:#f1f5f9;border-radius:8px;font-family:sans-serif"><span>Home</span><span>Docs</span><span style="margin-inline-start:auto;font-weight:700;color:#0f766e">Profile</span></div>', output: 'Right-aligned profile action' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'Interview', q: 'Truncate long single-line text safely inside a flex card.', approach: 'Requires `min-width: 0` on the flex child plus overflow/ellipsis.', code: '<div style="display:flex;gap:8px;max-width:220px;border:1px solid #cbd5e1;padding:8px;border-radius:8px;font-family:sans-serif"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Very long LearnPath course title here</span><button>Go</button></div>', output: 'Ellipsis without breaking button' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'Design', q: 'Build a sticky-footer card column where action buttons align at the bottom.', approach: 'Column flex card + `flex: 1` on description paragraph.', code: '<div style="display:flex;flex-direction:column;min-height:110px;padding:12px;border:1px solid #cbd5e1;border-radius:10px;font-family:sans-serif"><b>Title</b><p style="flex:1;margin:4px 0;font-size:12px;color:#475569">Short copy</p><button style="align-self:flex-start">Open</button></div>', output: 'Button pinned to card bottom' },
    // 8: Grid
    { topicIdx: 8, difficulty: 'Easy', tag: 'Coding', q: 'Create a 3-equal-column grid using `1fr`.', approach: 'repeat(3, 1fr) splits width equally.', code: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;font-family:sans-serif"><div style="background:#dbeafe;padding:8px;border-radius:6px">A</div><div style="background:#dcfce7;padding:8px;border-radius:6px">B</div><div style="background:#fee2e2;padding:8px;border-radius:6px">C</div></div>', output: '3-column equal grid' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Coding', q: 'Make a card span 2 columns in a 3-column grid.', approach: 'Apply `grid-column: span 2;`.', code: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-family:sans-serif;text-align:center"><div style="grid-column:span 2;background:#0f766e;color:#fff;padding:8px;border-radius:6px">Span 2</div><div style="background:#f1f5f9;padding:8px;border-radius:6px">1</div></div>', output: 'Asymmetric dashboard row' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'Design', q: 'Build a Holy Grail shell with `grid-template-areas`.', approach: 'Name header/side/main/foot areas visually right in CSS.', code: '<div style="display:grid;grid-template-areas:\'h h\' \'s m\';grid-template-columns:80px 1fr;gap:6px;font-family:sans-serif;font-size:12px"><div style="grid-area:h;background:#e0e7ff;padding:6px">Header</div><div style="grid-area:s;background:#f1f5f9;padding:6px">Side</div><div style="grid-area:m;background:#dcfce7;padding:6px">Main</div></div>', output: 'Named grid area dashboard shell' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'Design', q: 'Prevent grid blowouts on code blocks with `minmax(0, 1fr)`.', approach: 'Explicit 0 minimum lets `<pre>` scroll horizontally instead of stretching.', code: '<div style="display:grid;grid-template-columns:minmax(0,1fr) 80px;gap:8px;font-family:sans-serif"><pre style="margin:0;overflow-x:auto;background:#0f172a;color:#e2e8f0;padding:8px;border-radius:6px">const very_long_token = "stays_inside_column_without_overflowing";</pre><div style="background:#e2e8f0;padding:8px;border-radius:6px">Side</div></div>', output: 'Scrollable code block inside Grid' },
    // 9: Responsive
    { topicIdx: 9, difficulty: 'Easy', tag: 'Exam', q: 'Write a responsive fluid heading with `clamp()`.', approach: 'Clamp bounds min/preferred/max without breakpoints.', code: '<div style="font-family:sans-serif;font-weight:800;font-size:clamp(16px,3vw,26px)">Responsive LearnPath Title</div>', output: 'Fluidly sized heading' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Coding', q: 'Create an auto-wrapping grid of min-120px tiles with zero media queries.', approach: 'auto-fit + minmax(120px, 1fr).', code: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;font-family:sans-serif"><div style="padding:10px;background:#f1f5f9;border-radius:8px">Tile 1</div><div style="padding:10px;background:#f1f5f9;border-radius:8px">Tile 2</div></div>', output: 'Auto-reflowing responsive tiles' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Design', q: 'Constrain readable article line length using `max-width: 65ch`.', approach: '`ch` units track character width (~60–75 chars is optimal for reading).', code: '<p style="max-width:65ch;margin:0;line-height:1.6;font-family:sans-serif;color:#334155">Optimal reading measure stays around 65 characters wide so eyes track effortlessly across paragraphs.</p>', output: 'Ergonomic 65ch reading block' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'Design', q: 'Use CSS `@container` to adapt a card to its parent container width.', approach: 'Declare `container-type: inline-size;` on wrapper.', code: '<style>.cq-wrap{container-type:inline-size}.cq-card{display:flex;flex-direction:column;gap:4px;padding:8px;background:#f0fdfa;border-radius:8px;font-family:sans-serif}@container (min-width:260px){.cq-card{flex-direction:row;justify-content:space-between}}</style><div class="cq-wrap"><div class="cq-card"><b>Card</b><span>Adapts to parent!</span></div></div>', output: 'Container-query adaptive card' },
    // 10: Variables
    { topicIdx: 10, difficulty: 'Easy', tag: 'Coding', q: 'Style a button using CSS custom properties with fallback.', approach: 'Use `var(--token, fallback)`.', code: '<button style="--btn-bg:#0f766e;background:var(--btn-bg,#333);color:#fff;padding:7px 14px;border:0;border-radius:8px;font-family:sans-serif">Token Button</button>', output: 'Themed button via var()' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Design', q: 'Scope a theme override cleanly on a single card without changing `:root`.', approach: 'Redeclare `--accent` on the container class.', code: '<div style="--a:#b45309;padding:10px;border-left:4px solid var(--a);background:#fffbeb;color:var(--a);font-family:sans-serif">Local scoped amber theme</div>', output: 'Scoped variable override' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Design', q: 'Derive tinted hover shades dynamically using `color-mix()`.', approach: 'Mix base accent with white/transparent right in CSS.', code: '<div style="padding:10px;border-radius:8px;background:color-mix(in srgb,#0f766e 15%,white);color:#0f766e;font-weight:700;font-family:sans-serif">Dynamic color-mix() tint</div>', output: 'Computed soft tint without hardcoding hex' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'System', q: 'Toggle theme variables live via `data-theme="dark"` attribute.', approach: 'Flip one attribute on `<html>` to restyle the whole app instantaneously.', code: '<div style="background:#0f172a;color:#e2e8f0;padding:10px 14px;border-radius:10px;border:1px solid #334155;font-family:sans-serif">Dark mode token surface (#0f172a)</div>', output: 'Dark semantic token surface' },
    // 11: Transitions
    { topicIdx: 11, difficulty: 'Easy', tag: 'Coding', q: 'Add a smooth hover scale/lift using GPU `transform`.', approach: 'Transition only `transform`, not `top` or `margin`.', code: '<style>.lift{padding:8px 14px;background:#4f46e5;color:#fff;border:0;border-radius:8px;transition:transform .18s ease}.lift:hover{transform:translateY(-2px)}</style><button class="lift">Hover lift</button>', output: 'GPU-accelerated hover lift' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Coding', q: 'Create a CSS-only loading spinner using `@keyframes rotate`.', approach: 'Border-top accent + infinite linear rotation.', code: '<style>@keyframes sp{to{transform:rotate(360deg)}}.spin{width:22px;height:22px;border:3px solid #cbd5e1;border-top-color:#0f766e;border-radius:50%;animation:sp .8s linear infinite}</style><div class="spin" aria-label="Loading"></div>', output: 'Crisp CSS loading spinner' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'Design', q: 'Respect user motion preferences with `prefers-reduced-motion`.', approach: 'Disable/shorten animations for accessibility.', code: '<pre style="margin:0;font-family:monospace;font-size:12px">@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}</pre>', output: 'Reduced motion safety guard' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'Optimization', q: 'Create a skeleton shimmer loading bar using `background-position` gradient.', approach: 'Animate linear-gradient sweep smoothly.', code: '<style>@keyframes sh{to{background-position:-200% 0}}.sk{height:16px;width:220px;border-radius:6px;background:linear-gradient(90deg,#e2e8f0 25%,#f8fafc 50%,#e2e8f0 75%);background-size:200% 100%;animation:sh 1.4s linear infinite}</style><div class="sk"></div>', output: 'Skeleton shimmer placeholder' },
    // 12: Pseudo
    { topicIdx: 12, difficulty: 'Easy', tag: 'Exam', q: 'Add a decorative status dot using `::before`.', approach: 'Set `content: ""` + width/height/border-radius.', code: '<style>.st::before{content:"";display:inline-block;width:8px;height:8px;background:#10b981;border-radius:50%;margin-right:6px}</style><span class="st" style="font-family:sans-serif">Online</span>', output: 'Status pill with ::before dot' },
    { topicIdx: 12, difficulty: 'Medium', tag: 'Coding', q: 'Style keyboard-only focus clearly using `:focus-visible`.', approach: 'Mouse clicks stay clean; Tab shows a crisp ring.', code: '<style>.fv{padding:6px 12px;border:1px solid #cbd5e1;border-radius:6px;background:#fff}.fv:focus-visible{outline:3px solid #0f766e;outline-offset:2px}</style><button class="fv">Tab to test focus</button>', output: 'Focus-visible accessible button' },
    { topicIdx: 12, difficulty: 'Hard', tag: 'Design', q: 'Highlight a parent card whenever its checkbox is checked using `:has()`.', approach: 'Zero JS parent state styling.', code: '<style>.hc{padding:8px 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-family:sans-serif;display:inline-block}.hc:has(input:checked){border-color:#0f766e;background:#f0fdfa}</style><label class="hc"><input type="checkbox" checked> Done</label>', output: 'CSS-only checked card highlight' },
    { topicIdx: 12, difficulty: 'Expert', tag: 'Design', q: 'Add a floating invalid-border indicator via `:user-invalid`.', approach: 'Only flags errors AFTER the user interacts — not on initial empty load.', code: '<style>.ui{padding:6px 10px;border:1.5px solid #cbd5e1;border-radius:6px}.ui:user-invalid{border-color:#dc2626;background:#fef2f2}</style><input class="ui" type="email" required placeholder="Type invalid email & blur">', output: 'User-friendly deferred error state' },
    // 13: A11y
    { topicIdx: 13, difficulty: 'Easy', tag: 'Exam', q: 'Add proper `aria-label` to an icon-only button.', approach: 'Give screen readers a descriptive action label.', code: '<button type="button" aria-label="Bookmark question" style="padding:6px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer">★</button>', output: 'Accessible icon button' },
    { topicIdx: 13, difficulty: 'Medium', tag: 'Design', q: 'Provide an accessible live region for toast notifications.', approach: 'role="status" aria-live="polite" announces updates cleanly.', code: '<div role="status" aria-live="polite" style="display:inline-block;padding:6px 12px;border-radius:8px;background:#0f172a;color:#fff;font-family:sans-serif;font-size:12px">Progress saved!</div>', output: 'Screen-reader-friendly status banner' },
    { topicIdx: 13, difficulty: 'Hard', tag: 'Design', q: 'Style a crisp visually-hidden `.sr-only` utility class.', approach: 'Hides visually while remaining readable by assistive tech.', code: '<pre style="margin:0;font-family:monospace;font-size:12px">.sr-only {\n  position: absolute; width: 1px; height: 1px;\n  overflow: hidden; clip-path: inset(50%);\n  white-space: nowrap;\n}</pre>', output: 'Standard .sr-only utility' },
    { topicIdx: 13, difficulty: 'Expert', tag: 'System', q: 'Toggle `aria-expanded` properly on a custom disclosure trigger.', approach: 'Keep `aria-expanded="true/false"` synchronized with visual state.', code: '<button type="button" aria-expanded="false" onclick="const e=this.getAttribute(\'aria-expanded\')===\'true\';this.setAttribute(\'aria-expanded\',!e);this.textContent=e?\'Show details\':\'Hide details\'" style="padding:6px 12px;border:1px solid #0f766e;color:#0f766e;border-radius:6px;background:#fff">Show details</button>', output: 'State-synced ARIA toggle' },
    // 14: Modern CSS
    { topicIdx: 14, difficulty: 'Easy', tag: 'Coding', q: 'Create a responsive 16:9 thumbnail box using `aspect-ratio`.', approach: 'Automatically calculates height from width.', code: '<div style="width:180px;aspect-ratio:16/9;background:#0ea5e9;color:#fff;border-radius:8px;display:grid;place-items:center;font-family:sans-serif;font-weight:700">16/9</div>', output: 'Proportional box' },
    { topicIdx: 14, difficulty: 'Medium', tag: 'Optimization', q: 'Clamp multi-line card summaries to 2 lines with ellipsis.', approach: 'Use `-webkit-line-clamp: 2` + `overflow: hidden`.', code: '<p style="margin:0;max-width:220px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-family:sans-serif;font-size:13px">This longer summary cleanly clamps after two lines instead of stretching the card height endlessly across the grid.</p>', output: '2-line clamped text' },
    { topicIdx: 14, difficulty: 'Hard', tag: 'Design', q: 'Use CSS scroll-snap for crisp horizontal card carousels.', approach: 'scroll-snap-type: x mandatory on container, snap-align: start on cards.', code: '<div style="display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;max-width:240px;font-family:sans-serif"><div style="flex:0 0 180px;scroll-snap-align:start;padding:12px;background:#e0f2fe;border-radius:8px">Slide 1</div><div style="flex:0 0 180px;scroll-snap-align:start;padding:12px;background:#dcfce7;border-radius:8px">Slide 2</div></div>', output: 'Smooth snapping carousel' },
    { topicIdx: 14, difficulty: 'Expert', tag: 'Optimization', q: 'Use `content-visibility: auto` to defer rendering heavy offscreen blocks.', approach: 'Pair with `contain-intrinsic-size` so scrollbar height stays steady.', code: '<pre style="margin:0;font-family:monospace;font-size:12px">.long-section {\n  content-visibility: auto;\n  contain-intrinsic-size: 400px;\n}</pre>', output: 'Rendering optimization rule' }
  ];

  window.LEARNPATH_TRACKS.web = {
    id: 'web',
    name: 'HTML & CSS',
    shortName: 'HTML/CSS',
    lang: 'html',
    tagline: 'Build accessible, responsive, modern interfaces from scratch.',
    learnTitle: 'Explore HTML & CSS',
    learnSub: 'Semantic HTML5, Flexbox, Grid, responsive design, and live-rendered previews.',
    tutorTitle: 'HTML & CSS tutor',
    tutorSub: 'Ask about any of the 15 web layout, Flexbox, Grid, or accessibility topics.',
    tutorIntro: 'Hi! I cover all 15 HTML & CSS topics in LearnPath. Ask about semantic HTML, Box Model, Flexbox, Grid, specificity, responsive design, a11y, or type "what next?".',
    tutorPlaceholder: 'Ask about HTML/CSS (e.g. flexbox, grid, sticky, specificity)...',
    tutorFallback: 'Try asking about semantic HTML, forms, box model, specificity, positioning, Flexbox, Grid, responsive clamp(), CSS variables, animations, or accessibility.',
    notesTitle: 'Built-in HTML & CSS cheat sheet',
    notesSub: 'Semantic tags, Flexbox/Grid rules, specificity, and a11y.',
    codeFilename: 'component.html',
    docsBtnLabel: 'MDN ↗',
    docsModalLabel: 'MDN docs ↗',
    defaultCheatKey: 'html',
    levelLabels: { Basics: 'HTML Basics', Core: 'Layout & Styling', Advanced: 'Modern CSS & A11y' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Flexbox', 'Explain Flexbox'],
      ['CSS Grid', 'Explain CSS Grid'],
      ['Box Model', 'Explain box model'],
      ['Specificity', 'Explain CSS specificity'],
      ['A11y', 'Explain web accessibility']
    ],
    resources: [
      { label: 'MDN HTML Guide', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content' },
      { label: 'MDN CSS Guide', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics' },
      { label: 'web.dev Learn CSS', url: 'https://web.dev/learn/css' },
      { label: 'CSS-Tricks Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
      { label: 'CSS-Tricks Grid', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/' }
    ],
    getDocsUrl: (topic) => `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(topic.title)}`,
    getYtQuery: (topic) => `${topic.title} HTML CSS tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
