/* robotlouay — تخزين للعمل دون إنترنت: الصفحات أولاً من الشبكة، والملفات الثابتة من الذاكرة */
var C="rl-v6";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["/38/","/38/arduino/","/38/platform/platform.js?v=6","/38/platform/platform.css?v=6","/38/platform/theme.css?v=6","/38/games/","/38/tools/","/38/events/"]).catch(function(){})}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(/\.mp4$/.test(u.pathname))return;
 var html=r.mode==="navigate"||/\.json$/.test(u.pathname);
 if(html){e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("/38/")})}));return}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})}));
});
