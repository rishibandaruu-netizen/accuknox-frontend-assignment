import React from "react";
import { totalOf } from "../lib/dashboard.js";

// Donut chart drawn with SVG stroke-dasharray -- no chart library needed,
// which keeps the bundle small and the maths easy to explain.
function Donut({ widget }) {
  const total = totalOf(widget) || 1;
  const R = 40, C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="chart-row">
      <svg viewBox="0 0 100 100" className="donut" role="img"
           aria-label={`${widget.name} chart`}>
        {widget.data.map((d) => {
          const frac = d.value / total;
          const seg = (
            <circle key={d.label} cx="50" cy="50" r={R} fill="none"
              stroke={d.color} strokeWidth="14"
              strokeDasharray={`${frac * C} ${C}`}
              strokeDashoffset={-offset * C}
              transform="rotate(-90 50 50)" />
          );
          offset += frac;
          return seg;
        })}
        <text x="50" y="48" textAnchor="middle" className="donut-total">{total}</text>
        <text x="50" y="60" textAnchor="middle" className="donut-label">Total</text>
      </svg>
      <ul className="legend">
        {widget.data.map((d) => (
          <li key={d.label}><span className="dot" style={{ background: d.color }} />
            {d.label} ({d.value})</li>
        ))}
      </ul>
    </div>
  );
}

function Bar({ widget }) {
  const total = totalOf(widget) || 1;
  return (
    <div>
      <div className="bar" role="img" aria-label={`${widget.name} chart`}>
        {widget.data.map((d) => (
          <div key={d.label} style={{ width: `${(d.value / total) * 100}%`,
            background: d.color }} title={`${d.label}: ${d.value}`} />
        ))}
      </div>
      <p className="bar-total">{total} Total Vulnerabilities</p>
      <ul className="legend">
        {widget.data.map((d) => (
          <li key={d.label}><span className="dot" style={{ background: d.color }} />
            {d.label} ({d.value})</li>
        ))}
      </ul>
    </div>
  );
}

export default function WidgetCard({ widget, onRemove }) {
  return (
    <article className="widget">
      <header>
        <h3>{widget.name}</h3>
        <button className="remove" aria-label={`Remove ${widget.name}`}
                onClick={onRemove}>×</button>
      </header>
      {widget.type === "donut" && <Donut widget={widget} />}
      {widget.type === "bar" && <Bar widget={widget} />}
      {widget.type === "empty" && (
        <div className="empty"><span aria-hidden="true">📊</span>
          <p>No Graph data available!</p></div>
      )}
    </article>
  );
}
