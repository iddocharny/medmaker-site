self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),base=new URL('v/',self.registration.scope).href;if(!u.href.startsWith(base))return;u.search=u.hash='';let h=u.href;if(h.endsWith('/'))h+='index.html';
e.respondWith((async()=>{const c=await caches.open('mm-studio'),r=await c.match(h);return r||Response.redirect(self.registration.scope,302)})())});
