const CACHE='bali-trans-admin-shell-v4';
const FILES=['./','./index.html','./admin.css','./admin.js','./icon.svg','./manifest.webmanifest'];
const CACHE_PATHS=new Set(FILES.map(file=>new URL(file,self.registration.scope).pathname));

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(
      keys.filter(key=>key.startsWith('bali-trans-admin-shell-')&&key!==CACHE)
        .map(key=>caches.delete(key))
    )).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;

  const url=new URL(request.url);
  // API responses and page navigations must always reach the server.
  // In particular, never replay a cached 401 from /api/v1/admin/me.
  if(url.origin!==self.location.origin ||
     url.pathname.startsWith('/api/') ||
     request.mode==='navigate' ||
     !CACHE_PATHS.has(url.pathname)) return;

  event.respondWith(
    caches.match(request).then(cached=>{
      if(cached) return cached;
      return fetch(request).then(response=>{
        if(response.ok&&response.type==='basic'){
          caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
        }
        return response;
      }).catch(()=>cached);
    })
  );
});
