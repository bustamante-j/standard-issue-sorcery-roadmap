"use strict";
// Each GitHub Pages project gets a separate cache prefix scoped to its directory.
const ROOT = new URL("./", self.location.href);
const PREFIX = "sis-roadmap-" + ROOT.pathname + "-";
const CACHE = PREFIX + "v2";
const SHELL = [
  "./", "./index.html", "./manifest.webmanifest", "./progress.json",
  "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"
].map(path => new URL(path, ROOT).href);
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if(request.method !== "GET" || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  if(url.href === new URL("./progress.json", ROOT).href) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: "no-store"});
        if (response.ok) {
          const data = await response.clone().json();
          if (data?.schema === 1 && data.milestones && Array.isArray(data.changelog)) {
            await cache.put(request, response.clone());
            return response;
          }
        }
      } catch {}
      const saved = await cache.match(request);
      if (!saved) return new Response(null, {status: 503});
      return new Response(saved.body, {headers: {
        "Content-Type": "application/json", "X-Roadmap-Offline": "1"
      }});
    })());
    return;
  }
  if(request.mode === "navigate") {
    // Try current content online and retain a fallback for offline launches.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if(response.ok) {
          await cache.put(new URL("./index.html", ROOT).href, response.clone());
          return response;
        }
        return (await cache.match(new URL("./index.html", ROOT).href)) || response;
      } catch(error) {
        return (await cache.match(new URL("./index.html", ROOT).href)) ||
          new Response("The roadmap needs one successful online visit before it can open offline.", {status:503, headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
    return;
  }
  if(SHELL.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if(cached) return cached;
      const response = await fetch(request);
      if(response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});
