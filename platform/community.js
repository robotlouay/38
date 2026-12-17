/* robotlouay — مجتمع أصحاب الكتابين: ترتيب تونس + فضاء الأسئلة (Firebase) */
(function(){
var CFG={apiKey:"AIzaSyB34UmlZfzxte_bZwfa0ivC9ZNs4o-5p8k",authDomain:"robotlouay-38.firebaseapp.com",projectId:"robotlouay-38",storageBucket:"robotlouay-38.firebasestorage.app",messagingSenderId:"839641209190",appId:"1:839641209190:web:f5a7b45a258dca244b90a7"};
var V="1";
function ls(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
var ready=null;
function fb(){if(ready)return ready;
 ready=load("/38/platform/fb/firebase-app-compat.js?v="+V).then(function(){return Promise.all([load("/38/platform/fb/firebase-auth-compat.js?v="+V),load("/38/platform/fb/firebase-firestore-compat.js?v="+V)])}).then(function(){
  if(!firebase.apps.length)firebase.initializeApp(CFG);
  var auth=firebase.auth(),db=firebase.firestore();
  return new Promise(function(res,rej){var u=auth.onAuthStateChanged(function(user){if(user){u();res({auth:auth,db:db,uid:user.uid})}});auth.signInAnonymously().catch(rej)})});
 return ready}
/* ---- النقاط حسب كل كتاب ---- */
function bookPts(b){var D=ls("rl_"+b,{})||{};var p=Object.keys(D.done||{}).length*10+Object.keys(D.lab||{}).length*20;var q=D.quiz||{};Object.keys(q).forEach(function(k){if(q[k]&&q[k].passed)p+=50});return Math.min(5000,p)}
function owns(b){return !!ls("rl_own_"+b,null)}
function myScore(){var p38=owns("38")?bookPts("38"):0,pa=owns("ard")?bookPts("ard"):0;return {p38:p38,pard:pa,pts:p38+pa,raw38:bookPts("38"),raward:bookPts("ard")}}
function prof(){return ls("rl_prof",null)}
function ini(l){l=(l||"").trim().replace(/^ال/,"");return l.charAt(0)}
function pubName(p){return (p.f+" "+ini(p.l)).trim()}   // الاسم + الحرف الأول من اللقب (حماية الأطفال)
/* ---- تسجيل الملكية ثم النقاط ---- */
function registerOwner(c){var o={};if(owns("38"))o.o38=ls("rl_own_38");if(owns("ard"))o.oard=ls("rl_own_ard");if(!o.o38&&!o.oard)return Promise.reject(new Error("noowner"));
 var key="rl_ownreg_"+c.uid,sig=(o.o38?"a":"")+(o.oard?"b":"");if(ls(key,"")===sig)return Promise.resolve();
 return c.db.collection("owners").doc(c.uid).set(o,{merge:true}).then(function(){lsSet(key,sig)})}
var lastPush=0;
function pushScore(force){var p=prof();if(!p)return Promise.resolve(null);var s=myScore();if(!s.pts&&!force)return Promise.resolve(null);
 var sig=JSON.stringify([s.p38,s.pard,p.f,p.l,p.w]);if(!force&&ls("rl_lastpush","")===sig)return Promise.resolve(s);
 return fb().then(function(c){return registerOwner(c).then(function(){
  return c.db.collection("players").doc(c.uid).set({f:p.f,li:ini(p.l),w:p.w,p38:s.p38,pard:s.pard,pts:s.pts,ts:firebase.firestore.FieldValue.serverTimestamp()})}).then(function(){lsSet("rl_lastpush",sig);return s})})}
/* ---- صفحة الترتيب ---- */
var WIL=["أريانة","باجة","بن عروس","بنزرت","تطاوين","توزر","تونس","جندوبة","زغوان","سليانة","سوسة","سيدي بوزيد","صفاقس","قابس","قبلي","القصرين","قفصة","القيروان","الكاف","مدنين","المنستير","منوبة","المهدية","نابل","خارج تونس"];
function rankPage(box){var s=myScore(),p=prof();
 box.innerHTML='<div class="cm-me"><div class="cm-me-pts"><b>'+s.pts+'</b><small>نقاطك المحتسبة</small></div>'+
  '<div class="cm-books"><div class="cm-bk '+(owns("38")?"on":"off")+'"><img src="/38/platform/book-38.webp" alt=""><span>«38 مشروع»<b>'+(owns("38")?s.p38+" نقطة":"🔒 غير مثبت")+'</b></span></div>'+
  '<div class="cm-bk '+(owns("ard")?"on":"off")+'"><img src="/38/platform/book-ard.webp" alt=""><span>«أساسيات الأردوينو»<b>'+(owns("ard")?s.pard+" نقطة":"🔒 غير مثبت")+'</b></span></div></div>'+
  ((!owns("38")||!owns("ard"))?'<div class="cm-note">🏆 كل النقاط لا تُحتسب إلا بالكتابين معاً. '+((!owns("38")&&s.raw38)||(!owns("ard")&&s.raward)?'عندك نقاط غير محتسبة ('+((!owns("38")?s.raw38:0)+(!owns("ard")?s.raward:0))+'). ':'')+'<button class="rl-btn" type="button" id="cmProve">🔑 أثبت امتلاكك للكتاب الآخر</button></div>':'<div class="cm-note ok">✅ تملك الكتابين: كل نقاطك محتسبة.</div>')+
  (p?'<div class="rl-small">تظهر في الترتيب باسم: <b>'+esc(pubName(p))+'</b> · '+esc(p.w)+'</div>':'')+'</div>'+
  '<div class="cm-tabs"><button class="on" data-w="">🇹🇳 كل تونس</button><select id="cmWil"><option value="">حسب الولاية…</option>'+WIL.map(function(w){return '<option'+(p&&p.w===w?' selected':'')+'>'+w+'</option>'}).join("")+'</select></div><div id="cmList" class="cm-list"><div class="cm-load">… نحمّل الترتيب</div></div>';
 var pr=box.querySelector("#cmProve");if(pr)pr.onclick=function(){proveOther(function(){rankPage(box)})};
 var all=[];
 function draw(w){var L=box.querySelector("#cmList"),me=null;fb().then(function(c){me=c.uid;var list=all.filter(function(x){return !w||x.w===w});
  if(!list.length){L.innerHTML='<div class="cm-load">لا أحد بعد في هذه الولاية — كن الأول! 🚀</div>';return}
  var myI=-1;list.forEach(function(x,i){if(x.id===me)myI=i});
  L.innerHTML=list.slice(0,100).map(function(x,i){var medal=i===0?"🥇":i===1?"🥈":i===2?"🥉":(i+1);return '<div class="cm-row'+(x.id===me?" me":"")+(i<3?" top":"")+'"><span class="cm-pos">'+medal+'</span><span class="cm-nm">'+esc(x.f+" "+x.li)+'<small>'+esc(x.w)+'</small></span><span class="cm-bb">'+(x.p38?'<i class="b38">38</i>':'')+(x.pard?'<i class="bard">UNO</i>':'')+'</span><b class="cm-pt">'+x.pts+'</b></div>'}).join("")+
   (myI>=100?'<div class="cm-row me"><span class="cm-pos">'+(myI+1)+'</span><span class="cm-nm">أنت</span><b class="cm-pt">'+list[myI].pts+'</b></div>':'')})}
 pushScore(true).catch(function(){}).then(function(){return fb()}).then(function(c){return c.db.collection("players").orderBy("pts","desc").limit(500).get()}).then(function(q){all=q.docs.map(function(d){var x=d.data();x.id=d.id;return x});draw("")}).catch(function(e){box.querySelector("#cmList").innerHTML='<div class="cm-load">تعذّر الاتصال الآن. تحقّق من الإنترنت ثم أعد المحاولة.</div>';console.warn(e)});
 box.querySelector('.cm-tabs button').onclick=function(){box.querySelector("#cmWil").value="";draw("")};
 box.querySelector("#cmWil").onchange=function(){draw(this.value)}}
/* ---- إثبات امتلاك الكتاب الآخر ---- */
function proveOther(done){var other=owns("38")?"ard":"38";
 fetch("/38/platform/data/"+other+".json").then(function(r){return r.json()}).then(function(D){var qs=D.gate,qi=Math.floor(Math.random()*qs.length);
  var m=document.createElement("div");m.className="cm-modal";document.body.appendChild(m);
  function draw(){var q=qs[qi];m.innerHTML='<div class="cm-card"><button class="cm-x" type="button">✕</button><img src="/38/platform/book-'+other+'.webp" alt="" class="cm-bimg"><h3>أثبت أنك تملك «'+(other==="38"?"38 مشروع في شهر":"أساسيات الأردوينو")+'»</h3><div class="rl-gq"><div class="rl-gw">📖 '+esc(q.w)+'</div><div>أكمل الجملة: «<b>'+esc(q.l)+'</b> …»</div></div><input class="rl-in-name" id="cmA" placeholder="الكلمة التالية في الكتاب" autocomplete="off"><div class="cm-err" id="cmE"></div><div class="rl-row"><button class="rl-btn" id="cmGo" type="button">✔ تحقّق</button><button class="rl-btn ghost" id="cmO" type="button">↻ سؤال آخر</button></div></div>';
   m.querySelector(".cm-x").onclick=function(){m.remove()};m.querySelector("#cmO").onclick=function(){qi=(qi+1)%qs.length;draw()};
   m.querySelector("#cmGo").onclick=function(){var b=this;b.disabled=true;RLTryBook(q,m.querySelector("#cmA").value,other,D.iter).then(function(ok){if(ok&&owns(other)){m.remove();lsSet("rl_lastpush","");lsSet("rl_ownreg_x","");pushScore(true).catch(function(){});if(window.RL&&RL.confetti)RL.confetti();done&&done()}else{b.disabled=false;m.querySelector("#cmE").textContent="ليست الكلمة الصحيحة، راجع كتابك 📖"}})}}
  draw()})}
/* محاولة الإجابة على سؤال كتاب آخر (نفس خوارزمية البوابة) */
function RLTryBook(q,ans,bk,iter){var subtle=crypto.subtle;function ub(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
 function norm(s){return String(s).replace(/[\u0617-\u061A\u064B-\u0652\u0640]/g,"").replace(/[إأآٱا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").toLowerCase().replace(/[^ء-يa-z0-9]/g,"")}
 var base=norm(ans);if(!base)return Promise.resolve(null);var vars=[base];if(base.indexOf("ال")===0)vars.push(base.slice(2));else vars.push("ال"+base);if(/^[وفب]/.test(base))vars.push(base.slice(1));var i=0;
 function next(){if(i>=vars.length)return Promise.resolve(null);var v=vars[i++];
  return subtle.importKey("raw",new TextEncoder().encode(v),"PBKDF2",false,["deriveKey"]).then(function(km){return subtle.deriveKey({name:"PBKDF2",salt:ub(q.s),iterations:iter||120000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"])})
   .then(function(kek){return subtle.decrypt({name:"AES-GCM",iv:ub(q.ti)},kek,ub(q.t))}).then(function(b){lsSet("rl_own_"+bk,new TextDecoder().decode(b));return true},function(){return next()})}
 return next()}
/* ---- فضاء الأسئلة ---- */
function askPage(box){var p=prof();
 if(!owns("38")&&!owns("ard")){box.innerHTML='<div class="cm-load">🔒 فضاء الأسئلة خاص بأصحاب الكتاب. افتح أي مشروع وأجب عن سؤال كتابك أولاً.</div>';return}
 box.innerHTML='<div class="cm-rules">🛡️ <b>قواعد الفضاء:</b> أسئلة الروبوتيك والكتاب فقط · احترام الجميع (فيه أطفال من 8 سنوات) · ممنوع الروابط وأرقام الهواتف والحسابات · أي كلام بذيء يُحجب تلقائياً · 3 تبليغات تُخفي الرسالة.</div>'+
  '<div class="cm-new"><textarea id="cmQ" maxlength="500" rows="3" placeholder="اكتب سؤالك عن مشروع أو قطعة… (مثال: السيرفو في المشروع 3 يرتجف، علاش؟)"></textarea><div class="cm-row2"><select id="cmB"><option value="38">كتاب 38 مشروع</option><option value="ard">أساسيات الأردوينو</option><option value="all">عام</option></select><button class="rl-btn" id="cmSend" type="button">✉ انشر السؤال</button></div><div class="cm-err" id="cmE"></div></div>'+
  '<div class="cm-filter"><button class="on" data-b="">الكل</button><button data-b="38">38 مشروع</button><button data-b="ard">الأردوينو</button></div><div id="cmPosts" class="cm-posts"><div class="cm-load">… نحمّل الأسئلة</div></div>';
 var fil="";
 box.querySelectorAll(".cm-filter button").forEach(function(b){b.onclick=function(){box.querySelectorAll(".cm-filter button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");fil=b.dataset.b;list()}});
 box.querySelector("#cmSend").onclick=function(){var t=box.querySelector("#cmQ").value.trim(),E=box.querySelector("#cmE"),btn=this;E.textContent="";
  if(!p){E.textContent="أكمل ملفك (الاسم والولاية) أولاً";return}
  if(t.length<8){E.textContent="اكتب سؤالاً أوضح (8 أحرف على الأقل)";return}
  var c=window.RLClean?RLClean.check(t):{ok:true};if(!c.ok){E.textContent=c.why;return}
  btn.disabled=true;post(null,t,box.querySelector("#cmB").value).then(function(){box.querySelector("#cmQ").value="";E.textContent="";list()}).catch(function(e){E.textContent=errMsg(e)}).then(function(){btn.disabled=false})};
 function list(){var P=box.querySelector("#cmPosts");fb().then(function(c){var q=c.db.collection("posts").orderBy("ts","desc").limit(60);return q.get().then(function(r){
   var items=r.docs.map(function(d){var x=d.data();x.id=d.id;return x}).filter(function(x){return !x.hid&&(x.rep||0)<3&&(!fil||x.b===fil)&&(!window.RLClean||RLClean.check(x.txt).ok)});
   if(!items.length){P.innerHTML='<div class="cm-load">لا أسئلة بعد — اطرح أول سؤال! 💡</div>';return}
   P.innerHTML=items.map(function(x){return '<article class="cm-post" data-id="'+x.id+'"><header><span class="cm-av">'+esc((x.n||"?").charAt(0))+'</span><b>'+esc(x.n)+'</b><small>'+esc(x.w)+' · '+ago(x.ts)+'</small><i class="cm-tag t'+esc(x.b)+'">'+(x.b==="38"?"38 مشروع":x.b==="ard"?"الأردوينو":"عام")+'</i></header><p dir="auto">'+esc(x.txt)+'</p><footer><button class="cm-ans-b" type="button">💬 '+(x.ans||0)+' إجابة</button><button class="cm-rep" type="button" title="تبليغ">🚩 تبليغ</button></footer><div class="cm-ans" hidden></div></article>'}).join("");
   P.querySelectorAll(".cm-post").forEach(function(a){var id=a.dataset.id;a.querySelector(".cm-ans-b").onclick=function(){var A=a.querySelector(".cm-ans");A.hidden=!A.hidden;if(!A.hidden)answers(id,A)};
    a.querySelector(".cm-rep").onclick=function(){if(!confirm("تبليغ عن هذا السؤال كمحتوى غير لائق؟"))return;report("posts/"+id,this)}})})}).catch(function(e){P.innerHTML='<div class="cm-load">تعذّر التحميل الآن.</div>';console.warn(e)})}
 function answers(id,A){A.innerHTML='<div class="cm-load">…</div>';fb().then(function(c){return c.db.collection("posts").doc(id).collection("ans").orderBy("ts","asc").limit(60).get()}).then(function(r){
   var items=r.docs.map(function(d){var x=d.data();x.id=d.id;return x}).filter(function(x){return !x.hid&&(x.rep||0)<3&&(!window.RLClean||RLClean.check(x.txt).ok)});
   A.innerHTML=items.map(function(x){return '<div class="cm-a"><b>'+esc(x.n)+'</b> <small>'+esc(x.w)+' · '+ago(x.ts)+'</small><p dir="auto">'+esc(x.txt)+'</p><button class="cm-rep" type="button" data-a="'+x.id+'">🚩</button></div>'}).join("")+
    '<div class="cm-new sm"><textarea maxlength="500" rows="2" placeholder="اكتب إجابتك…"></textarea><button class="rl-btn" type="button">↩ أجب</button><div class="cm-err"></div></div>';
   A.querySelectorAll(".cm-a .cm-rep").forEach(function(b){b.onclick=function(){if(confirm("تبليغ عن هذه الإجابة؟"))report("posts/"+id+"/ans/"+b.dataset.a,b)}});
   var ta=A.querySelector("textarea"),bt=A.querySelector(".cm-new button"),er=A.querySelector(".cm-new .cm-err");
   bt.onclick=function(){var t=ta.value.trim();er.textContent="";if(t.length<4){er.textContent="الإجابة قصيرة جداً";return}var c=window.RLClean?RLClean.check(t):{ok:true};if(!c.ok){er.textContent=c.why;return}
    bt.disabled=true;post(id,t).then(function(){answers(id,A)}).catch(function(e){er.textContent=errMsg(e)}).then(function(){bt.disabled=false})}})}
 list()}
function errMsg(e){var m=String(e&&e.message||e);if(/permission/i.test(m))return "لم يُقبل النص: انتظر 30 ثانية بين رسالة وأخرى، وتأكّد أنه بدون روابط أو أرقام.";if(/noowner/.test(m))return "أجب عن سؤال كتابك أولاً.";return "تعذّر الإرسال، أعد المحاولة."}
function post(parent,txt,b){var p=prof();return fb().then(function(c){return registerOwner(c).then(function(){var db=c.db,batch=db.batch(),now=firebase.firestore.FieldValue.serverTimestamp(),n=pubName(p);
  batch.set(db.collection("limits").doc(c.uid),{t:now});
  if(parent){var ref=db.collection("posts").doc(parent).collection("ans").doc();batch.set(ref,{uid:c.uid,n:n,w:p.w,txt:txt,ts:now,rep:0,hid:false});batch.update(db.collection("posts").doc(parent),{ans:firebase.firestore.FieldValue.increment(1)})}
  else batch.set(db.collection("posts").doc(),{uid:c.uid,n:n,w:p.w,txt:txt,b:b||"all",ts:now,rep:0,ans:0,hid:false});
  return batch.commit()})})}
function report(path,btn){fb().then(function(c){return registerOwner(c).then(function(){var db=c.db,batch=db.batch(),ref=db.doc(path);batch.set(ref.collection("reps").doc(c.uid),{});batch.update(ref,{rep:firebase.firestore.FieldValue.increment(1)});return batch.commit()})}).then(function(){btn.textContent="✔ تمّ التبليغ";btn.disabled=true}).catch(function(){btn.textContent="✔ سبق التبليغ";btn.disabled=true})}
function ago(ts){if(!ts||!ts.toDate)return "الآن";var s=(Date.now()-ts.toDate().getTime())/1000;if(s<60)return "الآن";if(s<3600)return "منذ "+Math.round(s/60)+" د";if(s<86400)return "منذ "+Math.round(s/3600)+" س";return "منذ "+Math.round(s/86400)+" يوم"}
window.RLCommunity={rank:rankPage,ask:askPage,push:pushScore,score:myScore,owns:owns};
function boot(){if(window.__cmBoot)return;window.__cmBoot=1;var r=document.getElementById("cmRank"),a=document.getElementById("cmAsk");if(r)rankPage(r);if(a)askPage(a)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
/* إرسال النقاط في الخلفية عند كل تقدّم (مرّة كل دقيقتين على الأكثر) */
setTimeout(function(){if(prof()&&(owns("38")||owns("ard"))&&Date.now()-ls("rl_pushT",0)>120000){lsSet("rl_pushT",Date.now());pushScore(false).catch(function(){})}},4000);
})();
