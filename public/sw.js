/**
 * Small offline cache. Learners may have patchy or paid data, so the app should
 * open without a connection. Pages come from the network first, so scores stay
 * fresh, and from the cache when the network fails.
 */
const CACHE = 'quest-v1';

const PAGES = [
  '/',
  '/plan',
  '/how-it-works',
  '/skills/academics',
  '/skills/career-skills',
  '/skills/life-skills',
  '/skills/entrepreneurship',
];

const STATIC_PATH = '/_next/static/';

/** Saves a page with the scripts and styles it needs. */
async function savePage(cache, url) {
  const response = await fetch(url, { cache: 'reload' });
  if (!response.ok) throw new Error(`Could not cache ${url}`);

  const html = await response.clone().text();
  const assets = new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) ?? []);

  await cache.put(url, response);
  await Promise.allSettled([...assets].map((asset) => cache.add(asset)));
}

async function cacheFirst(request) {
  const cached = await caches.match(request, { ignoreVary: true });
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached =
      (await caches.match(request, { ignoreSearch: true, ignoreVary: true })) ??
      (await caches.match('/', { ignoreVary: true }));
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all(PAGES.map((url) => savePage(cache, url))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (url.pathname.startsWith(STATIC_PATH)) {
    event.respondWith(cacheFirst(request));
  } else if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
  }
  // In-app navigation data is left alone. When it fails, Next.js loads the full
  // page instead, and that request is handled above.
});
