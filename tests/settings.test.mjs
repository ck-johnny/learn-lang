import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from "../dist/data/storage.js";

function storage(t) {
  const values = new Map();
  globalThis.window = {
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  };
  t.after(() => { delete globalThis.window; });
  return values;
}

test("LANG2 retains the paragraph, selected voice settings and route", t => {
  storage(t);
  const settings = { ...DEFAULT_SETTINGS, paragraph: "Grüße\nHallo!", speed: 0.75,
    languageId: "en", theme: "dark", lastPath: "/reading" };
  saveSettings(settings);
  assert.deepEqual(loadSettings(), settings);
});

test("LANG2 missing, invalid and partial preferences recover independently", t => {
  const values = storage(t);
  assert.equal(loadSettings().languageId, "de");
  assert.equal(loadSettings().speed, 1);
  values.set("lang-learn-settings", "{");
  assert.deepEqual(loadSettings(), DEFAULT_SETTINGS);
  values.set("lang-learn-settings", JSON.stringify({ paragraph: "Guten Tag", speed: "oops", theme: 5 }));
  assert.deepEqual(loadSettings(), { ...DEFAULT_SETTINGS, paragraph: "Guten Tag" });
});
