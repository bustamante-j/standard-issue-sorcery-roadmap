# Standard Issue Sorcery — Roadmap app

An installable, offline-capable Progressive Web App (PWA) built from the single-file roadmap. No build step, server-side software, database, or paid dependencies.

## Publish on GitHub Pages

1. Create a new public GitHub repository named `standard-issue-sorcery-roadmap`. **Public means the roadmap and its source are viewable by everyone.** Keep the repository private instead if you do not want to share the design.
2. Extract this ZIP. Upload the contents of the extracted `SIS-roadmap-app` folder to the repository root. Make sure `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, the `icons/` directory and this README are at the repository root.
3. Commit to the `main` branch.
4. Open Settings → Pages → Build and deployment. Select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
5. Wait for the Pages deployment to succeed. Use the actual URL shown in Settings → Pages, typically `https://YOUR_USERNAME.github.io/standard-issue-sorcery-roadmap/`.

## Install on desktop / mobile

Visit your hosted HTTPS URL while online. Allow the service worker to finish first-load caching.

- Windows / macOS / Linux (Chrome or Edge): use the **Install app** button or browser's install option.
- Android (Chrome or a compatible browser): tap Install app, or use the menu's Add to Home screen option.
- iPhone/iPad (Safari): Share → Add to Home Screen; choose Open as Web App if available, then Add.
- macOS Safari (compatible versions): File → Add to Dock.

The app runs in standalone mode with its own app icon. A PWA is not a separately compiled Windows .exe, Android .apk, or iOS .ipa. It does not require an app store.

## Progress and privacy

The default view shows the published progress.json on every device. Reload online for updates. Offline launches use cached data and show its date. The Personal checklist retains previous localStorage checkmarks. Import, export and reset apply to personal data only. Nothing in the browser writes to GitHub. Direct file opening supports the personal view only.

## Updating verified progress

1. Check the working tree and public origin. Prepare a plain-language summary after each increment. Never copy game code, private files, development logs, credentials or personal exports here.
2. In progress.json set updated (YYYY-MM-DD), version and phase. Prepend a changelog item with date, version, increment (for example P0.A) and summary. Keep global limitations and current bugs accurate.
3. Add an entry under milestones when work begins. Use the existing milestone ID. An omitted entry is ready or waiting according to prerequisites. A present entry is in progress until all tasks and acceptance checks pass. No duplicate status field is needed.
4. Use zero-based positions from the embedded DATA tasks and tests in index.html. For example, an initial entry is `"P0": {"tasks": [], "acceptance": {}, "limitations": []}`. Add 0 to tasks after the first entire task is done. For the first successfully verified test add key "0" to acceptance with a concise public description of the evidence. Leave failed or unrun checks absent. Remove invalidated evidence and identify regressions in limitations. Review affected dependencies.
5. Change milestone definitions only for approved design revisions. Preserve IDs and append items when possible. If reordering, migrate existing indices and personal backup mappings before publishing. Review every affected check against the revised wording.
6. Run `node verify.cjs` and preview online and offline. Verify checklist counts, dependencies, known issues, changelog and personal data isolation. Review only named roadmap changes. Show the proposed update to the director and wait for explicit approval before pushing to main. Confirm Pages deployment and compare the hosted progress file to the approved revision. If necessary prepare a revert for approval.

## Local development

Open the root directly for basic offline HTML viewing (install and service worker unavailable on file://), or use a local web server on localhost to test the PWA. With Python installed, run `py -m http.server 8000 --bind 127.0.0.1` from this folder and open http://localhost:8000. Test online, then disconnect and reload. GitHub Pages provides HTTPS in production.

When changing cached icons or assets, increment the CACHE version in sw.js. Progress-only revisions do not need a cache version change. The HTML is fetched network-first and retained offline on successful navigation.
