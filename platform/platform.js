/* منصة robotlouay v3 — مفتاح الكتاب، تقدّم، اختبارات المحاور، شهادة، تطبيق هاتف. لا تغيّر أي رابط. */
(function(){
"use strict";
var V="7";
var STORE={ard:"https://fekra-shop-1.converty.shop/product/ktb-ssyt-l-rdwynw",b38:"https://fekra-shop-1.converty.shop/product/ktb-38-mshrwaa-fy-shhr",pack:"https://fekra-shop-1.converty.shop/product/bq-htrf-lrwbwtt-lmtkml-2-fy-1"};
var path=location.pathname, m, kind="other", itemId=null;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var book;
if(/\/38\/arduino(\/|$)/.test(path)){book="ard";
  if((m=path.match(/\/arduino\/c\/([^\/]+)\/?/))){itemId=m[1];kind="item"}
  else if(/\/arduino\/?(index\.html)?$/.test(path))kind="home";}
else if((m=path.match(/\/38\/p\/(\d+)\/?/))){book="38";itemId=("0"+parseInt(m[1],10)).slice(-2);kind="item"}
else if(/^\/38\/?(index\.html)?$/.test(path)){book="38";kind="home"}
else {book=lsGet("rl_lastbook","38");kind="page"}
if(kind==="other"&&document.querySelector('meta[http-equiv="refresh"]'))return;
if(kind!=="page")lsSet("rl_lastbook",book);
var B=book==="ard"?{
  name:"أساسيات الأردوينو",unit:"بطاقة",units:"البطاقات",chap:"المحور",chaps:"المحاور",home:"/38/arduino/",buy:STORE.ard,
  doneVerb:"فهمت هذه القطعة ✓",other:"38 مشروع في شهر",otherHome:"/38/",otherBuy:STORE.b38,
  otherPitch:"طبّق ما تعلّمته في 38 مشروعاً حقيقياً بالفيديو والكود."
}:{
  name:"38 مشروع في شهر",unit:"مشروع",units:"المشاريع",chap:"المستوى",chaps:"المستويات",home:"/38/",buy:STORE.b38,
  doneVerb:"أنجزت هذا المشروع ✓",other:"أساسيات الأردوينو",otherHome:"/38/arduino/",otherBuy:STORE.ard,
  otherPitch:"افهم كل قطعة قبل أن تبني: 55 بطاقة بالفيديو والصورة والكود."
};
var SK="rl_"+(book==="ard"?"ard":"38"), KK="rl_key_"+book;
var D=lsGet(SK,{}); D.done=D.done||{}; D.quiz=D.quiz||{}; D.days=D.days||[];
var today=new Date().toISOString().slice(0,10);
if(D.days.indexOf(today)<0){D.days.push(today);if(D.days.length>90)D.days=D.days.slice(-90)}
if(kind==="item")D.last={p:path,t:document.title.split(" — ")[0].split(" | ")[0]};
function save(){lsSet(SK,D)}save();
var DATA=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function $(s,r){return (r||document).querySelector(s)}

/* ===== CSS ===== */
if(!document.querySelector('link[href*="platform.css"]')){var css=el("link");css.rel="stylesheet";css.href="/38/platform/platform.css?v="+V;document.head.appendChild(css)}
document.body.classList.add("rl-app");

/* ===== تشفير ===== */
var subtle=window.crypto&&crypto.subtle;
function ub(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function bu(u){var s="";u=new Uint8Array(u);for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)}
function norm(s){return String(s).replace(/[ؗ-ًؚ-ْـ]/g,"").replace(/[إأآٱا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").toLowerCase().replace(/[^ء-يa-z0-9]/g,"")}
window.RLTry=function(q,ans,bk){q.bk=bk;return tryAnswer(q,ans)};
function tryAnswer(q,ans){
  var base=norm(ans); if(!base)return Promise.resolve(null);
  var vars=[base]; if(base.indexOf("ال")===0)vars.push(base.slice(2)); else vars.push("ال"+base);
  if(/^[وفب]/.test(base))vars.push(base.slice(1));
  var i=0;
  function next(){ if(i>=vars.length)return Promise.resolve(null); var v=vars[i++];
    return subtle.importKey("raw",new TextEncoder().encode(v),"PBKDF2",false,["deriveKey"]).then(function(km){
      return subtle.deriveKey({name:"PBKDF2",salt:ub(q.s),iterations:DATA.iter||120000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["unwrapKey","decrypt"])
    }).then(function(kek){return subtle.unwrapKey("raw",ub(q.k),kek,{name:"AES-GCM",iv:ub(q.i)},"AES-GCM",false,["decrypt"]).then(function(k){
      if(!q.t)return k;
      return subtle.decrypt({name:"AES-GCM",iv:ub(q.ti)},kek,ub(q.t)).then(function(b){lsSet("rl_own_"+(q.bk||book),new TextDecoder().decode(b));return k},function(){return k})})}).then(function(k){return k},function(){return next()})}
  return next();
}
function idb(){return new Promise(function(res,rej){var r=indexedDB.open("robotlouay",1);r.onupgradeneeded=function(){r.result.createObjectStore("k")};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function sessOk(){try{return sessionStorage.getItem("rl_sess")==="1"}catch(e){return false}}
function sessSet(){try{sessionStorage.setItem("rl_sess","1")}catch(e){}}
function keyGet(){if(!sessOk())return Promise.resolve(null);return idb().then(function(db){return new Promise(function(res){var t=db.transaction("k").objectStore("k").get(book);t.onsuccess=function(){if(t.result)return res(t.result);var u=db.transaction("k").objectStore("k").get(book==="ard"?"38":"ard");u.onsuccess=function(){res(u.result||null)};u.onerror=function(){res(null)}};t.onerror=function(){res(null)}})}).catch(function(){return null})}
function keyPut(k){return idb().then(function(db){return new Promise(function(res){var t=db.transaction("k","readwrite");t.objectStore("k").put(k,"ard");t.objectStore("k").put(k,"38");t.oncomplete=function(){res()};t.onerror=function(){res()}})}).catch(function(){})}
function keyDel(){return idb().then(function(db){db.transaction("k","readwrite").objectStore("k").delete("ard");db.transaction("k","readwrite").objectStore("k").delete("38")}).catch(function(){})}
function decryptPage(k,box){
  return subtle.decrypt({name:"AES-GCM",iv:ub(box.dataset.iv)},k,ub(box.dataset.ct)).then(function(buf){return new TextDecoder().decode(buf)})
}
function decAssets(k,root){
  Array.prototype.forEach.call(root.querySelectorAll("[data-enc]"),function(n){
    fetch(n.getAttribute("data-enc")).then(function(r){return r.arrayBuffer()}).then(function(b){
      var u=new Uint8Array(b);return subtle.decrypt({name:"AES-GCM",iv:u.slice(0,12)},k,u.slice(12))
    }).then(function(plain){var url=URL.createObjectURL(new Blob([plain],{type:n.getAttribute("data-mime")||""}));
      if(n.tagName==="A"){n.removeAttribute("download");n.href="#";n.onclick=function(e){e.preventDefault()};n.style.display="none"}else{n.src=url;if(n.tagName==="VIDEO")n.load()}
    }).catch(function(){})
  })
}

/* ===== شريط علوي ===== */
var rib=el("div","rl-ribbon",'<div class="rl-in"><a class="rl-brand" href="'+(book==="ard"?"/38/arduino/":"/38/")+'"><img src="/38/platform/louay.jpg" alt="" width="28" height="28">robotlouay</a><span class="rl-hide">📚 <b>معتمد من المكتبة الوطنية</b> · +400 قارئ</span><a class="rl-shop" href="'+STORE.pack+'" target="_blank" rel="noopener"><img src="/38/platform/fekra.png" alt="فكرة" height="20">الكتابان بـ 60 د.ت</a></div>');
document.body.insertBefore(rib,document.body.firstChild);

/* ===== تنبيه واحتفال ===== */
var toast=el("div","rl-toast");document.body.appendChild(toast);var tt;
function say(t,ms){toast.innerHTML=t;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("on")},ms||3200)}
function confetti(){var c=el("canvas","rl-conf");document.body.appendChild(c);var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=["#1800ad","#ea610e","#ffc90d","#13a5eb","#0a8f5a"];
 for(var i=0;i<150;i++)P.push({x:W/2,y:H/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-3,s:4+Math.random()*6,c:cols[i%5],r:Math.random()*6});
 var f=0;(function k(){x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});if(++f<110)requestAnimationFrame(k);else c.remove()})()}
if(navigator.vibrate){var vib=function(){try{navigator.vibrate(30)}catch(e){}}}else var vib=function(){};

/* ===== حسابات التقدّم ===== */
function total(){return DATA?DATA.items.length:(book==="ard"?55:38)}
function count(){return Object.keys(D.done).length}
function pct(){return Math.min(100,Math.round(count()*100/total()))}
function streak(){var s=0,d=Date.now();for(var i=0;i<90;i++){var k=new Date(d-i*864e5).toISOString().slice(0,10);if(D.days.indexOf(k)>=0)s++;else if(i>0)break}return s}
function points(){var p=count()*10+Object.keys(D.lab||{}).length*20;Object.keys(D.quiz).forEach(function(k){if(D.quiz[k].passed)p+=50});return p}
var LEVELS=[[0,"🌱","مبتدئ متحمّس"],[10,"🔧","صانع ناشئ"],[35,"⚙️","مهندس صغير"],[65,"🤖","خبير روبوتات"],[100,"🏆","مبتكر"]];
function level(){var p=pct(),L=LEVELS[0];LEVELS.forEach(function(l){if(p>=l[0])L=l});return L}
function nextLevel(){var p=pct();for(var i=0;i<LEVELS.length;i++)if(LEVELS[i][0]>p)return LEVELS[i];return null}
function chItems(ch){return DATA.items.filter(function(it){return String(it.ch)===String(ch)})}
function chDone(ch){return chItems(ch).filter(function(it){return D.done[it.id]}).length}
function quizzesPassed(){return DATA.chapters.filter(function(c){return D.quiz[c.id]&&D.quiz[c.id].passed}).length}
function canCert(){return DATA&&count()>=total()&&quizzesPassed()>=DATA.chapters.length}
function badges(){var c=count(),h=Math.ceil(total()/2),qp=DATA?quizzesPassed():0;return[
 ["🚀","أول خطوة",c>=1],["🔥","5 إنجازات",c>=5],["💡","10 إنجازات",c>=10],["📅","3 أيام متتالية",streak()>=3],
 ["🧠","أول اختبار",qp>=1],["⭐","نصف الطريق",c>=h],["🎯","كل الاختبارات",DATA&&qp>=DATA.chapters.length],["🏆","الكتاب كاملاً",c>=total()]]}
function hasKey(){return sessOk()&&!!(lsGet("rl_key_ard",null)||lsGet("rl_key_38",null))}
function isFree(id){return DATA&&DATA.free.indexOf(id)>=0}

/* ===== الشريط السفلي (تطبيق) ===== */
var IC={
 home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 game:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.5 2.5 0 0 1-4.3 1.2L15 15H9l-2 2.2A2.5 2.5 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7z"/><path d="M7 10v4M5 12h4M15.5 11.5h.01M18 13h.01"/></svg>',
 news:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>',
 tools:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z"/></svg>'};

var tab=el("nav","rl-tabs");tab.setAttribute("aria-label","تنقّل المنصة");
function drawTabs(){
 var here=function(p){return path===p||path===p+"index.html"};
 tab.innerHTML=
 '<a href="'+B.home+'"'+(kind==="home"?' class="on"':'')+'><span>'+IC.home+'</span>الرئيسية</a>'+
 '<a href="/38/games/"'+(here("/38/games/")?' class="on"':'')+'><span>'+IC.game+'</span>ألعاب</a>'+
 '<a href="/38/events/"'+(here("/38/events/")?' class="on"':'')+'><span>'+IC.news+'</span>الأحداث</a>'+
 '<a href="/38/tools/"'+(here("/38/tools/")?' class="on"':'')+'><span>'+IC.tools+'</span>أدوات</a>'+
 '<button type="button" id="rlMeTab"><span class="rl-ring" style="--p:'+pct()+'"><i>'+(pct()>=100?"🏆":pct())+'</i></span>تقدّمي</button>';
 $("#rlMeTab",tab).onclick=openPanel;
}
document.body.appendChild(tab);

/* ===== تذييل الحقوق ===== */
var foot=el("div","rl-legal",'© '+new Date().getFullYear()+' لؤي النصري — جميع الحقوق محفوظة. يُمنع نسخ المحتوى أو الفيديوهات أو إعادة نشرها. <a href="/38/legal/">شروط الاستعمال</a>');
document.body.appendChild(foot);

/* ===== النافذة ===== */
var modal=el("div","rl-modal");document.body.appendChild(modal);
modal.addEventListener("click",function(e){if(e.target===modal)closeModal()});
function closeModal(){modal.classList.remove("on");document.body.classList.remove("rl-noscroll")}
function showModal(html){modal.innerHTML='<div class="rl-card" role="dialog" aria-modal="true"><button class="rl-x" type="button" aria-label="إغلاق">✕</button>'+html+'</div>';modal.classList.add("on");document.body.classList.add("rl-noscroll");$(".rl-x",modal).onclick=closeModal;return $(".rl-card",modal)}

function openPanel(){
 if(!DATA){say("لحظة…");return}
 var L=level(),N=nextLevel(),c=count();
 var bd=badges().map(function(b){return '<div class="rl-bd'+(b[2]?" on":"")+'"><b>'+b[0]+'</b>'+b[1]+'</div>'}).join("");
 var chs=DATA.chapters.map(function(ch){var n=chItems(ch.id).length,d=chDone(ch.id),q=D.quiz[ch.id]||{};
  return '<div class="rl-ch"><div class="rl-ch-h"><span>'+ch.ic+' '+esc(ch.t)+'</span><small>'+d+'/'+n+'</small></div><div class="rl-bar sm"><i style="width:'+Math.round(d*100/Math.max(1,n))+'%"></i></div>'+
  '<button class="rl-qbtn'+(q.passed?" ok":"")+'" type="button" data-ch="'+ch.id+'">'+(q.passed?"✅ اختبار ناجح "+q.best+"%":(q.best!=null?"🔁 أعد الاختبار ("+q.best+"%)":"🧠 اختبار "+B.chap))+'</button></div>'}).join("");
 var certHtml='<h3 class="rl-h3">🎓 شهاداتك</h3><div id="rlCerts" class="rl-certs"><div class="rl-skel s"></div></div>';
 var card=showModal('<h2>تقدّمك في «'+B.name+'»</h2><div class="rl-small">'+c+' من '+total()+' · '+points()+' نقطة · 🔥 '+streak()+' يوم</div><div class="rl-bar"><i style="width:'+pct()+'%"></i></div>'+
  '<div class="rl-lvl"><span class="em">'+L[1]+'</span><div><b>مستواك: '+L[2]+'</b><div class="rl-small">'+(N?"التالي: "+N[1]+" "+N[2]+" عند "+N[0]+"%":"أعلى مستوى!")+'</div></div></div>'+
  certHtml+'<h3 class="rl-h3">'+B.chaps+' واختباراتها</h3><div class="rl-chs">'+chs+'</div><h3 class="rl-h3">شاراتك</h3><div class="rl-badges">'+bd+'</div>'+
  (D.last&&D.last.p!==path?'<div class="rl-row" style="margin-top:12px"><a class="rl-btn ghost" href="'+esc(D.last.p)+'">↩ أكمل من حيث توقّفت</a></div>':'')+
  installHtml()+'<p class="rl-small" style="margin-top:14px">تقدّمك محفوظ في هذا الجهاز.</p>');
 Array.prototype.forEach.call(card.querySelectorAll(".rl-qbtn"),function(b){b.onclick=function(){startQuiz(b.dataset.ch)}});
 drawCerts($("#rlCerts",card));
 bindInstall(card);
}

/* ===== اختبار المحور ===== */
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function startQuiz(ch){
 var bank=(DATA.quiz[ch]||[]);if(!bank.length){say("لا توجد أسئلة بعد");return}
 var qs=shuffle(bank).slice(0,8),i=0,score=0,chT=(DATA.chapters.filter(function(c){return String(c.id)===String(ch)})[0]||{}).t;
 var card=showModal('<div id="rlQ"></div>');
 function draw(){
  if(i>=qs.length){var p=Math.round(score*100/qs.length),pass=p>=70,q=D.quiz[ch]||{};
   q.best=Math.max(q.best||0,p);if(pass)q.passed=true;D.quiz[ch]=q;save();drawTabs();
   if(pass){confetti();vib()}
   $("#rlQ",card).innerHTML='<div class="rl-qend"><div class="rl-big">'+(pass?"🏆":"💪")+'</div><h2>'+p+'%</h2><p>'+(pass?"نجحت في اختبار «"+esc(chT)+"» +50 نقطة":"تحتاج 70% للنجاح. راجع "+B.units+" ثم أعد المحاولة")+'</p><div class="rl-row"><button class="rl-btn" type="button" id="rlAgain">🔁 اختبار جديد</button><button class="rl-btn ghost" type="button" id="rlBack">🏅 تقدّمي</button></div></div>';
   $("#rlAgain",card).onclick=function(){startQuiz(ch)};$("#rlBack",card).onclick=openPanel;return}
  var q=qs[i];
  $("#rlQ",card).innerHTML='<div class="rl-small">'+esc(chT)+' · سؤال '+(i+1)+' من '+qs.length+'</div><div class="rl-bar sm"><i style="width:'+Math.round(i*100/qs.length)+'%"></i></div><h3 class="rl-qq">'+esc(q.q)+'</h3><div class="rl-opts">'+q.o.map(function(o,k){return '<button type="button" data-k="'+k+'" dir="auto">'+esc(o)+'</button>'}).join("")+'</div>';
  Array.prototype.forEach.call(card.querySelectorAll(".rl-opts button"),function(b){b.onclick=function(){
   var k=+b.dataset.k,ok=k===q.a;if(ok){score++;vib()}
   Array.prototype.forEach.call(card.querySelectorAll(".rl-opts button"),function(x){x.disabled=true;if(+x.dataset.k===q.a)x.classList.add("ok")});
   if(!ok)b.classList.add("bad");setTimeout(function(){i++;draw()},ok?650:1300)}})
 }
 draw();
}

/* ===== الشهادات (4 مستويات) ===== */
var CERTS=[
 {n:1,t:"شهادة المتعلّم",bk:"ard",chs:null,req:"كل بطاقات «أساسيات الأردوينو» واختبارات محاورها"},
 {n:2,t:"شهادة الصانع",bk:"38",chs:["b","m"],req:"مشاريع المستويين المبتدئ والمتوسط واختباراتهما"},
 {n:3,t:"شهادة الاحتراف",bk:"38",chs:["a","e"],req:"مشاريع المستويين المتقدّم والمتطوّر واختباراتهما"},
 {n:4,t:"شهادة المبتكر",need:[1,2,3],req:"الشهادات الثلاث الأولى"}];
var DS={};function dataOf(b){if(b===book&&DATA)return Promise.resolve(DATA);return DS[b]?Promise.resolve(DS[b]):fetch("/38/platform/data/"+b+".json?v="+V).then(function(r){return r.json()}).then(function(d){return DS[b]=d})}
function stOf(b){return b===book?D:lsGet("rl_"+(b==="ard"?"ard":"38"),{done:{},quiz:{}})}
function certProg(c,d){var st=stOf(c.bk),done=st.done||{},qz=st.quiz||{};
 var chs=c.chs||d.chapters.map(function(x){return String(x.id)});
 var its=d.items.filter(function(it){return chs.indexOf(String(it.ch))>=0}),a=its.filter(function(it){return done[it.id]}).length,qp=chs.filter(function(ch){return(qz[ch]||{}).passed}).length;
 return{tot:its.length+chs.length,got:a+qp,left:its.length-a,ql:chs.length-qp}}
function certsState(){return Promise.all([dataOf("ard"),dataOf("38")]).then(function(ds){var M={ard:ds[0],"38":ds[1]},issued=lsGet("rl_certs",{}),out={};
 CERTS.forEach(function(c){if(c.need){var ok=c.need.every(function(k){return issued[k]});out[c.n]={c:c,ok:ok,issued:issued[c.n],pct:Math.round(c.need.filter(function(k){return issued[k]}).length*100/3),hint:ok?"":"أصدِر الشهادات 1 و2 و3 أولاً"};return}
  var p=certProg(c,M[c.bk]),ok=p.got>=p.tot;out[c.n]={c:c,ok:ok,issued:issued[c.n],pct:Math.round(p.got*100/p.tot),hint:ok?"":"بقي: "+(p.left>0?p.left+" عنصر · ":"")+(p.ql>0?p.ql+" اختبار":"")}});return out})}
function drawCerts(box){certsState().then(function(S){var name=lsGet("rl_name","");
 box.innerHTML=CERTS.map(function(c){var s=S[c.n];return '<div class="rl-cert l'+c.n+(s.issued?" done":s.ok?" ready":"")+'"><div class="rl-cert-ic">'+c.n+'</div><div class="rl-cert-tx"><b>'+c.t+'</b><small>'+(s.issued?"✅ صادرة · "+esc(s.issued.serial):s.ok?"🎉 جاهزة للإصدار":esc(s.hint||c.req))+'</small>'+(s.issued||s.ok?"":'<div class="rl-bar sm"><i style="width:'+s.pct+'%"></i></div>')+'</div>'+
  (s.issued?'<button class="rl-btn sm" type="button" data-dl="'+c.n+'">⬇</button>':s.ok?'<button class="rl-btn sm" type="button" data-go="'+c.n+'">أصدِر</button>':'<span class="rl-lockc">🔒</span>')+'</div>'}).join("")+
  '<p class="rl-small">'+(name?"الاسم على الشهادات: <b>"+esc(name)+"</b>":"تُطلب كتابة اسم المتعلّم مرة واحدة عند أول شهادة، ثم لا يمكن تغييره.")+'</p>';
 Array.prototype.forEach.call(box.querySelectorAll("[data-dl]"),function(b){b.onclick=function(){makeCert(+b.dataset.dl)}});
 Array.prototype.forEach.call(box.querySelectorAll("[data-go]"),function(b){b.onclick=function(){issue(+b.dataset.go,box)}});
})}
function issue(n,box){var name=lsGet("rl_name","");
 function go(nm){subtle.digest("SHA-256",new TextEncoder().encode(nm+"|"+n+"|"+Date.now())).then(function(h){var hex=Array.prototype.map.call(new Uint8Array(h),function(x){return("0"+x.toString(16)).slice(-2)}).join("").toUpperCase();
  var C=lsGet("rl_certs",{});if(C[n])return;C[n]={date:new Date().toISOString().slice(0,10),serial:"RL"+n+"-"+hex.slice(0,4)+"-"+hex.slice(4,8)};lsSet("rl_certs",C);confetti();vib();makeCert(n);drawCerts(box)})}
 if(name){go(name);return}
 var w=el("div","rl-namebox",'<b>✍️ اسم المتعلّم</b><p class="rl-small">يُكتب كما سيظهر على كل شهاداتك. <b>يُكتب مرة واحدة ولا يمكن تغييره بعدها.</b></p><input class="rl-in-name" maxlength="40" placeholder="الاسم واللقب" autocomplete="name"><div class="rl-row"><button class="rl-btn" type="button">تأكيد وإصدار الشهادة</button></div>');
 box.insertBefore(w,box.firstChild);var inp=$("input",w);inp.focus();
 $("button",w).onclick=function(){var nm=inp.value.trim().replace(/\s+/g," ");if(nm.length<3){say("اكتب الاسم الكامل ✍️");return}
  if(!confirm("سيُكتب على الشهادة: «"+nm+"»\nلا يمكن تغيير الاسم بعد الإصدار. متأكد؟"))return;lsSet("rl_name",nm);go(nm)}}
function makeCert(n){var C=lsGet("rl_certs",{})[n],name=lsGet("rl_name","");if(!C)return;say("… نجهّز الشهادة");
 var img=new Image();img.onload=function(){(function(){try{var f1=new FontFace("RLAmiri","url(/38/platform/fonts/amiri-700.woff2)",{weight:"700"}),f2=new FontFace("RLKufi","url(/38/platform/fonts/noto-kufi-arabic-arabic-700-normal.woff2)",{weight:"700"});document.fonts.add(f1);document.fonts.add(f2);return Promise.all([f1.load(),f2.load()]).catch(function(){})}catch(e){return Promise.resolve()}})().then(function(){
  var W=img.width,H=img.height,k=W/1123,c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");x.drawImage(img,0,0);x.textAlign="center";x.direction="rtl";
  var F='RLAmiri, Tajawal, serif',G='RLKufi, Tajawal, sans-serif',fs=66;do{x.font="700 "+(fs*k)+"px "+F;fs-=2}while(x.measureText(name).width>640*k&&fs>28);
  x.fillStyle="#241b47";x.fillText(name,562*k,396*k);F=G;
  var p=C.date.split("-");x.font="700 "+(26*k)+"px "+G;x.fillText(p[2]+" / "+p[1]+" / "+p[0],836*k,700*k);
  x.font="600 "+(14*k)+"px "+F;x.fillStyle="#6b6390";x.fillText("رقم الشهادة: ⁦"+C.serial+"⁩",562*k,766*k);
  c.toBlob(function(bl){var a=document.createElement("a");a.download="شهادة-"+CERTS[n-1].t.replace("شهادة ","")+"-"+name+".jpg";a.href=URL.createObjectURL(bl);document.body.appendChild(a);a.click();a.remove();
   say("🎓 تمّ تحميل "+CERTS[n-1].t+" بنجاح!",4500)},"image/jpeg",.93)})};
 img.onerror=function(){say("تعذّر تحميل الشهادة، تحقّق من الإنترنت")};img.src="/38/platform/cert/cert"+n+".jpg?v="+V}

/* ===== تثبيت التطبيق ===== */
var deferred=null;addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e});
var standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function installHtml(){if(standalone)return "";var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 return '<div class="rl-install"><b>📲 ثبّت المنصة كتطبيق على هاتفك</b><br><small>'+(ios?"في Safari: اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».":"افتحها بضغطة واحدة من شاشة هاتفك، بلا متجر تطبيقات.")+'</small>'+(ios?"":'<div class="rl-row" style="margin-top:8px"><button class="rl-btn" type="button" id="rlInstall">ثبّت الآن</button></div>')+'</div>'}
function bindInstall(r){var b=$("#rlInstall",r);if(b)b.onclick=function(){if(deferred){deferred.prompt();deferred=null}else say("من قائمة المتصفح ⋮ اختر «إضافة إلى الشاشة الرئيسية»",5000)}}
if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("/38/sw.js",{scope:"/38/"}).catch(function(){})});


/* ===== الملف الشخصي: الاسم + الولاية مرّة واحدة على هذا الهاتف ===== */
var WIL=["أريانة","باجة","بن عروس","بنزرت","تطاوين","توزر","تونس","جندوبة","زغوان","سليانة","سوسة","سيدي بوزيد","صفاقس","قابس","قبلي","القصرين","قفصة","القيروان","الكاف","مدنين","المنستير","منوبة","المهدية","نابل","خارج تونس"];
function prof(){return lsGet("rl_prof",null)}
function askProfile(cb){if(prof()){cb&&cb();return}
 var card=showModal('<div class="rl-prof"><div class="rl-gate-ic">👤</div><h2>عرّفنا بنفسك — مرّة واحدة فقط</h2><p class="rl-small">يُحفظ اسمك على هذا الهاتف فقط، ويُكتب على شهاداتك وفي ترتيب تونس. في الزيارات القادمة نطلب منك كلمة السرّ فقط.</p>'+
  '<input class="rl-in-name" id="pfF" maxlength="20" placeholder="الاسم" autocomplete="given-name"><input class="rl-in-name" id="pfL" maxlength="20" placeholder="اللقب" autocomplete="family-name">'+
  '<select class="rl-in-name" id="pfW"><option value="">اختر ولايتك</option>'+WIL.map(function(w){return '<option>'+w+'</option>'}).join("")+'</select>'+
  '<div class="rl-pf-err" id="pfE"></div><button class="rl-btn" type="button" id="pfGo" style="width:100%">✔ احفظ وادخل</button></div>');
 var x=$(".rl-x",modal);if(x)x.style.display="none";
 $("#pfGo",card).onclick=function(){var f=$("#pfF",card).value.trim(),l=$("#pfL",card).value.trim(),w=$("#pfW",card).value,E=$("#pfE",card),C=window.RLClean;
  var a=C?C.name(f):{ok:f.length>1},b=C?C.name(l):{ok:l.length>1};
  if(!a.ok){E.textContent="الاسم: "+(a.why||"غير صالح");return}if(!b.ok){E.textContent="اللقب: "+(b.why||"غير صالح");return}if(!w){E.textContent="اختر ولايتك";return}
  lsSet("rl_prof",{f:f,l:l,w:w,t:Date.now()});if(!lsGet("rl_name",""))lsSet("rl_name",f+" "+l);
  closeModal();say("👋 أهلاً "+f+"! بالتوفيق في مشاريعك");cb&&cb()}}
/* ===== بوابة مفتاح الكتاب ===== */
function gateHtml(q){return '<div class="rl-gate"><img class="rl-gate-book" src="/38/platform/book-'+(book==="ard"?"ard":"38")+'.webp" alt="كتاب «'+B.name+'»"><div class="rl-gate-ic">🔑</div><h2>🔒 منصّة خاصّة بأصحاب كتاب «'+B.name+'»</h2>'+
 '<div class="rl-owner"><b>هذا الموقع ليس عاماً.</b> كل الفيديوهات والمخططات والأكواد هنا مكمّلة للكتاب المطبوع، ولا تُفتح إلا لمن يملكه. في كل زيارة جديدة نطلب منك كلمة سرّ من كتابك — أكثر من '+(book==="38"?"150":"50")+' كلمة سرّ مختلفة تتغيّر كل مرة.</div>'+
 '<div class="rl-gq"><div class="rl-gw">📖 '+esc(q.w)+'</div><div>أكمل الجملة: «<b>'+esc(q.l)+'</b> …»</div><div class="rl-small">ما الكلمة التالية مباشرة في كتابك؟</div></div>'+
 '<input class="rl-in-name" id="rlAns" placeholder="اكتب الكلمة هنا" autocomplete="off" autocapitalize="off" dir="rtl">'+
 '<div class="rl-row"><button class="rl-btn" type="button" id="rlOpen">🔓 افتح المحتوى</button><button class="rl-btn ghost" type="button" id="rlOther">↻ سؤال آخر</button></div>'+
 '<p class="rl-small" style="margin-top:14px">ليس عندك الكتاب؟</p><a class="rl-fkbtn" href="'+B.buy+'" target="_blank" rel="noopener"><img src="/38/platform/fekra.png" alt="فكرة" height="26"><span>اطلبه من متجر فكرة<small>الدفع عند الاستلام · كل الولايات</small></span></a><p class="rl-small"><a href="'+STORE.pack+'" target="_blank" rel="noopener">أو الكتابين معاً بـ 60 د.ت 🎁</a></p></div>'}
function mountGate(target,onOk){
 var qs=DATA.gate,last=lsGet("rl_lastq",-1),qi=Math.floor(Math.random()*qs.length),tries=0;if(qi===last&&qs.length>1)qi=(qi+1)%qs.length;
 var same=[];qs.forEach(function(q,i){if(itemId&&q.p===itemId)same.push(i)});if(same.length){qi=same[Math.floor(Math.random()*same.length)];if(qi===last&&same.length>1)qi=same[(same.indexOf(qi)+1)%same.length]}
 lsSet("rl_lastq",qi);
 var fromBook=kind==="item"&&(!document.referrer||document.referrer.indexOf(location.host)<0);
 function draw(){target.innerHTML=gateHtml(qs[qi]);
  var gq=$(".rl-gq",target);if(gq&&qs[qi].p===itemId){gq.insertAdjacentHTML("afterbegin",'<div class="rl-same">📍 الكلمة موجودة في نفس صفحة هذا المشروع التي مسحت رمزها'+(qs[qi].pg?' — <b>صفحة '+qs[qi].pg+'</b>':'')+'</div>')}
  if(fromBook){var g=$(".rl-gate",target);if(g)g.insertAdjacentHTML("afterbegin",'<div class="rl-welcome"><span>👋</span><div><b>أهلاً بك! وصلت من كتابك المطبوع</b><small>افتح كتابك، أجب عن السؤال، وتُفتح لك كل الفيديوهات والمحتوى طوال هذه الزيارة.</small></div></div>')}
  $("#rlOther",target).onclick=function(){qi=(qi+1+Math.floor(Math.random()*(qs.length-1)))%qs.length;draw()};
  var go=$("#rlOpen",target),inp=$("#rlAns",target);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter")go.click()});
  go.onclick=function(){if(!subtle){say("حدّث متصفّح هاتفك لفتح المحتوى");return}
   go.disabled=true;go.textContent="… نتحقّق";
   tryAnswer(qs[qi],inp.value).then(function(k){
    if(k){keyPut(k);sessSet();lsSet("rl_key_ard",1);lsSet("rl_key_38",1);confetti();vib();say("🔓 مرحباً بك يا صاحب الكتاب! المحتوى مفتوح طوال هذه الزيارة");askProfile(function(){onOk(k)})}
    else{tries++;go.disabled=false;go.textContent="🔓 افتح المحتوى";inp.value="";
     say(tries>=3?"ليست الكلمة الصحيحة. جرّب سؤالاً آخر ↻":"ليست الكلمة الصحيحة، راجع كتابك 📖");if(tries>=3){tries=0;qi=(qi+1)%qs.length;setTimeout(draw,900)}}
   })}};
 draw();
}

/* ===== حماية الفيديو ===== */
function devId(){var d=lsGet("rl_dev",null);if(!d){d="RL-"+Math.random().toString(36).slice(2,6).toUpperCase();lsSet("rl_dev",d)}return d}
function guardMedia(root){var wm=(lsGet("rl_name","")||devId())+" · robotlouay";
 Array.prototype.forEach.call((root||document).querySelectorAll("video:not(#scV)"),function(v){
 v.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback");v.setAttribute("disablePictureInPicture","");v.setAttribute("disableRemotePlayback","");v.oncontextmenu=function(e){e.preventDefault()};
 if(!v.parentNode.classList.contains("rl-vw")){var w=el("div","rl-vw");v.parentNode.insertBefore(w,v);w.appendChild(v);var t=el("span","rl-vwm",esc(wm));w.appendChild(t);
  var k=0;setInterval(function(){k=(k+1)%4;t.style.cssText=["top:8%;right:6%","bottom:16%;left:6%","top:40%;left:30%","bottom:24%;right:10%"][k]},7000)}})}
document.addEventListener("contextmenu",function(e){var t=e.target;if(t&&(t.tagName==="IMG"||t.tagName==="VIDEO"||t.tagName==="CANVAS"))e.preventDefault()});
document.addEventListener("dragstart",function(e){if(e.target&&e.target.tagName==="IMG")e.preventDefault()});
/* ===== صفحة القطعة / المشروع ===== */
function itemPage(){
 var lock=$("#rl-lock");
 function after(){guardMedia();addPhoto();addDone();if($("#rl-labdata")){var s=el("script");s.src="/38/platform/lab.js?v="+V;s.defer=true;document.body.appendChild(s)}document.dispatchEvent(new CustomEvent("rl:page"))}
 if(lock){lock.innerHTML='<div class="rl-skel"></div><div class="rl-skel"></div><div class="rl-skel s"></div>';
  var open=function(key){decryptPage(key,lock).then(function(html){var w=el("div","rl-in-anim");w.innerHTML=html;var kids=[];while(w.firstChild){kids.push(w.firstChild);lock.parentNode.insertBefore(w.firstChild,lock)}lock.remove();
    kids.forEach(function(n){if(n.nodeType===1)decAssets(key,n)});after();
    if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}},function(){keyDel();localStorage.removeItem("rl_key_ard");localStorage.removeItem("rl_key_38");lock.classList.add("rl-locked");mountGate(lock,open)})};
  keyGet().then(function(k){if(k)open(k);else{lock.classList.add("rl-locked");mountGate(lock,open)}});
 } else after();
}
function addPhoto(){var ph=(DATA.photos||{})[itemId];if(!ph)return;var main=$("main");if(!main)return;
 var f=el("figure","rl-photo",'<img src="'+esc(ph)+'" alt="صورة حقيقية" loading="lazy"><figcaption>📷 صورة حقيقية للقطعة</figcaption>');main.insertBefore(f,main.firstChild)}
function addDone(){
 var box=el("div","rl-done"),isDone=!!D.done[itemId];
 function draw(){box.innerHTML=(isDone?'<h3>✅ أحسنت! هذا ال'+B.unit+' في رصيدك</h3><p>'+count()+' من '+total()+' · '+points()+' نقطة · '+level()[1]+' '+level()[2]+'</p>':'<h3>هل أنهيت هذا ال'+B.unit+'؟</h3><p>سجّل إنجازك واربح 10 نقاط. أكمل كل '+B.units+' واختبارات '+B.chaps+' لتحصل على شهادتك 🎓</p>')+
  '<div class="rl-row"><button class="rl-btn'+(isDone?" ok":"")+'" type="button" id="rlDo">'+(isDone?"✓ تمّ":B.doneVerb)+'</button></div>';
  $("#rlDo",box).onclick=function(){if(isDone){if(!confirm("إلغاء تسجيل هذا الإنجاز؟"))return}
   var before=level()[2];isDone=!isDone;if(isDone)D.done[itemId]=Date.now();else delete D.done[itemId];save();draw();drawTabs();
   if(isDone){vib();var a=level();if(a[2]!==before){confetti();say(a[1]+" مستوى جديد: "+a[2]+"!")}else say("+10 نقاط 🎉 "+count()+"/"+total());
    var it=DATA.items.filter(function(x){return x.id===itemId})[0];
    if(it&&chDone(it.ch)===chItems(it.ch).length&&!(D.quiz[it.ch]||{}).passed)setTimeout(function(){say("🧠 أكملت "+B.chap+"! افتح «تقدّمي» واجتز اختباره",5000)},1800);
    if(canCert())setTimeout(openPanel,1200)}};
 }
 draw();
 var anchor=$(".pn");if(!anchor){var gl=document.querySelectorAll("main a.btn.ghost");if(gl.length)anchor=gl[gl.length-1].parentElement}
 if(anchor&&anchor.parentElement)anchor.parentElement.insertBefore(box,anchor);else($("main")||document.body).appendChild(box);
 var promo=el("div","rl-mini",'<span>📘 الخطوة التالية: «'+B.other+'»</span><a href="'+STORE.pack+'" target="_blank" rel="noopener"><img src="/38/platform/fekra.png" alt="فكرة" height="18"> الكتابان بـ 60 د.ت</a>');
 box.parentNode.insertBefore(promo,box.nextSibling);
}

/* ===== الصفحة الرئيسية ===== */
function homePage(){
 var re=book==="ard"?/(^|\/)c\/([^\/]+)\/?$/:/(^|\/)p\/(\d+)\/?$/,unlocked=hasKey();
 Array.prototype.forEach.call(document.querySelectorAll("a[href]"),function(a){var r=a.getAttribute("href").match(re);if(!r)return;
  var id=book==="ard"?r[2]:("0"+parseInt(r[2],10)).slice(-2);
  if(D.done[id]){a.classList.add("rl-mark");a.appendChild(el("span","rl-tick","✓"))}
  else if(!unlocked&&!isFree(id)){a.classList.add("rl-mark");a.appendChild(el("span","rl-lockic","🔒"))}
  else if(!unlocked&&isFree(id)){a.classList.add("rl-mark");a.appendChild(el("span","rl-free","مجاني"))}
 });
 var L=level(),c=count();
 var dash=el("section","rl-dash");
 dash.innerHTML=(unlocked?'':'<div class="rl-unlock"><div><b>🔑 فعّل كتابك</b><br><small>أجب عن سؤال واحد من كتابك المطبوع لتفتح كل '+B.units+'. أوّل '+DATA.free.length+' مجانية للتجربة.</small></div><button class="rl-btn" type="button" id="rlAct">فعّل الآن</button></div>')+
 '<div class="rl-grid"><div class="rl-box"><h3>🏅 لوحة تقدّمك</h3><div class="rl-small">'+c+' من '+total()+' · '+points()+' نقطة · '+L[1]+' '+L[2]+' · 🔥 '+streak()+' يوم</div><div class="rl-bar"><i style="width:'+pct()+'%"></i></div>'+
 '<div class="rl-cont">'+(D.last?'<a class="rl-btn" href="'+esc(D.last.p)+'">↩ أكمل: '+esc((D.last.t||"").trim().slice(0,34))+'</a>':'<span class="rl-small">ابدأ بأي '+B.unit+' ثم اضغط «'+B.doneVerb+'».</span>')+'<button class="rl-btn ghost" type="button" id="rlOpenP">🎓 الاختبارات والشهادة</button></div>'+
 '<div class="rl-comm"><a href="/38/rank/" class="rl-comm-a r"><b>🏆</b><span>ترتيب تونس<small>نقاطك بين أصحاب الكتابين في ولايتك</small></span></a><a href="/38/ask/" class="rl-comm-a q"><b>💬</b><span>فضاء الأسئلة<small>اسأل وساعد أصحاب الكتاب</small></span></a></div>'+
 '<div class="rl-more-g"><a href="/38/challenge/"><b>🔥</b>تحدّي الشهر</a><a href="/38/scan/"><b>📷</b>كاشف القطع</a><a href="/38/secret/"><b>🕵️</b>المشروع السرّي</a><a href="/38/teachers/"><b>🎓</b>حقيبة الأستاذ</a><a href="/38/workshops/"><b>🛠</b>الورشات</a><a href="/38/signed/"><b>✍️</b>نسخ مرقّمة</a></div>'+'<a class="rl-partsl" href="/38/parts/"><img src="/38/platform/ph/esp32.webp" alt=""><img src="/38/platform/ph/sg90.webp" alt=""><img src="/38/platform/ph/dht11.webp" alt=""><span><b>📷 مكتبة القطع الحقيقية</b><small>صور حقيقية لأكثر من 70 قطعة</small></span></a><h3 style="margin-top:18px">📱 كيف تستعمل المنصة؟</h3><div class="rl-steps"><div class="rl-step"><b>1</b>امسح رمز QR في صفحة الكتاب</div><div class="rl-step"><b>2</b>شاهد الفيديو وطبّق التوصيل</div><div class="rl-step"><b>3</b>انسخ الكود أو البلوكات واختبر نفسك</div></div></div>'+
 '<div class="rl-side"><div class="rl-feed" id="rlFeed"><h3>📣 آخر الأحداث</h3><div class="rl-small">…</div></div>'+
 '<div class="rl-promo"><img class="rl-promo-img" src="/38/platform/books-pack.webp" alt="الكتابان" loading="lazy"><h3>📘 «'+B.other+'»</h3><div>'+B.otherPitch+'</div><div class="rl-price">🎁 الكتابان معاً بـ <b>60 د.ت</b> بدل <s>65</s> · الدفع عند الاستلام</div><a class="rl-fk" href="'+STORE.pack+'" target="_blank" rel="noopener"><img src="/38/platform/fekra.png" alt="" height="22">اطلب من متجر فكرة</a><div class="rl-small" style="color:#fff">أو <a class="rl-ln" href="'+B.otherBuy+'" target="_blank" rel="noopener">الكتاب وحده</a> · <a class="rl-ln" href="'+B.otherHome+'">منصّته</a></div></div>'+
 '<div class="rl-box"><div class="rl-author"><img class="av" src="/38/platform/louay.jpg" alt="لؤي النصري" width="64" height="64" loading="lazy"><div><b>لؤي النصري · <span dir="ltr">@robotlouay</span></b><ul><li>🥇 الأول وطنياً في الروبوتيك 2023 و2025</li><li>🏅 المرتبة الأولى في المسابقة الوطنية للبحوث 2026</li><li>🎓 معتمد من عمادة المهندسين التونسيين</li></ul><a class="rl-chip" href="https://www.instagram.com/robotlouay/" target="_blank" rel="noopener">تابعني على إنستغرام</a></div></div></div></div></div>';
 var hero=$("header.hero")||$("header");if(hero&&hero.parentElement)hero.parentElement.insertBefore(dash,hero.nextSibling);
 var hw=hero&&($(".wrap",hero)||hero);if(hw&&!$(".rl-banner",hw)){var bn=el("figure","rl-banner",'<img src="/38/platform/banner-'+(book==="ard"?"ard":"38")+'.webp" alt="لؤي النصري — '+B.name+'" width="1280" height="720" fetchpriority="high">');hw.insertBefore(bn,hw.firstChild)}else document.body.insertBefore(dash,rib.nextSibling);
 $("#rlOpenP",dash).onclick=openPanel;
 var ex=el("section","rl-explore rl-box");dash.parentNode.insertBefore(ex,dash.nextSibling);var xs=el("script");xs.src="/38/platform/explore.js?v="+V;document.body.appendChild(xs);
 var act=$("#rlAct",dash);if(act)act.onclick=function(){var card=showModal('<div id="rlG"></div>');mountGate($("#rlG",card),function(){closeModal();setTimeout(function(){location.reload()},900)})};
 fetch("/38/events/events.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(ev){
  var f=$("#rlFeed",dash);f.innerHTML='<h3>📣 آخر الأحداث</h3>'+ev.slice(0,3).map(evCard).join("")+'<a class="rl-more" href="/38/events/">كل الأحداث ←</a>'}).catch(function(){});
}
function evCard(e){return '<div class="rl-ev">'+(e.img?'<img src="'+esc(e.img)+'" alt="" loading="lazy">':'<span class="rl-evic">'+esc(e.icon||"📣")+'</span>')+'<div><small>'+esc(e.date_label||e.date)+'</small><b>'+esc(e.title)+'</b>'+(e.text?'<p>'+esc(e.text)+'</p>':'')+(e.link?'<a href="'+esc(e.link)+'" target="_blank" rel="noopener">'+esc(e.link_label||"التفاصيل")+' ←</a>':'')+'</div></div>'}
window.RL={decrypt:function(iv,ct){return keyGet().then(function(k){if(!k)return null;return subtle.decrypt({name:"AES-GCM",iv:ub(iv)},k,ub(ct)).then(function(b){return new TextDecoder().decode(b)})}).catch(function(){return null})},hasKey:hasKey,unlock:function(cb){if(!DATA){say("لحظة…");return}var card=showModal('<div id="rlG"></div>');mountGate($("#rlG",card),function(){closeModal();cb&&cb()})},evCard:evCard,say:say,confetti:confetti,book:book,B:B,data:function(){return DATA},D:D,save:save,openPanel:openPanel};

/* ===== ظهور تدريجي ===== */
function reveal(){if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
 Array.prototype.forEach.call(document.querySelectorAll("main section, .pc, .tile, .rl-box, .rl-promo, .rl-feed, .pt, .rl-part, .chap-h"),function(n,i){if(n.getBoundingClientRect().top<innerHeight)return;n.classList.add("rl-rv");io.observe(n)})}
document.addEventListener("rl:ready",function(){setTimeout(reveal,60)});document.addEventListener("rl:page",function(){setTimeout(reveal,60)});
/* ===== تشغيل ===== */
drawTabs();
fetch("/38/platform/data/"+book+".json?v="+V).then(function(r){return r.json()}).then(function(d){DATA=d;drawTabs();
 if(kind==="item")itemPage();else if(kind==="home")homePage();else guardMedia();
 document.dispatchEvent(new CustomEvent("rl:ready"));
}).catch(function(){var l=$("#rl-lock");if(l)l.innerHTML='<p style="text-align:center;padding:30px">تعذّر التحميل، تحقّق من الإنترنت ثم أعد فتح الصفحة.</p>'});

document.addEventListener("click",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("rl-bkimg")&&t.src){var z=document.createElement("div");z.className="rl-bkzoom";z.innerHTML='<img alt="">';z.firstChild.src=t.src;z.onclick=function(){z.remove()};z.addEventListener("contextmenu",function(ev){ev.preventDefault()});document.body.appendChild(z)}});
})();
