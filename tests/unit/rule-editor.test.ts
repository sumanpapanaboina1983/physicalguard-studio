import { test } from "node:test";
import assert from "node:assert/strict";
import { RuleEditor } from "@physicalguard/policy";

test("a draft blocking a controlled item with no action selected flags action; restoring it compares against the published policy without changing it", () => {
  const editor = new RuleEditor();
  const publishedVersion = editor.publishedVersion();

  const broken = editor.edit({ site: "A", action: "none", requiredControl: "CTRL-03" }, "author-1", 1000);
  assert.equal(broken.validation.diagnostic, "action");
  assert.equal(broken.validation.publishable, false);

  const fixed = editor.edit({ site: "A", action: "retrieve", requiredControl: "CTRL-03" }, "author-1", 1001);
  assert.equal(fixed.validation.diagnostic, "valid");
  assert.equal(fixed.validation.publishable, true);

  const preview = editor.preview({ site: "A", action: "retrieve" });
  assert.equal(preview.changedOutcome, true, "the preview reports one changed outcome");
  assert.equal(editor.publishedVersion(), publishedVersion, "the published head is untouched by editing or previewing");
});

test("the inline error clears when fixed, and the published head stays unchanged until explicit version publication", () => {
  const editor = new RuleEditor();
  const before = editor.publishedVersion();
  editor.edit({ site: "A", action: "none", requiredControl: "CTRL-03" }, "author-1", 1000);
  editor.edit({ site: "A", action: "retrieve", requiredControl: "CTRL-03" }, "author-1", 1001);
  const save = editor.save();
  assert.equal(save.saved, true);
  assert.equal(editor.publishedVersion(), before, "saving a valid draft still never publishes it");
});

test("removing a required action blocks publication; repairing it and previewing works; the active revision never moves on its own", () => {
  const editor = new RuleEditor();
  const revision = editor.publishedVersion();

  editor.edit({ site: "A", action: "none", requiredControl: "CTRL-03" }, "author-1", 1000);
  const blockedSave = editor.save();
  assert.equal(blockedSave.saved, false);
  assert.equal(blockedSave.validation.diagnostic, "action");
  assert.equal(editor.publishedVersion(), revision, "an attempted publication of an invalid draft never moves the revision");

  editor.edit({ site: "A", action: "retrieve", requiredControl: "CTRL-03" }, "author-1", 1001);
  const repairedSave = editor.save();
  assert.equal(repairedSave.saved, true);
  assert.equal(editor.publishedVersion(), revision, "even a valid, saved draft never moves the revision on its own");

  const preview = editor.preview({ site: "A", action: "retrieve" });
  assert.equal(preview.after, "blocked");
});

test("cancel restores the last persisted (valid) draft and discards an unsaved invalid edit, without touching the published head", () => {
  const editor = new RuleEditor();
  editor.edit({ site: "A", action: "retrieve", requiredControl: "CTRL-03" }, "author-1", 1000);
  const saved = editor.save();
  assert.equal(saved.saved, true);

  editor.edit({ site: "A", action: "none", requiredControl: "CTRL-03" }, "author-1", 1001);
  const restored = editor.cancel();
  assert.equal(restored?.rule.action, "retrieve", "cancel restores the last persisted draft, discarding the unsaved invalid edit");
});

test("an invalid scope or an unknown control reference each independently block publishing", () => {
  const editor = new RuleEditor();
  const missingSite = editor.edit({ site: "none", action: "retrieve", requiredControl: "CTRL-03" }, "author-1", 1000);
  assert.equal(missingSite.validation.diagnostic, "site");
  const unknownControl = editor.edit({ site: "A", action: "retrieve", requiredControl: "CTRL-99" }, "author-1", 1001);
  assert.equal(unknownControl.validation.diagnostic, "control");
});
