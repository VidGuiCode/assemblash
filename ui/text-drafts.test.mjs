import test from "node:test";
import assert from "node:assert/strict";
import { TextDrafts } from "./.test-dist/text-drafts.js";

const target = { project: "book", root: "first", document: "page", layer: "title" };

function tab() {
  const items = new Map();
  return () => ({
    getItem: key => items.get(key),
    setItem: (key, value) => items.set(key, value),
    removeItem: key => items.delete(key),
  });
}

test("a pending save and the next editor have independent drafts", () => {
  const drafts = new TextDrafts();
  const first = drafts.start(target, "before");
  first.text = "first";
  first.pending = true;
  assert.equal(drafts.latest(target), undefined);
  const second = drafts.start(target, "before");
  second.text = "second";
  first.pending = false;
  assert.equal(drafts.latest(target), second);
  drafts.remove(second);
  assert.equal(drafts.latest(target), first);
  assert.equal(first.confirm, true);
});

test("a reload preserves pending text only for the renamed project, root, page and layer", () => {
  const storage = tab();
  const drafts = new TextDrafts();
  const draft = drafts.start(target, "before");
  draft.text = "a\nb";
  draft.pending = true;
  drafts.rename("book", "new");
  assert.ok(drafts.save(storage));
  const recovered = new TextDrafts();
  recovered.restore(storage);
  const renamed = { ...target, project: "new" };
  for (const key of Object.keys(renamed)) assert.equal(recovered.latest({ ...renamed, [key]: "other" }), undefined);
  assert.equal(recovered.latest(target), undefined);
  assert.deepEqual(recovered.latest(renamed), { ...renamed, text: "a\nb", from: "a\nb", pending: false, confirm: true });
  assert.deepEqual(recovered.takeReminders("new", "another root"), []);
  assert.deepEqual(recovered.takeReminders("new", target.root), [recovered.latest(renamed)]);
  assert.deepEqual(recovered.takeReminders("new", target.root), []);
  assert.equal(recovered.latest(renamed).text, "a\nb");
  const again = new TextDrafts();
  again.restore(storage);
  assert.equal(again.latest(renamed), undefined);
  recovered.forget("new");
  assert.equal(recovered.latest(renamed), undefined);
});

test("unavailable or corrupt tab storage leaves in-memory drafts intact", () => {
  const drafts = new TextDrafts();
  const blocked = () => { throw new Error("disabled"); };
  assert.ok(drafts.save(blocked));
  const original = drafts.start(target, "before");
  assert.equal(drafts.save(blocked), false);
  drafts.restore(blocked);
  drafts.restore(() => ({ getItem: () => "{", removeItem() {} }));
  assert.equal(drafts.latest(target), original);
});
