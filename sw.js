const CACHE_NAME = 'bussim-v2-five-pass-v20';
const SHELL = ['./','./index.html','./styles.css','./game.js','./manifest.json','./icon.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  const isPage=request.mode==='navigate';
  const isAppAsset=/\.(?:html|css|js|json|svg)$/.test(url.pathname);
  if(isPage||isAppAsset){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request,{cache:'no-store'});
        if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone());}
        return response;
      }catch(error){
        const cached=await caches.match(request);
        if(cached)return cached;
        if(isPage){const fallback=await caches.match('./index.html');if(fallback)return fallback;}
        return Response.error();
      }
    })());
  }else{
    event.respondWith((async()=>{
      const cached=await caches.match(request);if(cached)return cached;
      try{const response=await fetch(request);if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone());}return response;}
      catch(error){return Response.error();}
    })());
  }
});
