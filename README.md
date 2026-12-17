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

Progress lives in browser localStorage on the current device and website origin. It does not automatically sync across devices. Use **Progress data → Export progress** on one device and **Import progress** on another. If you used the old portable HTML roadmap, export the old progress first and import that JSON into the hosted app. Publishing the app does not upload your local progress. Do not commit a progress export to the public repository.

## Local development

Open the root directly for basic offline HTML viewing (install and service worker unavailable on file://), or use a local web server on localhost to test the PWA. With Python installed, run `python -m http.server 8000` from this folder and open http://localhost:8000. Test online, then disconnect and reload. GitHub Pages provides HTTPS in production.

When changing cached icons or assets, increment the CACHE version in sw.js. The HTML is fetched network-first and retained offline on successful navigation.
