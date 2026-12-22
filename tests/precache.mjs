import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Simulate install under a subpath and resolve each request against the built site.
async function verifyShell() {
  const scope = "https://example.invalid/study/";
  const dist = new URL("../dist/", import.meta.url);
  const handlers = {};
  let installation;
  let assets;
  runInNewContext(readFileSync(new URL("sw.js", dist), "utf8"), {
    URL,
    self: {
      registration: { scope },
      addEventListener(name, callback) { handlers[name] = callback; },
      skipWaiting() {},
    },
    caches: { async open() { return { async addAll(urls) { assets = Array.from(urls); } }; } },
  });
  handlers.install({ waitUntil(task) { installation = task; } });
  assert.ok(installation);
  await installation;
  assert.ok(assets.includes(scope), "The landing page must be precached");
  for (const asset of assets) {
    assert.ok(asset.startsWith(scope), `Outside app scope: ${asset}`);
    const file = new URL(asset.slice(scope.length), dist);
    const target = file.pathname.endsWith("/") ? new URL("index.html", file) : file;
    assert.ok(statSync(target, { throwIfNoEntry: false })?.isFile(), `Missing precache file: ${target.pathname}`);
  }
}

await verifyShell();
console.log("LANG3 install assets exist in the build.");
