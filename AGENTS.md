# AGENTS.md

SummerSave is a self-contained React + Vite app. It has no backend and no
login: data lives in the browser's localStorage via `src/api/localClient.js`
(IncomeEntry, ExpenseEntry, and Settings entities).

- Run locally with `npm install` then `npm run dev`; build with `npm run build`.
- Keep the design as Casey had it originally: white/slate background,
  slate text, emerald/rose/sky accents.
- The footer on every page is the copyright line in `src/Layout.jsx`.
