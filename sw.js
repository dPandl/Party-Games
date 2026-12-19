// Der Platzhalter 1.0.3-mxuyxrcxupms wird beim Build (vite.config.ts) durch Version + Build-Kennung ersetzt,
// sodass jeder Build einen eigenen Cache-Namen bekommt. Fehlt der Platzhalter, bricht der Build ab.
const CACHE_PREFIX = 'party-game-cache-';
const CACHE_NAME = CACHE_PREFIX + '1.0.3-mxuyxrcxupms';

const BASE = '/Party-Games/';
const ENTRY_HTML = BASE + 'index.html';
const ENTRY_JS = BASE + 'assets/index.js';

// Kern-Dateien, die für die Offline-Funktionalität zwischengespeichert werden MÜSSEN.
const APP_SHELL_URLS = [
  BASE,
  ENTRY_HTML,
  ENTRY_JS,
  BASE + 'manifest.json',
  BASE + 'icons/icon-any.svg',
  BASE + 'icons/icon-maskable.svg',
  BASE + 'audio/bomb_squad_music.ogg',
  BASE + 'fonts/Nunito-VariableFont.woff2',
  BASE + 'vendor/tailwindcss-3.4.17.js', // Tailwind lokal statt vom CDN, sonst fehlt das Design offline
];

const NETWORK_TIMEOUT_MS = 3000; // danach wird die gespeicherte Fassung gezeigt
const ENTRY_JS_TIMEOUT_MS = 8000; // index.js darf länger brauchen, wenn index.html frisch vom Netz kam (kein Mischzustand)
const CACHE_MODE_WINDOW_MS = 60000;
const MATCH = { ignoreVary: true };

// --- Installieren: App Shell am HTTP-Cache vorbei laden, nur vollständige Antworten speichern ---
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      await Promise.all(APP_SHELL_URLS.map(async url => {
        const response = await fetch(new Request(url, { cache: 'reload' }));
        if (response.status !== 200) {
          throw new Error('Unerwarteter Status ' + response.status + ' für ' + url);
        }
        await cache.put(url, response);
      }));
    } catch (error) {
      // Unvollständiger Vorab-Cache: Installation scheitern lassen, der bisherige Worker bleibt aktiv.
      console.error('[ServiceWorker] Failed to cache app shell:', error);
      await caches.delete(CACHE_NAME);
      throw error;
    }
    await self.skipWaiting();
  })());
});

// --- Aktivieren: nur eigene, alte Caches löschen (auf der Domain liegen weitere Seiten) ---
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
        .map(name => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

// --- Hilfen ---
// index.html und index.js werden nur gemeinsam gespeichert, damit im Cache nie zwei verschiedene Versionen landen.
const pair = { html: null, js: null };
let navSource = null; // 'network' oder 'cache': woher die zuletzt geladene index.html kam
let navTime = 0;

const isHtmlKey = key => key === BASE || key === ENTRY_HTML;

async function store(key, response) {
  const cache = await caches.open(CACHE_NAME);
  if (isHtmlKey(key)) {
    pair.html = response.clone();
  } else if (key === ENTRY_JS) {
    pair.js = response.clone();
  } else {
    await cache.put(key, response.clone());
    return;
  }
  if (pair.html && pair.js) {
    const { html, js } = pair;
    pair.html = null;
    pair.js = null;
    await Promise.all([
      cache.put(BASE, html.clone()),
      cache.put(ENTRY_HTML, html.clone()),
      cache.put(ENTRY_JS, js.clone()),
    ]);
  }
}

// Umgeleitete Antworten dürfen nicht an eine Navigation zurückgegeben werden.
async function cleanRedirect(response) {
  if (!response.redirected) return response;
  return new Response(await response.blob(), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

// Netzwerk zuerst (am HTTP-Cache vorbei), bei Offline/Fehlerantwort/Zeitüberschreitung die gespeicherte Fassung.
async function networkFirst(event, request, key, { navigation = false, timeoutMs = NETWORK_TIMEOUT_MS, preferCache = false } = {}) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(key, MATCH);

  const network = (async () => {
    const fresh = navigation
      ? await fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' })
      : await fetch(request, { cache: 'no-cache' });
    if (fresh.status === 200) {
      try { await store(key, fresh); } catch (e) { console.warn('[ServiceWorker] Speichern fehlgeschlagen:', e); }
    }
    return fresh;
  })().then(response => ({ response }), error => ({ error }));
  event.waitUntil(network); // Aktualisierung auch dann zu Ende führen, wenn schon die gespeicherte Fassung gezeigt wurde

  let result;
  let timedOut = false;
  if (cached && preferCache) {
    timedOut = true;
  } else if (cached) {
    let timer;
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), timeoutMs); });
    result = await Promise.race([network, timeout]);
    clearTimeout(timer);
    timedOut = result === null;
  } else {
    result = await network; // ohne gespeicherte Fassung weiter auf das Netz warten
  }

  if (!timedOut && result.response && result.response.status === 200) {
    if (navigation) { navSource = 'network'; navTime = Date.now(); }
    return navigation ? cleanRedirect(result.response) : result.response;
  }
  if (cached) {
    if (navigation) { navSource = 'cache'; navTime = Date.now(); }
    return cached;
  }
  if (result.response) return result.response; // Fehlerantwort ohne gespeicherte Fassung durchreichen
  return Response.error();
}

// Cache zuerst (Schrift, Audio, Icons). Range-Anfragen (Audio) werden aus der gespeicherten Datei beantwortet.
async function cacheFirst(request, key) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(key, MATCH);
  if (cached) {
    const range = request.headers.get('range');
    return range ? rangeResponse(cached, range) : cached;
  }
  const response = await fetch(request);
  if (response.status === 200 && !request.headers.has('range')) {
    await cache.put(key, response.clone());
  }
  return response;
}

async function rangeResponse(cached, rangeHeader) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match || (match[1] === '' && match[2] === '')) return cached;
  const blob = await cached.clone().blob();
  const size = blob.size;
  let start;
  let end;
  if (match[1] === '') {
    start = Math.max(0, size - Number(match[2]));
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
    },
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  const path = url.pathname;

  // Seite (index.html): Netzwerk zuerst. Alle Seitenaufrufe zeigen dieselbe App.
  if (request.mode === 'navigate' || path === BASE || path === ENTRY_HTML) {
    pair.html = null;
    pair.js = null;
    event.respondWith(networkFirst(event, request, BASE, { navigation: true }));
    return;
  }

  // Eigene App-Dateien ohne festen Inhalt: Netzwerk zuerst.
  if (path.startsWith(BASE + 'assets/') || path.startsWith(BASE + 'vendor/') || path === BASE + 'manifest.json') {
    const cacheMode = navSource === 'cache' && Date.now() - navTime < CACHE_MODE_WINDOW_MS;
    const networkMode = navSource === 'network' && Date.now() - navTime < CACHE_MODE_WINDOW_MS;
    event.respondWith(networkFirst(event, request, path, {
      // Kam index.html aus dem Cache, passen nur die gespeicherten Dateien dazu.
      preferCache: cacheMode,
      timeoutMs: path === ENTRY_JS && networkMode ? ENTRY_JS_TIMEOUT_MS : NETWORK_TIMEOUT_MS,
    }));
    return;
  }

  // Schrift, Audio, Icons: Cache zuerst.
  event.respondWith(cacheFirst(request, path));
});
