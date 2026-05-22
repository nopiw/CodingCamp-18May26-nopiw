# Product: Life Dashboard

A personal productivity dashboard that runs entirely in the browser with no backend or build step. It provides three core widgets on a single page:

- **Focus Timer** — a 25-minute Pomodoro-style countdown timer with start, stop, and reset controls
- **To-Do List** — a task manager with add, complete (checkbox), edit (modal), and delete functionality
- **Quick Links** — a bookmark manager that stores labeled URL shortcuts as pill-shaped chips

All user data (todos and links) is persisted in `localStorage` under the keys `dashboard_todos` and `dashboard_links`. There is no user authentication, server, or external API.
