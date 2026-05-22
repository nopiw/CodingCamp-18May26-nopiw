# Tech Stack

## Overview
Vanilla HTML/CSS/JavaScript — no frameworks, no build tools, no package manager, no dependencies.

## Stack
- **HTML5** — semantic markup, single page (`index.html`)
- **CSS3** — custom properties (CSS variables), CSS Grid, Flexbox; single stylesheet (`css/style.css`)
- **JavaScript (ES6+)** — plain JS with `'use strict'`, no modules, no transpilation; single script (`js/app.js`)
- **localStorage** — sole persistence mechanism for todos and links

## Code Style
- JS uses `'use strict'` at the top of the file
- CSS uses `--kebab-case` custom properties defined on `:root`
- Section comments use the pattern `/* ── SECTION NAME ── */` in both CSS and JS
- No semicolons omitted — always terminate statements
- `const` by default, `let` when reassignment is needed, never `var`
- DOM elements are queried once at the top of each section and stored in `const` variables

## Commands
There is no build, compile, or test step. Open `index.html` directly in a browser or serve with any static file server, e.g.:

```bash
npx serve .
# or
python -m http.server
```
