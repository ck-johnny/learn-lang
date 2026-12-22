# learn-lang regression guide

## Scope and ownership

The [study app](README.md) maps text and settings through [the reader](src/main.ts) and [storage](src/data/storage.ts). TypeScript emits modules into dist. [Static copying](scripts/copy-static.mjs) supplies shell files. Compare the worker’s install list with clean build output.

## Regression checks

Use [the change workflow](AGENTS.md) before editing. Start with the affected IDs and trace adjacent consumers. These scenarios cover priority risks. Follow the linked requirements for the full behavior.

| ID | Behavior to preserve | Regression check | Evidence |
| --- | --- | --- | --- |
| LANG1 | Selecting another line replaces active speech and uses the selected language and rate. | Paste two lines, switch mid-utterance, change speed and test the missing-voice fallback. | [Reader](src/main.ts) and [languages](src/data/languages.ts) |
| LANG2 | Saved text and preferences survive a restart. Missing or malformed settings use defaults. | Round-trip a synthetic paragraph. Load invalid JSON and partial preferences, then verify the default speed, language and theme. | [Settings tests](tests/settings.test.mjs) |
| LANG3 | Offline installation requires every precached asset to exist under the deployed scope. | Build from a clean directory, validate the entire install list, then reopen offline after a successful install. Check sibling caches after activation. | [Worker](public/sw.js) and [install probe](tests/precache.mjs) |

## Verification

See the [open offline issues and reproduction steps](TODO.md).

Source baseline at `39ee381`. The build and both settings tests passed. LANG3 fails because the worker lists data/analysis.js but the build emits only languages.js and storage.js under data. Browser installation and playback are unverified. Record subsequent results by ID with revision, environment, commands, observed outcomes and remaining gaps. Recheck affected behavior after changes.

Run `npm run build`, `node --test tests/settings.test.mjs` and `node tests/precache.mjs` from the root. Check speech in a supported browser and the installed PWA separately.

## Decisions

The current worker also removes other cache names on activation. Preserve sibling caches as an explicit review case. Record changes to persistence and supported voices here. Keep IDs stable. Explain intentional changes, replacements and compatibility effects with the affected requirement.
