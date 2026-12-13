# tutorrd

A study-help website for freshmen at Henry's school. Each class gets a tab with an Essentials section, a "What to know this week" section, notes, embedded Khan Academy videos, and practice. Henry writes all the content. There are no logins, no AI features, and no build step.

## Owner
Henry is a beginner coder (vibe-coder). Explain changes in plain language and keep the site simple.

## How it's built
Plain HTML, CSS and JS. There is nothing to install. Open `index.html` in a browser to view it.

- `index.html`: the home page, with a card for each class
- `physics.html`: the Physics class page (current unit: Energy)
- `css/style.css`: all the styles, shared by every page
- `js/main.js`: "Show answer" buttons, plus the energy chart calculator (it only runs on pages that have `#energy-calc`)

## Adding a new class
1. Copy `physics.html` to `<class>.html` and replace the content inside `<main>`.
2. Add a tab to the `<nav class="class-tabs">` in **every** page.
3. Add a card for it in `index.html`'s `.class-grid`.

## Weekly update
Edit the `#this-week` section of each class page.

## Content rules
- The content must match exactly what the school's freshmen are learning right now. Base it on Henry's worksheets and notes.
- **Never post answers to the actual worksheets.** Write new examples and practice problems with different numbers.
- Physics uses g = 10 m/s², the same as the class.
- Videos are YouTube embeds that use `youtube-nocookie.com/embed/<id>`. Khan Academy practice is linked, not embedded, because Khan Academy pages can't be embedded.
- Verify every link before adding it.

## Hosting
This is a static site, so any free static host works (Netlify, Vercel, GitHub Pages). The plan is a custom domain at about $10–15/yr.
