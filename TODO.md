# Offline support TODO

See [LANG3 in the regression guide](DEVELOPMENT.md#regression-checks) and the [service worker](public/sw.js).

- [ ] **Restore offline installation from a clean build.**

  The glossary was removed in `f584ed2`, but the install list still requests `./data/analysis.js`. The build omits that file, so a failed request can reject the entire `cache.addAll()` operation.

  Run `npm run build` in a fresh checkout with dependencies installed, then run `node tests/precache.mjs`. The probe currently fails on `dist/data/analysis.js`.

  Close this item when the probe passes for every listed URL, a fresh worker installs under the deployed path and the app reopens offline without a previous cache.

- [ ] **Preserve other apps’ caches during activation.**

  The activation handler deletes every cache on the origin except `lang-learn-shell-v21`. Another app served under a different path on the same origin can lose its offline files.

  In an isolated worker test, return `sibling-app-v9` from `caches.keys()`, invoke the registered `activate` handler and await its `waitUntil` promise. The handler currently calls `caches.delete("sibling-app-v9")`. Use disposable data only.

  Add a regression test with an obsolete cache owned by this app, the current cache and the sibling cache. Only the obsolete cache should be removed. Verify that the sibling’s contents survive. Reopen the installed lesson offline after the install issue above is resolved.
