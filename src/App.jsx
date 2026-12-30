import React, { useMemo, useState } from "react";
import { initialDashboard } from "./data/initialDashboard.js";
import { filterDashboard, removeWidget } from "./lib/dashboard.js";
import WidgetCard from "./components/WidgetCard.jsx";
import AddWidgetPanel from "./components/AddWidgetPanel.jsx";

export default function App() {
  const [dashboard, setDashboard] = useState(initialDashboard);
  const [query, setQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const visible = useMemo(() => filterDashboard(dashboard, query), [dashboard, query]);

  return (
    <div className="page">
      <header className="topbar">
        <span className="crumb">Home &gt; <strong>Dashboard V2</strong></span>
        <input className="search" type="search" placeholder="Search anything..."
          value={query} onChange={(e) => setQuery(e.target.value)}
          aria-label="Search widgets" />
      </header>

      <div className="title-row">
        <h1>CNAPP Dashboard</h1>
        <button className="primary" onClick={() => setPanelOpen(true)}>
          Add Widget +
        </button>
      </div>

      {visible.categories.length === 0 && <p>No widgets match “{query}”.</p>}
      {visible.categories.map((cat) => (
        <section key={cat.id}>
          <h2>{cat.name}</h2>
          <div className="grid">
            {cat.widgets.map((widget) => (
              <WidgetCard key={widget.id} widget={widget}
                onRemove={() => setDashboard((d) => removeWidget(d, cat.id, widget.id))} />
            ))}
            <button className="add-card" onClick={() => setPanelOpen(true)}>
              + Add Widget
            </button>
          </div>
        </section>
      ))}

      {panelOpen && (
        <AddWidgetPanel dashboard={dashboard}
          onClose={() => setPanelOpen(false)}
          onConfirm={(next) => { setDashboard(next); setPanelOpen(false); }} />
      )}
    </div>
  );
}
