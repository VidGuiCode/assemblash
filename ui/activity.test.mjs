import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MantineProvider } from "@mantine/core";
import { ActivityView } from "./.test-dist/activity-view.js";
import { activityBox, setActivity, setActivityAgents } from "./.test-dist/activity.js";

test("activity focus and outlines follow rotated and mirrored parents without changing the layer", () => {
  const child = { id: "shape", transform: { x: 10, y: 5, width: 20, height: 10, rotation: 30 } };
  const transform = { x: 100, y: 50, width: 80, height: 40, rotation: 90 };
  const doc = { layers: [{ type: "group", id: "group", transform, children: [child] }] };
  assert.deepEqual(activityBox(doc, "shape"), { x: 140, y: 45, width: 20, height: 10, angle: 120 });
  transform.flipHorizontal = true;
  assert.deepEqual(activityBox(doc, "shape"), { x: 140, y: 85, width: 20, height: 10, angle: 60 });
  assert.equal(activityBox(doc, "gone"), null);
  assert.equal(child.transform.x, 10);
});

const edit = {
  project: "poster",
  projectName: "Summer poster",
  transaction: "step-1",
  version: 1,
  actor: { kind: "agent", detail: "Studio client" },
  source: "mcp",
  kind: "applied",
  operation: "create",
  recordedAt: 123000,
  layerId: "caption",
  layerName: "Headline",
  canFocus: true,
  canUndo: true,
};

function render(scope, { agents = [], project = [], workspace = [] }) {
  setActivity({ agents: [], polling: false, project, workspace });
  setActivityAgents(agents);
  return renderToStaticMarkup(createElement(MantineProvider, { withCssVariables: false, withGlobalClasses: false },
    createElement(ActivityView, { scope })));
}

function button(html, name) {
  const found = [...html.matchAll(/<button\b[^>]*>/g)].find(([tag]) => tag.includes(name));
  assert.ok(found, `missing ${name} button`);
  return found[0];
}

test("the project feed shows named agents, tools, edit details and actions for a current step", () => {
  const html = render("project", {
    agents: [{ name: "One" }, { name: "Two", tool: "apply_operations" }],
    project: [edit],
    workspace: [{ ...edit, project: "unrelated" }],
  });
  assert.match(html, /2 AI agents connected/);
  assert.match(html, /One.*Two.*apply_operations/);
  assert.match(html, /data-actor="agent".*Studio client.*1970-01-01T00:02:03.000Z.*Created a layer/);
  assert.doesNotMatch(html, /unrelated|Summer poster/);
  assert.match(button(html, "activity-focus"), /Select layer Headline/);
  assert.doesNotMatch(button(html, "activity-undo"), /disabled/);
});

test("the workspace feed distinguishes a person, a CLI call and an earlier agent edit", () => {
  const html = render("workspace", { workspace: [
    { ...edit, transaction: "step-3", actor: { kind: "human" }, source: "http", operation: "move" },
    { ...edit, transaction: "step-2", actor: { kind: "human" }, source: "cli", operation: "delete" },
    { ...edit, canUndo: false, canFocus: false, kind: "batchApplied" },
  ] });
  assert.match(html, />You<.*Summer poster.*Moved a layer.*>CLI<.*Deleted a layer.*>AI<.*Applied a group of changes/);
  assert.equal(html.match(/activity-undo/g)?.length, 1);
  assert.match(button(html, "activity-undo"), /disabled/);
  assert.match(button(html, "activity-undo"), /aria-describedby=/);
  assert.match(html, /There are later changes/);
  assert.match(button(html.slice(html.indexOf('data-transaction="step-1"')), "activity-focus"), /disabled/);
});

test("undo, redo and unknown operations have safe labels and cannot invoke agent undo", () => {
  const html = render("project", { project: [
    { ...edit, transaction: "third", kind: "redone" },
    { ...edit, transaction: "second", kind: "undone" },
    { ...edit, actor: { kind: "script", detail: "<img src=broken>" }, operation: "constructor", recordedAt: Infinity },
  ] });
  assert.match(html, /Redid a change.*Undid a change.*Script.*&lt;img src=broken&gt;.*Changed the document/);
  assert.doesNotMatch(html, /activity-undo|<img|Invalid Date/);
});

test("the CLI transport preserves the recorded agent and the server's undo limits", () => {
  const html = render("project", { project: [{ ...edit, source: "cli" }] });
  assert.match(html, />CLI<.*>AI<.*Studio client/);
  assert.doesNotMatch(button(html, "activity-undo"), /disabled/);
  const legacy = render("project", { project: [{ ...edit, canUndo: undefined }] });
  assert.match(button(legacy, "activity-undo"), /disabled/);
  assert.match(legacy, /cannot verify the latest agent step/);
});
