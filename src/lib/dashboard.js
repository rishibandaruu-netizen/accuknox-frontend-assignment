// Pure state logic for the dashboard. Kept separate from React so it can
// be unit-tested with plain Node (see dashboard.test.js).

export function slugify(name) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Add a widget (by name) to a category. No-op if it already exists there.
export function addWidget(dashboard, categoryId, widgetName) {
  return {
    ...dashboard,
    categories: dashboard.categories.map((cat) => {
      if (cat.id !== categoryId) return cat;
      if (cat.widgets.some((w) => w.name === widgetName)) return cat;
      return { ...cat, widgets: [...cat.widgets,
        { id: slugify(widgetName), name: widgetName, type: "empty" }] };
    }),
  };
}

// Remove one widget from a category (the "x" on a widget card).
export function removeWidget(dashboard, categoryId, widgetId) {
  return {
    ...dashboard,
    categories: dashboard.categories.map((cat) =>
      cat.id === categoryId
        ? { ...cat, widgets: cat.widgets.filter((w) => w.id !== widgetId) }
        : cat),
  };
}

// Checkbox toggle in the Add Widget panel: checked = widget present.
export function toggleWidget(dashboard, categoryId, widgetName, checked) {
  return checked
    ? addWidget(dashboard, categoryId, widgetName)
    : removeWidget(dashboard, categoryId, slugify(widgetName));
}

export function isWidgetPresent(dashboard, categoryId, widgetName) {
  const cat = dashboard.categories.find((c) => c.id === categoryId);
  return Boolean(cat && cat.widgets.some((w) => w.name === widgetName));
}

// Search: keep only widgets whose name matches (case-insensitive).
// Categories with no matches are hidden while searching.
export function filterDashboard(dashboard, query) {
  const q = query.trim().toLowerCase();
  if (!q) return dashboard;
  return {
    ...dashboard,
    categories: dashboard.categories
      .map((cat) => ({ ...cat,
        widgets: cat.widgets.filter((w) => w.name.toLowerCase().includes(q)) }))
      .filter((cat) => cat.widgets.length > 0),
  };
}

export function totalOf(widget) {
  return (widget.data || []).reduce((sum, d) => sum + d.value, 0);
}
