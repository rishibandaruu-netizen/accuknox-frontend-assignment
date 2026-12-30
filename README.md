# CNAPP Dashboard (AccuKnox Front-End Trainee)

React dashboard modelled on the AccuKnox CNAPP console: categories
(CSPM / CWPP / Registry Scan), widget cards with donut + stacked-bar
charts, Add Widget panel with category tabs and checkboxes
(Confirm/Cancel), remove-widget (×), and live widget search.
All state is local and driven by JSON config (`src/data/initialDashboard.js`)
— no backend, mock data only.

> Note: the shortlist email said a problem statement was attached, but no
> attachment arrived. This follows the standard AccuKnox CNAPP dashboard
> assignment. If HR sends a different statement, re-check before submitting.

## Run
```bash
npm install
npm run dev     # open the printed localhost URL
npm test        # unit tests for the dashboard state logic (Node test runner)
npm run build   # production build check
```

## How it works (for explanation)
- `src/lib/dashboard.js` — pure functions: `addWidget`, `removeWidget`,
  `toggleWidget`, `filterDashboard`. Immutable updates (spread/map/filter),
  so React re-renders correctly and the logic is unit-testable without a DOM.
- `src/App.jsx` — holds dashboard state with `useState`, search query,
  panel open/close; visible dashboard derived with `useMemo`.
- `src/components/WidgetCard.jsx` — donut chart is hand-drawn SVG
  (`stroke-dasharray` segments), stacked bar is flex widths. No chart library.
- `src/components/AddWidgetPanel.jsx` — staged draft state; Confirm applies,
  Cancel discards.
