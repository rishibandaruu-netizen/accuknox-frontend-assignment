import React, { useState } from "react";
import { widgetCatalogue } from "../data/initialDashboard.js";
import { isWidgetPresent } from "../lib/dashboard.js";

// Slide-over panel: pick a category tab, tick/untick widgets.
// Changes are staged locally and applied on Confirm (Cancel discards),
// which matches how the real AccuKnox console behaves.
export default function AddWidgetPanel({ dashboard, onConfirm, onClose }) {
  const [activeTab, setActiveTab] = useState(dashboard.categories[0].id);
  const [draft, setDraft] = useState(dashboard);

  const toggle = (categoryId, name, checked) => {
    // local copy of toggle logic via dynamic import-free helper below
    setDraft((prev) => {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return { ...prev, categories: prev.categories.map((cat) => {
        if (cat.id !== categoryId) return cat;
        if (checked) {
          return cat.widgets.some((w) => w.name === name) ? cat
            : { ...cat, widgets: [...cat.widgets, { id: slug, name, type: "empty" }] };
        }
        return { ...cat, widgets: cat.widgets.filter((w) => w.name !== name) };
      })};
    });
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Add widget">
      <div className="panel">
        <header><h2>Add Widget</h2>
          <button className="remove" aria-label="Close" onClick={onClose}>×</button></header>
        <p>Personalise your dashboard by adding the following widget</p>
        <nav className="tabs">
          {dashboard.categories.map((cat) => (
            <button key={cat.id}
              className={cat.id === activeTab ? "tab active" : "tab"}
              onClick={() => setActiveTab(cat.id)}>
              {cat.id.toUpperCase()}
            </button>
          ))}
        </nav>
        <ul className="checklist">
          {(widgetCatalogue[activeTab] || []).map((name) => (
            <li key={name}>
              <label>
                <input type="checkbox"
                  checked={isWidgetPresent(draft, activeTab, name)}
                  onChange={(e) => toggle(activeTab, name, e.target.checked)} />
                {name}
              </label>
            </li>
          ))}
        </ul>
        <footer>
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={() => onConfirm(draft)}>Confirm</button>
        </footer>
      </div>
    </div>
  );
}
