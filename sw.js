var CACHE="cropquiz-pwa-v1";
var ASSETS=["./","index.html","questions.json","media.js","manifest.json","icon.svg","sw.js"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate",function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch",function(e){
if(e.request.method!=="GET") return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){ return r || fetch(e.request); }));
});
