// 2026-12-04 08:30
var CACHE='desk-'+"2026-12-04 08:30";
var PAGES=["/","/clients","/indices","/flows","/sectors","/analysis","/rates","/calendar","/news","/telegram"];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){
  return Promise.all(PAGES.map(function(p){return c.add(new Request(p,{cache:'no-cache'})).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname==='/snap/live.json'||u.pathname==='/sw.js')return;
  var fixed=u.pathname.indexOf('/_next/static/')===0;
  e.respondWith(caches.open(CACHE).then(function(c){
    if(fixed)return c.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res.ok)c.put(r,res.clone());return res})});
    return fetch(r).then(function(res){if(res.ok)c.put(r,res.clone());return res}).catch(function(){
      return c.match(r).then(function(hit){return hit||(r.mode==='navigate'?c.match('/'):null)})
        .then(function(hit){return hit||Response.error()})})}))});
