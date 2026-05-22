# Project Structure

```
/
├── index.html        # Single HTML page — all markup and widget skeletons
├── css/
│   └── style.css     # All styles — reset, CSS variables, layout, components
├── js/
│   └── app.js        # All JavaScript — divided into 4 sections by feature
└── README.md         # Minimal project description
```

## Conventions

### index.html
- One `<section class="card ...">` per widget inside `<main class="dashboard">`
- IDs follow the pattern `btn-<action>-<context>` for buttons (e.g. `btn-add-todo`, `btn-edit-save`)
- Modals live outside `<main>`, just before the closing `</body>` tag
- The single `<script>` tag is at the bottom of `<body>` (no `defer` needed)

### css/style.css
- Organised top-to-bottom: Reset → Variables → Global → per-component sections
- Each component section is delimited by a `/* ── COMPONENT NAME ── */` comment
- All colours, radii, shadows, and fonts are CSS variables on `:root` — never hardcode values
- Responsive overrides go in a single `@media` block at the bottom of the file

### js/app.js
- Organised into four numbered sections: `1. Greeting & Clock`, `2. Focus Timer`, `3. To-Do List`, `4. Quick Links`
- Each section starts with a `/* ── N. SECTION NAME ── */` banner comment
- DOM queries and `localStorage` keys are declared as `const` at the top of their section
- State variables (`let`) are declared immediately after the `const` DOM refs for that section
- Event listeners are registered at the bottom of each section, after all functions are defined
- New features should follow the same section pattern — add a new numbered section rather than mixing code into existing sections
