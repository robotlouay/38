/* robotlouay — كاشف القطع بالكاميرا (TensorFlow.js داخل الهاتف) */
(function(){
var MODEL="https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_0.50_224/model.json";
var VER="scan-v1";
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
var M=$("#scM"),V=$("#scV"),R=$("#scR"),feat=null,REF=null,LIST=null,stream=null;
function msg(t){M.textContent=t}
/* IndexedDB لتخزين بصمات الصور المرجعية */
function idb(){return new Promise(function(res,rej){var r=indexedDB.open("robotlouay-scan",1);r.onupgradeneeded=function(){r.result.createObjectStore("e")};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function iget(k){return idb().then(function(db){return new Promise(function(res){var t=db.transaction("e").objectStore("e").get(k);t.onsuccess=function(){res(t.result||null)};t.onerror=function(){res(null)}})}).catch(function(){return null})}
function iput(k,v){return idb().then(function(db){db.transaction("e","readwrite").objectStore("e").put(v,k)}).catch(function(){})}
function img(src){return new Promise(function(res,rej){var i=new Image();i.crossOrigin="anonymous";i.onload=function(){res(i)};i.onerror=rej;i.src=src})}
function embed(el,crop,flip){return tf.tidy(function(){var t=tf.browser.fromPixels(el).toFloat();var h=t.shape[0],w=t.shape[1],s=Math.min(h,w)*(crop||1),y=Math.round((h-s)/2),x=Math.round((w-s)/2);
 t=t.slice([y,x,0],[Math.round(s),Math.round(s),3]);if(flip)t=t.reverse(1);t=tf.image.resizeBilinear(t,[224,224]).div(127.5).sub(1).expandDims(0);
 var e=feat.predict(t).flatten();return e.div(e.norm())})}
function prepare(){if(feat&&REF)return Promise.resolve();msg("… نحمّل الذكاء الاصطناعي (مرة واحدة)");
 return load("/38/platform/tf/tf.min.js").then(function(){return Promise.all([tf.loadLayersModel(MODEL),fetch("/38/platform/data/scan.json").then(function(r){return r.json()})])}).then(function(a){
  var m=a[0];LIST=a[1];var l=m.getLayer("global_average_pooling2d_1");feat=tf.model({inputs:m.inputs,outputs:l.output});
  return iget(VER).then(function(cache){if(cache&&cache.n===LIST.length){REF=cache.v.map(function(x){return Float32Array.from(x)});return}
   REF=[];var i=0;function next(){if(i>=LIST.length){iput(VER,{n:LIST.length,v:REF.map(function(x){return Array.from(x)})});return Promise.resolve()}
    var it=LIST[i++];msg("… نتعلّم القطع "+i+"/"+LIST.length);
    return img("/38/platform/ph/"+it.k+".webp").then(function(im){var vs=[embed(im,1),embed(im,.8),embed(im,1,true),embed(im,.65)];var avg=tf.tidy(function(){var s=tf.stack(vs).mean(0);return s.div(s.norm())});REF.push(avg.dataSync().slice());vs.forEach(function(v){v.dispose()});avg.dispose()}).catch(function(){REF.push(new Float32Array(512))}).then(function(){return new Promise(function(r){setTimeout(r,0)})}).then(next)}
   return next()})})}
function identify(el){var q=embed(el,.72),qv=q.dataSync();q.dispose();
 var sc=REF.map(function(r,i){var s=0;for(var j=0;j<r.length;j++)s+=r[j]*qv[j];return [s,i]}).sort(function(a,b){return b[0]-a[0]}).slice(0,3);
 var top=sc[0][0];
 R.innerHTML=(top<.45?'<div class="sc-load">🤔 لست متأكداً… قرّب الكاميرا من القطعة وحاول على خلفية فاتحة.</div>':'')+sc.map(function(x,k){var it=LIST[x[1]],p=Math.max(5,Math.min(99,Math.round((x[0]-.2)/.6*100)));
  return '<div class="sc-r'+(k===0&&top>=.45?" best":"")+'"><img src="/38/platform/ph/'+it.k+'.webp" alt=""><div style="flex:1"><b>'+(k===0?"🎯 ":"")+esc(it.n)+'</b><div class="sc-bar"><i style="width:'+p+'%"></i></div><small>'+(k===0?"أقرب تطابق":"احتمال آخر")+' · '+p+'%</small><div>'+
  it.a.map(function(a){return '<a class="bk" href="/38/arduino/c/'+a.id+'/">📘 «أساسيات الأردوينو» ص '+a.pg+'</a>'}).join("")+
  it.p.slice(0,4).map(function(p){return '<a class="pj" href="/38/p/'+p.id+'/">📕 مشروع '+(+p.id)+' ص '+(p.pg||"")+'</a>'}).join("")+'</div></div></div>'}).join("");
 if(top>=.45){if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}if(window.RL&&RL.say)RL.say("🎯 "+LIST[sc[0][1]].n)}
 R.scrollIntoView({behavior:"smooth",block:"start"})}
function startCam(){return prepare().then(function(){if(stream)return;return navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280}},audio:false}).then(function(s){stream=s;V.srcObject=s;return V.play()}).then(function(){msg("ضع القطعة داخل الإطار ثم اضغط «تعرّف»");$("#scGo").textContent="🎯 تعرّف"})})}
$("#scGo").onclick=function(){var b=this;b.disabled=true;(stream?prepare().then(function(){identify(V)}):startCam()).catch(function(e){msg(String(e&&e.name)==="NotAllowedError"?"اسمح للموقع باستعمال الكاميرا، أو استعمل زرّ «صورة»":"تعذّر تشغيل الكاميرا — استعمل زرّ «صورة»");console.warn(e)}).then(function(){b.disabled=false})};
$("#scF").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var u=URL.createObjectURL(f);prepare().then(function(){return img(u)}).then(function(im){var c=$("#scCam");var old=c.querySelector(".sc-shot");if(old)old.remove();im.className="sc-shot";V.style.display="none";c.insertBefore(im,c.firstChild);msg("");identify(im)}).catch(function(e){msg("تعذّر تحليل الصورة");console.warn(e)})};
})();
