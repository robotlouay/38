/* منصة robotlouay — تقدّم، مستويات، شارات، شهادة، ترويج. لا تغيّر أي رابط. */
(function(){
"use strict";
var STORE={
  ard:"https://fekra-shop-1.converty.shop/product/ktb-ssyt-l-rdwynw",
  b38:"https://fekra-shop-1.converty.shop/product/ktb-38-mshrwaa-fy-shhr",
  pack:"https://fekra-shop-1.converty.shop/product/bq-htrf-lrwbwtt-lmtkml-2-fy-1"
};
var ARD_IDS=["arduino","uno","mcu","usb-chip","leds","txrx","usb","dc-jack","reset","icsp","power-header","analog","digital","boards","buzzer","speaker","audio-modules","led","rgb","led-strip","dc-motor","servo","stepper","bldc","motor-drivers","lcd","tft-7seg","oled","dry-battery","rechargeable","tp4056","wifi","bluetooth","rf433","ir","arduino-wifi","dht11","ldr","hcsr04","pir","mq2","sound-sensor","mpu6050","compass","touch","gps","resistor","resistor-types","resistor-use","modules-intro","relay","shields","ide","mblock","tips"];
var path=location.pathname;
var isArd=/\/arduino(\/|$)/.test(path);
var S=isArd?{
  key:"rl_ard",book:"أساسيات الأردوينو",unit:"بطاقة",units:"البطاقات",total:ARD_IDS.length,
  doneVerb:"فهمت هذه القطعة ✓",other:"38 مشروع في شهر",otherUrl:STORE.b38,otherSite:"/38/",
  otherPitch:"طبّق ما تعلّمته في 38 مشروعاً حقيقياً، مشروع كل يوم، بالفيديو والكود."
}:{
  key:"rl_38",book:"38 مشروع في شهر",unit:"مشروع",units:"المشاريع",total:38,
  doneVerb:"أنجزت هذا المشروع ✓",other:"أساسيات الأردوينو",otherUrl:STORE.ard,otherSite:"/38/arduino/",
  otherPitch:"افهم كل قطعة قبل أن تبني: 55 بطاقة مشروحة بالفيديو والصورة والكود."
};
var m, itemId=null, kind="other";
if(isArd){ if((m=path.match(/\/arduino\/c\/([^\/]+)\/?/))){itemId=m[1];kind="item";}
  else if(/\/arduino\/?(index\.html)?$/.test(path)) kind="home"; }
else { if((m=path.match(/\/38\/p\/(\d+)\/?/))){itemId=("0"+parseInt(m[1],10)).slice(-2);kind="item";}
  else if(/\/38\/?(index\.html)?$/.test(path)) kind="home"; }
if(kind==="other" && document.querySelector('meta[http-equiv="refresh"]')) return;

function load(){try{return JSON.parse(localStorage.getItem(S.key))||{}}catch(e){return {}}}
function save(d){try{localStorage.setItem(S.key,JSON.stringify(d))}catch(e){}}
var D=load(); D.done=D.done||{}; D.days=D.days||[];
var today=new Date().toISOString().slice(0,10);
if(D.days.indexOf(today)<0){D.days.push(today); if(D.days.length>60)D.days=D.days.slice(-60);}
if(kind==="item"){D.last={p:path,t:document.title.split(" — ")[0].split(" | ")[0]};}
save(D);
function count(){return Object.keys(D.done).length}
function pct(){return Math.min(100,Math.round(count()*100/S.total))}
function streak(){var s=0,d=new Date();for(var i=0;i<60;i++){var k=new Date(d-i*864e5).toISOString().slice(0,10);if(D.days.indexOf(k)>=0)s++;else if(i>0)break;}return s}
var LEVELS=[[0,"🌱","مبتدئ متحمّس"],[10,"🔧","صانع ناشئ"],[35,"⚙️","مهندس صغير"],[65,"🤖","خبير روبوتات"],[100,"🏆","مخترع"]];
function level(){var p=pct(),L=LEVELS[0];LEVELS.forEach(function(l){if(p>=l[0])L=l});return L}
function nextLevel(){var p=pct();for(var i=0;i<LEVELS.length;i++)if(LEVELS[i][0]>p)return LEVELS[i];return null}
function badges(){var c=count(),h=Math.ceil(S.total/2);return[
 ["🚀","أول خطوة",c>=1],["🔥","5 "+(isArd?"بطاقات":"مشاريع"),c>=5],["💡","10 "+(isArd?"بطاقات":"مشاريع"),c>=10],
 ["📅","3 أيام متتالية",streak()>=3],["⭐","نصف الطريق",c>=h],["🏆","الكتاب كاملاً",c>=S.total]]}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* CSS */
var css=document.createElement("link");css.rel="stylesheet";css.href="/38/platform/platform.css?v=2";document.head.appendChild(css);

/* الشريط العلوي */
var rib=el("div","rl-ribbon",'<div class="rl-in"><span>📚 كتاب <b>معتمد من المكتبة الوطنية التونسية</b></span><span class="rl-dot rl-hide">•</span><span class="rl-hide">+400 قارئ في تونس</span><span class="rl-dot rl-hide">•</span><span class="rl-hide">بقلم لؤي النصري، الأول وطنياً في الروبوتيك</span><a href="'+STORE.pack+'" target="_blank" rel="noopener">🎁 الكتابان بـ 60 د.ت</a></div>');
document.body.insertBefore(rib,document.body.firstChild);

/* تنبيه + احتفال */
var toast=el("div","rl-toast");document.body.appendChild(toast);var tt;
function say(t){toast.innerHTML=t;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("on")},3200)}
function confetti(){var c=el("canvas","rl-conf");document.body.appendChild(c);var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=["#1800ad","#ea610e","#ffc90d","#13a5eb","#0a8f5a"];
 for(var i=0;i<140;i++)P.push({x:W/2,y:H/3,vx:(Math.random()-.5)*14,vy:Math.random()*-12-3,s:4+Math.random()*6,c:cols[i%5],r:Math.random()*6});
 var f=0;(function k(){x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});if(++f<110)requestAnimationFrame(k);else c.remove()})()}

/* الزر العائم */
var fab=el("button","rl-fab");fab.type="button";document.body.appendChild(fab);
function drawFab(){var L=level();fab.innerHTML='<span class="rl-ring" style="--p:'+pct()+'"><span>'+pct()+'%</span></span><span>'+L[1]+' '+count()+'/'+S.total+'</span>';fab.setAttribute("aria-label","تقدّمك: "+count()+" من "+S.total)}
drawFab();fab.onclick=openPanel;

var top=el("button","rl-top","↑");top.type="button";top.setAttribute("aria-label","إلى الأعلى");document.body.appendChild(top);
top.onclick=function(){scrollTo({top:0,behavior:"smooth"})};
addEventListener("scroll",function(){top.classList.toggle("on",scrollY>700)},{passive:true});

/* النافذة: التقدّم والشارات والشهادة */
var modal=el("div","rl-modal");document.body.appendChild(modal);
modal.addEventListener("click",function(e){if(e.target===modal)modal.classList.remove("on")});
function openPanel(){
 var L=level(),N=nextLevel(),c=count(),left=S.total-c;
 var bd=badges().map(function(b){return '<div class="rl-bd'+(b[2]?" on":"")+'"><b>'+b[0]+'</b>'+b[1]+'</div>'}).join("");
 var cert=c>=S.total?
  '<h3 style="margin:18px 0 4px">🎓 شهادتك جاهزة!</h3><p class="rl-small">اكتب اسمك كما تريده على الشهادة:</p><input class="rl-in-name" id="rlName" maxlength="40" placeholder="الاسم واللقب" value="'+esc(D.name||"")+'"><div class="rl-row"><button class="rl-btn" id="rlCert" type="button">⬇ تحميل الشهادة</button></div>'
  :'<p class="rl-small" style="margin-top:16px">🎓 أكمل '+left+' '+(left===1?S.unit:S.units)+' أخرى لتحصل على <b>شهادة إتمام</b> باسمك.</p>';
 var cont=D.last&&D.last.p!==path?'<div class="rl-row" style="margin-top:10px"><a class="rl-btn ghost" style="text-decoration:none" href="'+esc(D.last.p)+'">↩ أكمل من حيث توقّفت</a></div>':"";
 modal.innerHTML='<div class="rl-card" role="dialog" aria-modal="true" aria-label="تقدّمك"><button class="rl-x" type="button" aria-label="إغلاق">✕</button><h2>تقدّمك في «'+S.book+'»</h2><div class="rl-small">'+c+' من '+S.total+' · '+(c*10)+' نقطة · 🔥 '+streak()+' يوم متتالٍ</div><div class="rl-bar"><i style="width:'+pct()+'%"></i></div>'+
 '<div class="rl-lvl"><span class="em">'+L[1]+'</span><div><b>مستواك: '+L[2]+'</b><div class="rl-small">'+(N?"المستوى التالي: "+N[1]+" "+N[2]+" عند "+N[0]+"%":"وصلت إلى أعلى مستوى!")+'</div></div></div>'+
 '<b>شاراتك</b><div class="rl-badges">'+bd+'</div>'+cert+cont+
 '<p class="rl-small" style="margin-top:16px">تقدّمك محفوظ في هذا الهاتف أو الحاسوب فقط.</p></div>';
 modal.classList.add("on");
 modal.querySelector(".rl-x").onclick=function(){modal.classList.remove("on")};
 var b=modal.querySelector("#rlCert");if(b)b.onclick=function(){var n=modal.querySelector("#rlName").value.trim();if(!n){say("اكتب اسمك أولاً ✍️");return}D.name=n;save(D);makeCert(n)};
}

/* الشهادة */
function makeCert(name){
 var W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");
 var F=getComputedStyle(document.body).fontFamily||"sans-serif";
 x.fillStyle="#fff";x.fillRect(0,0,W,H);
 var g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,"#1800ad");g.addColorStop(.6,"#3a1fb0");g.addColorStop(1,"#ea610e");
 x.fillStyle=g;x.fillRect(0,0,W,26);x.fillRect(0,H-26,W,26);
 x.strokeStyle="#ffc90d";x.lineWidth=6;x.strokeRect(60,70,W-120,H-140);
 x.strokeStyle="#1800ad";x.lineWidth=2;x.strokeRect(78,88,W-156,H-176);
 x.textAlign="center";x.direction="rtl";
 x.fillStyle="#ea610e";x.font="800 34px "+F;x.fillText("شهادة إتمام",W/2,210);
 x.fillStyle="#14112b";x.font="600 30px "+F;x.fillText("تشهد منصة robotlouay بأنّ",W/2,300);
 x.fillStyle="#1800ad";x.font="900 92px "+F;x.fillText(name,W/2,430);
 x.fillStyle="#ffc90d";x.fillRect(W/2-260,462,520,8);
 x.fillStyle="#14112b";x.font="600 32px "+F;
 x.fillText("أتمّ بنجاح جميع "+S.units+" ("+S.total+") في كتاب",W/2,555);
 x.fillStyle="#ea610e";x.font="900 60px "+F;x.fillText("«"+S.book+"»",W/2,645);
 x.fillStyle="#5b5878";x.font="500 26px "+F;x.fillText("بالفيديو والتوصيل والكود في Arduino IDE و mBlock 5",W/2,710);
 var d=new Date(),ds=d.getDate()+"/"+(d.getMonth()+1)+"/"+d.getFullYear();
 x.font="700 28px "+F;x.fillStyle="#14112b";
 x.fillText("لؤي النصري",W-380,900);x.fillText(ds,380,900);
 x.font="500 22px "+F;x.fillStyle="#5b5878";x.fillText("المؤلّف · \u2066@robotlouay\u2069",W-380,940);x.fillText("التاريخ",380,940);
 x.strokeStyle="#c9c0ff";x.lineWidth=2;x.beginPath();x.moveTo(W-530,860);x.lineTo(W-230,860);x.moveTo(230,860);x.lineTo(530,860);x.stroke();
 x.beginPath();x.arc(W/2,890,74,0,7);x.fillStyle="#ffc90d";x.fill();x.beginPath();x.arc(W/2,890,60,0,7);x.fillStyle="#1800ad";x.fill();
 x.fillStyle="#fff";x.font="900 46px "+F;x.fillText("🏆",W/2,906);
 x.fillStyle="#5b5878";x.font="500 20px "+F;x.fillText("كتاب معتمد من المكتبة الوطنية التونسية · fekralibrary.tn",W/2,1008);
 var a=document.createElement("a");a.download="شهادة-"+name+".png";a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();
 say("🎓 تمّ تحميل شهادتك! شاركها وأشِر إلى @robotlouay");
}

/* صفحة القطعة / المشروع */
if(kind==="item"){
 var isDone=!!D.done[itemId];
 var box=el("div","rl-done");
 function drawDone(){box.innerHTML=(isDone?'<h3>✅ أحسنت! هذا '+S.unit+' في رصيدك</h3><p>'+count()+' من '+S.total+' · مستواك '+level()[1]+' '+level()[2]+'</p>':'<h3>هل أنهيت هذا ال'+S.unit+'؟</h3><p>سجّل إنجازك، اربح 10 نقاط، واقترب من شهادتك.</p>')+
  '<div class="rl-row"><button class="rl-btn'+(isDone?" ok":"")+'" type="button" id="rlDo">'+(isDone?"✓ تمّ — إلغاء":S.doneVerb)+'</button><button class="rl-btn ghost" type="button" id="rlShare">↗ شارك</button><button class="rl-btn ghost" type="button" id="rlMe">🏅 تقدّمي</button></div>';
  box.querySelector("#rlDo").onclick=function(){
   var before=level()[2];isDone=!isDone;
   if(isDone)D.done[itemId]=Date.now();else delete D.done[itemId];save(D);drawDone();drawFab();
   if(isDone){var after=level();if(after[2]!==before){confetti();say(after[1]+" مستوى جديد: "+after[2]+"!")}else say("+10 نقاط 🎉 "+count()+"/"+S.total);
    if(count()>=S.total){confetti();setTimeout(openPanel,900)}}
  };
  box.querySelector("#rlShare").onclick=function(){var u=location.href.split("#")[0],t=document.title;
   if(navigator.share)navigator.share({title:t,url:u}).catch(function(){});
   else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){say("✓ تمّ نسخ الرابط")});};
  box.querySelector("#rlMe").onclick=openPanel;
 }
 drawDone();
 var anchor=document.querySelector(".pn");
 if(!anchor){var gl=document.querySelectorAll("main a.btn.ghost");if(gl.length)anchor=gl[gl.length-1].parentElement;}
 if(anchor&&anchor.parentElement)anchor.parentElement.insertBefore(box,anchor);
 else (document.querySelector("main")||document.body).appendChild(box);

 var seen=false;try{seen=sessionStorage.getItem("rl_cta")}catch(e){}
 if(!seen){var cta=el("div","rl-cta",'<span>📘 أكمل رحلتك مع كتاب «'+S.other+'»، أو خذ الكتابين معاً</span><a href="'+STORE.pack+'" target="_blank" rel="noopener">🎁 الباقة بـ 60 د.ت</a><button type="button" aria-label="إغلاق">✕</button>');
  document.body.appendChild(cta);
  setTimeout(function(){cta.classList.add("on");document.body.classList.add("rl-hascta")},9000);
  cta.querySelector("button").onclick=function(){cta.classList.remove("on");document.body.classList.remove("rl-hascta");try{sessionStorage.setItem("rl_cta","1")}catch(e){}};}
}

/* الصفحة الرئيسية */
if(kind==="home"){
 var re=isArd?/(^|\/)c\/([^\/]+)\/?$/:/(^|\/)p\/(\d+)\/?$/;
 Array.prototype.forEach.call(document.querySelectorAll("a[href]"),function(a){
  var h=a.getAttribute("href"),r=h.match(re);if(!r)return;
  var id=isArd?r[2]:("0"+parseInt(r[2],10)).slice(-2);
  if(D.done[id]){a.classList.add("rl-donemark");if(!a.querySelector(".rl-tick")){var t=el("span","rl-tick","✓");t.setAttribute("aria-label","تمّ");a.appendChild(t)}}
 });
 var L=level(),c=count();
 var dash=el("section","rl-dash",
 '<div class="rl-grid"><div class="rl-box"><h3>🏅 لوحة تقدّمك</h3><div class="rl-small">'+c+' من '+S.total+' '+S.units+' · '+(c*10)+' نقطة · مستواك '+L[1]+' '+L[2]+'</div><div class="rl-bar"><i style="width:'+pct()+'%"></i></div>'+
 '<div class="rl-cont">'+(D.last?'<a class="rl-btn" style="text-decoration:none" href="'+esc(D.last.p)+'">↩ أكمل: '+esc((D.last.t||"").trim().slice(0,38))+'</a>':'<span class="rl-small">ابدأ بأي '+S.unit+'، ثم اضغط «'+S.doneVerb+'» في أسفل الصفحة.</span>')+'<button class="rl-btn ghost" type="button" id="rlOpen">الشارات والشهادة 🎓</button></div>'+
 '<h3 style="margin-top:20px">📱 كيف تستعمل المنصة؟</h3><div class="rl-steps"><div class="rl-step"><b>1</b>امسح رمز QR في صفحة الكتاب</div><div class="rl-step"><b>2</b>شاهد الفيديو وطبّق التوصيل</div><div class="rl-step"><b>3</b>انسخ الكود: Arduino IDE أو mBlock 5</div></div></div>'+
 '<div style="display:grid;gap:16px"><div class="rl-promo"><h3>📘 الخطوة التالية: «'+S.other+'»</h3><div>'+S.otherPitch+'</div><div class="rl-price">🎁 الكتابان معاً بـ <b>60 د.ت</b> بدل <s>65 د.ت</s> · الدفع عند الاستلام</div><a href="'+STORE.pack+'" target="_blank" rel="noopener">اطلب الباقة الآن</a><div class="rl-small" style="color:#fff;opacity:.85">أو <a href="'+S.otherUrl+'" target="_blank" rel="noopener" style="background:none;padding:0;color:#ffc90d;text-decoration:underline">الكتاب وحده</a> · <a href="'+S.otherSite+'" style="background:none;padding:0;color:#ffc90d;text-decoration:underline">تصفّح منصّته</a></div></div>'+
 '<div class="rl-box"><div class="rl-author"><div class="av">👨‍🔬</div><div><b>لؤي النصري · <span dir="ltr">@robotlouay</span></b><ul><li>🥇 الأول وطنياً في الروبوتيك 2023 و2025</li><li>🏅 المرتبة الأولى في المسابقة الوطنية للبحوث 2026</li><li>🎓 معتمد من عمادة المهندسين التونسيين</li></ul><span class="rl-chip">📚 معتمد من المكتبة الوطنية</span><span class="rl-chip">+400 قارئ</span></div></div></div></div></div>');
 var hero=document.querySelector("header.hero")||document.querySelector("header");
 if(hero&&hero.parentElement)hero.parentElement.insertBefore(dash,hero.nextSibling);
 else document.body.insertBefore(dash,rib.nextSibling);
 dash.querySelector("#rlOpen").onclick=openPanel;
}
})();
