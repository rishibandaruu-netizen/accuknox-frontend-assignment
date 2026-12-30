import test from "node:test";
import assert from "node:assert/strict";
import { initialDashboard } from "../data/initialDashboard.js";
import { addWidget, removeWidget, toggleWidget, isWidgetPresent,
         filterDashboard, slugify, totalOf } from "./dashboard.js";

test("addWidget adds a new widget to the right category only", () => {
  const next = addWidget(initialDashboard, "cspm", "IAM Risk");
  assert.equal(isWidgetPresent(next, "cspm", "IAM Risk"), true);
  assert.equal(isWidgetPresent(next, "cwpp", "IAM Risk"), false);
});

test("addWidget is a no-op for duplicates and does not mutate input", () => {
  const before = initialDashboard.categories[0].widgets.length;
  const next = addWidget(initialDashboard, "cspm", "Cloud Accounts");
  assert.equal(next.categories[0].widgets.length, before);
  assert.equal(initialDashboard.categories[0].widgets.length, before);
});

test("removeWidget removes by id", () => {
  const next = removeWidget(initialDashboard, "cspm", "cloud-accounts");
  assert.equal(isWidgetPresent(next, "cspm", "Cloud Accounts"), false);
});

test("toggleWidget follows the checkbox state", () => {
  let d = toggleWidget(initialDashboard, "cwpp", "Runtime Threats", true);
  assert.equal(isWidgetPresent(d, "cwpp", "Runtime Threats"), true);
  d = toggleWidget(d, "cwpp", "Runtime Threats", false);
  assert.equal(isWidgetPresent(d, "cwpp", "Runtime Threats"), false);
});

test("filterDashboard matches case-insensitively and hides empty categories", () => {
  const d = filterDashboard(initialDashboard, "image");
  assert.deepEqual(d.categories.map((c) => c.id), ["registry"]);
  assert.equal(d.categories[0].widgets.length, 2);
  assert.equal(filterDashboard(initialDashboard, "  "), initialDashboard);
  assert.equal(filterDashboard(initialDashboard, "zzz").categories.length, 0);
});

test("slugify and totalOf", () => {
  assert.equal(slugify("Top 5 Namespace Specific Alerts"),
               "top-5-namespace-specific-alerts");
  assert.equal(totalOf(initialDashboard.categories[0].widgets[1]), 9659);
});
