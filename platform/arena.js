/* robotlouay — ساحة المنافسة: مسابقة على طريقة Kahoot + صيّاد الأخطاء + رتّب الكود
   لاعب واحد أو لاعبان على نفس الهاتف (وجهاً لوجه أو بالتناوب) */
(function(){
"use strict";
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
/* ---------- صوت ---------- */
var AC=null,muted=!!ls("rl_mute");
function tone(f,d,type,vol,delay){if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.18,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
var SND={ok:function(){tone(660,.12,"triangle");tone(990,.18,"triangle",.18,.1)},bad:function(){tone(200,.25,"sawtooth",.12)},tick:function(){tone(1200,.04,"square",.05)},
 win:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.22,"triangle",.2,i*.13)})},go:function(){tone(440,.1,"square",.1);tone(880,.16,"square",.1,.12)}};
/* ---------- إطار الساحة ---------- */
var A=el("div","ar");A.hidden=true;document.body.appendChild(A);
function open(h){A.innerHTML='<div class="ar-top"><button type="button" class="ar-x" aria-label="خروج">✕</button><span class="ar-t"></span><button type="button" class="ar-m" aria-label="الصوت">'+(muted?"🔇":"🔊")+'</button></div><div class="ar-body">'+h+'</div>';A.hidden=false;document.body.classList.add("rl-noscroll");
 A.querySelector(".ar-x").onclick=close;A.querySelector(".ar-m").onclick=function(){muted=!muted;ls("rl_mute",muted);this.textContent=muted?"🔇":"🔊"};return A.querySelector(".ar-body")}
function close(){clearInterval(TM);A.hidden=true;A.innerHTML="";document.body.classList.remove("rl-noscroll")}
function title(t){var x=A.querySelector(".ar-t");if(x)x.textContent=t}
var TM=null;
/* ---------- صور حقيقية للألعاب ---------- */
var PHK=[[/servo|سيرفو|السيرفو/i,"sg90"],[/tone\(|buzzer|بازر|البازر|صفّارة|صفارة|نغم/i,"buzzer"],[/hc-?sr04|ultrasonic|فوق الصوتية|المسافة/i,"hcsr04"],[/dht|الحرارة والرطوبة/i,"dht11"],[/lm35|درجة الحرارة/i,"lm35"],[/rgb/i,"rgbled"],[/lcd|liquidcrystal|شاشة/i,"lcd"],[/oled/i,"oled"],[/7-?seg|سبع قطع|7 قطع/i,"7seg"],[/stepper|خطوي|الخطوة/i,"stepper"],[/l298|l293|driver|سائق المحرك|مشغل المحرك/i,"l298n"],[/relay|ريلاي|المرحل|مرحل/i,"relay"],[/bluetooth|hc-?05|بلوتوث|البلوتوث/i,"hc05"],[/rfid|بطاقة/i,"rfid"],[/\bir\b|remote|الأشعة تحت الحمراء|ريموت/i,"ir"],[/pir|الحركة/i,"pir"],[/ldr|ضوئي|الضوء|العتمة/i,"ldr"],[/mq-?2|غاز|الدخان/i,"mq2"],[/soil|التربة/i,"soil"],[/solar|شمسي|الشمسية/i,"solar"],[/flame|اللهب|حريق/i,"flame"],[/esp32|wi-?fi|واي فاي/i,"esp32"],[/potentiometer|مقاومة متغيرة|البوتنشيومتر|analogread|تناظري|analog/i,"pot"],[/input_pullup|button|زر|الزر|ضغط/i,"button"],[/resistor|مقاومة|أوم|Ω/i,"resistor"],[/battery|بطارية|18650/i,"li18650b"],[/9v/i,"bat9v"],[/motor|محرك/i,"dc-motor"],[/pwm|analogwrite|شدة الإضاءة|شدّة/i,"led"],[/led|ليد|مصباح|يومض|blink/i,"led"],[/serial|التسلسلي|usb/i,"usb"],[/atmega|المتحكم/i,"atmega-dip"],[/breadboard|لوحة التجارب/i,"led-circuit"],[/uno|أردوينو|الأردوينو|arduino|pinmode|digitalwrite|setup|loop/i,"uno-r3"]];
function phFor(t){for(var i=0;i<PHK.length;i++)if(PHK[i][0].test(t))return "/38/platform/ph/"+PHK[i][1]+".webp";return null}
function pj(){var n=1+Math.floor(Math.random()*38);return "/38/platform/bk/38-"+(n<10?"0":"")+n+".webp"}
function strip(k){var h='<div class="ar-strip">',u={};for(var i=0;i<k;i++){var s=pj();if(u[s]){i--;continue}u[s]=1;h+='<img src="'+s+'" alt="" loading="lazy">'}return h+'</div>'}
function phImg(t,cls){var s=phFor(t)||pj();return '<div class="'+(cls||"ar-ph")+'"><img src="'+s+'" alt=""></div>'}

/* ---------- اختيار عدد اللاعبين ---------- */
function setup(name,desc,cb,faceMode){
 var b=open('<div class="ar-setup">'+strip(5)+'<h2>'+name+'</h2><p>'+desc+'</p><div class="ar-modes"><button type="button" data-n="1"><b>👤</b>لاعب واحد</button><button type="button" data-n="2"><b>👥</b>لاعبان '+(faceMode?'<small>وجهاً لوجه على نفس الهاتف</small>':'<small>بالتناوب على نفس الهاتف</small>')+'</button></div>'+
  '<div class="ar-names" hidden><input maxlength="14" placeholder="اسم اللاعب الأوّل" id="arN1"><input maxlength="14" placeholder="اسم اللاعب الثاني" id="arN2"><button type="button" class="ar-go">ابدأ ▶</button></div></div>');
 title(name);
 Array.prototype.forEach.call(b.querySelectorAll(".ar-modes button"),function(x){x.onclick=function(){var n=+x.dataset.n;
  if(n===1){SND.go();cb([{n:(ls("rl_name")||"أنت"),s:0}]);return}
  b.querySelector(".ar-names").hidden=false;b.querySelector(".ar-modes").hidden=true;b.querySelector("#arN1").focus();
  b.querySelector(".ar-go").onclick=function(){SND.go();cb([{n:b.querySelector("#arN1").value.trim()||"اللاعب 1",s:0},{n:b.querySelector("#arN2").value.trim()||"اللاعب 2",s:0}])}}})}
function podium(name,P,again){
 var sorted=P.slice().sort(function(a,b){return b.s-a.s}),tie=P.length>1&&P[0].s===P[1].s;
 var key="rl_best_"+name,best=ls(key)||0;if(sorted[0].s>best)ls(key,sorted[0].s);
 var b=open('<div class="ar-end"><div class="ar-trophy">🏆</div><h2>'+(P.length>1?(tie?"تعادل! 🤝":"الفائز: "+esc(sorted[0].n)):"نتيجتك")+'</h2>'+
  sorted.map(function(p,i){return '<div class="ar-score'+(i===0&&!tie?" w":"")+'"><span>'+(i===0&&!tie?"🥇":"🥈")+' '+esc(p.n)+'</span><b>'+p.s+'</b></div>'}).join("")+
  '<p class="ar-best">أفضل نتيجة على هذا الهاتف: <b>'+Math.max(best,sorted[0].s)+'</b></p><div class="ar-row"><button type="button" class="ar-btn" id="arAg">🔁 العب مرة أخرى</button><button type="button" class="ar-btn g" id="arOut">خروج</button></div>'+
  strip(4)+'<p class="ar-book">📖 كل الأسئلة من كتابيك «أساسيات الأردوينو» و«38 مشروع في شهر» — راجعهما لتتفوّق!</p></div>');
 title(name);SND.win();if(window.RL&&RL.confetti)RL.confetti();
 b.querySelector("#arAg").onclick=again;b.querySelector("#arOut").onclick=close}
function pass(p,cb){var b=open('<div class="ar-pass">'+phImg('', 'ar-ph big')+'<div class="ar-phone">📱</div><h2>دور '+esc(p.n)+'</h2><p>سلّم الهاتف إلى '+esc(p.n)+' ثم اضغط «جاهز».</p><button type="button" class="ar-btn">جاهز ▶</button></div>');b.querySelector("button").onclick=function(){SND.go();cb()}}

/* =========================================================
   1) مسابقة على طريقة Kahoot
   ========================================================= */
var SH=["▲","◆","●","■"];
function bank(){return Promise.all(["ard","38"].map(function(b){return fetch("/38/platform/data/"+b+".json").then(function(r){return r.json()}).catch(function(){return{quiz:{}}})})).then(function(ds){var all=[];ds.forEach(function(d){Object.keys(d.quiz||{}).forEach(function(k){(d.quiz[k]||[]).forEach(function(q){if(q&&q.o&&q.o.length>=2&&q.o.length<=4)all.push(q)})})});return all})}
function kahoot(){setup("مسابقة robotlouay ⚡","10 أسئلة سريعة من الكتابين. كلّما أجبت أسرع ربحت نقاطاً أكثر (حتى 1000 نقطة للسؤال).",function(P){bank().then(function(all){
 var qs=shuffle(all).slice(0,10),i=0,T=20,two=P.length>1;
 P.forEach(function(p){p.st=0});
 function half(pi,q){return '<div class="kh-half p'+pi+'"><div class="kh-pl"><b>'+esc(P[pi].n)+'</b><span class="kh-sc">'+P[pi].s+'</span><span class="kh-st"></span></div>'+phImg(q.q+' '+q.o.join(' '),'kh-ph')+'<div class="kh-q">'+esc(q.q)+'</div><div class="kh-opts">'+
  q.o.map(function(o,k){return '<button type="button" class="kh-o c'+k+'" data-p="'+pi+'" data-k="'+k+'"><i>'+SH[k]+'</i><span dir="auto">'+esc(o)+'</span></button>'}).join("")+'</div><div class="kh-msg"></div></div>'}
 function round(){if(i>=qs.length){podium("مسابقة robotlouay",P,kahoot);return}
  var q=qs[i],t0=Date.now(),ans={},left=T;
  var b=open('<div class="kh'+(two?" two":"")+'">'+(two?half(1,q):"")+'<div class="kh-mid"><span class="kh-n">'+(i+1)+'/'+qs.length+'</span><div class="kh-time"><i></i></div><span class="kh-left">'+T+'</span></div>'+half(0,q)+'</div>');
  title("مسابقة robotlouay");
  var bar=b.querySelector(".kh-time i"),lf=b.querySelector(".kh-left");
  clearInterval(TM);TM=setInterval(function(){left=Math.max(0,T-(Date.now()-t0)/1000);bar.style.width=(left/T*100)+"%";var s=Math.ceil(left);if(lf.textContent!=s){lf.textContent=s;if(s<=5&&s>0)SND.tick()}if(left<=0)reveal()},100);
  Array.prototype.forEach.call(b.querySelectorAll(".kh-o"),function(x){x.onclick=function(){var p=+x.dataset.p;if(ans[p]!=null)return;ans[p]={k:+x.dataset.k,t:(Date.now()-t0)/1000};
   var h=b.querySelector(".kh-half.p"+p);h.classList.add("done");x.classList.add("pick");h.querySelector(".kh-msg").textContent="✓ تمّ تسجيل إجابتك…";vib(15);
   if(Object.keys(ans).length===P.length)setTimeout(reveal,350)}});
  var done=false;
  function reveal(){if(done)return;done=true;clearInterval(TM);
   P.forEach(function(p,pi){var a=ans[pi],h=b.querySelector(".kh-half.p"+pi),ok=a&&a.k===q.a,gain=0;
    if(ok){p.st++;gain=Math.round(500+500*Math.max(0,1-a.t/T))+(p.st>=2?Math.min(500,(p.st-1)*100):0);p.s+=gain}else p.st=0;
    Array.prototype.forEach.call(h.querySelectorAll(".kh-o"),function(o){o.disabled=true;if(+o.dataset.k===q.a)o.classList.add("ok");else o.classList.add("dim")});
    h.classList.add(ok?"win":"lose");h.querySelector(".kh-msg").innerHTML=ok?'<b>صحيح! +'+gain+'</b>'+(p.st>=2?' 🔥 سلسلة '+p.st:''):(a?'<b>خطأ</b>':'<b>انتهى الوقت ⏱</b>');
    h.querySelector(".kh-sc").textContent=p.s;h.querySelector(".kh-st").textContent=p.st>=2?"🔥"+p.st:""});
   (P.some(function(p,pi){return ans[pi]&&ans[pi].k===q.a})?SND.ok:SND.bad)();
   setTimeout(function(){i++;round()},2200)}
 }
 round()})},true)}

/* =========================================================
   2) صيّاد الأخطاء
   ========================================================= */
var BUGS=[
 {c:["void setup() {","  pinMode(13, OUTPUT);","}","void loop() {","  digitalWrite(13, HIGH)","  delay(1000);","}"],b:4,e:"ينقص الفاصلة المنقوطة ; في آخر السطر."},
 {c:["void setup() {","  pinMode(9, INPUT);","}","void loop() {","  digitalWrite(9, HIGH);","}"],b:1,e:"لإشعال LED يجب أن يكون المنفذ OUTPUT وليس INPUT."},
 {c:["int x = analogRead(A0);","void setup() {","  Serial.begin(9600);","}","void loop() {","  if (x = 500) {","    Serial.println(\"!\");","  }","}"],b:5,e:"للمقارنة نستعمل == وليس = (التي تعني الإسناد)."},
 {c:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int v = digitalRead(A0);","  Serial.println(v);","  delay(200);","}"],b:4,e:"لقراءة قيمة الحساس التناظري نستعمل analogRead وليس digitalRead."},
 {c:["#include <Servo.h>","Servo s;","void setup() {","  s.attach(9);","}","void loop() {","  s.write(270);","}"],b:6,e:"السيرفو العادي يتحرّك من 0 إلى 180 درجة فقط."},
 {c:["void setup() {","  pinMode(3, OUTPUT);","}","void loop() {","  analogWrite(3, 300);","  delay(10);","}"],b:4,e:"قيمة analogWrite بين 0 و255 فقط."},
 {c:["void setup() {","  pinMode(13, OUTPUT);","}","void loop() {","  digitalWrite(13, HIGH);","  delay(1);","  digitalWrite(13, LOW);","  delay(1000);","}"],b:5,e:"delay بالميلي ثانية: 1 تعني جزءاً من الألف من الثانية، فلن ترى الضوء. الصحيح 1000."},
 {c:["void setup() {","  Serial.begin(9600);","}","void loop() {","  Serial.println(\"Hello\")","}"],b:4,e:"ينقص ; في آخر السطر."},
 {c:["int led = 13;","void setup() {","  pinMode(led, OUTPUT);","}","void loop() {","  digitalwrite(led, HIGH);","}"],b:5,e:"لغة الأردوينو حسّاسة لحالة الأحرف: digitalWrite بحرف W كبير."},
 {c:["void setup() {","  pinMode(2, INPUT_PULLUP);","  pinMode(13, OUTPUT);","}","void loop() {","  if (digitalRead(2) == HIGH) {","    digitalWrite(13, HIGH);","  }","}"],b:5,e:"مع INPUT_PULLUP يصبح الزر المضغوط LOW وليس HIGH."},
 {c:["void setup() {","  Serial.begin(9600);","}","void loop() {","  for (int i = 0; i < 10; i++)","    Serial.println(i);","  }","}"],b:4,e:"تنقص القوس { بعد for لتفتح الكتلة."},
 {c:["void setup() {","  pinMode(8, OUTPUT);","}","void loop() {","  tone(8, 440);","  delay(500);","  noTone(9);","  delay(500);","}"],b:6,e:"البازر على المنفذ 8، فيجب أن نكتب noTone(8)."}
];
function bughunt(){setup("صيّاد الأخطاء 🐞","في كل كود سطر واحد فيه خطأ. اضغط عليه بسرعة! كل لاعب يحصل على 6 أكواد.",function(P){
 var turns=[];P.forEach(function(p,pi){turns.push({p:pi,list:shuffle(BUGS).slice(0,6)})});var ti=0;
 function turn(){if(ti>=turns.length){podium("صيّاد الأخطاء",P,bughunt);return}var tr=turns[ti],i=0;
  function go(){if(i>=tr.list.length){ti++;if(ti<turns.length)pass(P[turns[ti].p],turn);else turn();return}
   var g=tr.list[i],t0=Date.now(),done=false;
   var b=open('<div class="bh"><div class="bh-hud"><span>'+esc(P[tr.p].n)+'</span><span>'+(i+1)+'/'+tr.list.length+'</span><b>'+P[tr.p].s+'</b></div>'+phImg(g.c.join(' '),'ar-ph sm')+'<h3>أين الخطأ؟ 🔍</h3><div class="bh-code" dir="ltr">'+g.c.map(function(l,k){return '<button type="button" data-k="'+k+'"><i>'+(k+1)+'</i><code>'+esc(l)+'</code></button>'}).join("")+'</div><div class="bh-msg"></div></div>');
   title("صيّاد الأخطاء");
   Array.prototype.forEach.call(b.querySelectorAll(".bh-code button"),function(x){x.onclick=function(){if(done)return;done=true;var k=+x.dataset.k,ok=k===g.b,t=(Date.now()-t0)/1000;
    b.querySelector('[data-k="'+g.b+'"]').classList.add("ok");if(!ok)x.classList.add("bad");
    var gain=ok?Math.round(300+700*Math.max(0,1-t/20)):0;P[tr.p].s+=gain;(ok?SND.ok:SND.bad)();vib(ok?20:[40,40,40]);
    b.querySelector(".bh-msg").innerHTML=(ok?'<b>✅ أحسنت! +'+gain+'</b>':'<b>❌ ليس هذا</b>')+'<p>'+esc(g.e)+'</p><button type="button" class="ar-btn">التالي ←</button>';
    b.querySelector(".bh-msg button").onclick=function(){i++;go()}}})}
  go()}
 if(P.length>1)pass(P[0],turn);else turn()})}

/* =========================================================
   3) رتّب الكود
   ========================================================= */
var SORT=[
 {t:"اجعل LED يومض (Blink)",c:["void setup() {","  pinMode(13, OUTPUT);","}","void loop() {","  digitalWrite(13, HIGH);","  delay(1000);","  digitalWrite(13, LOW);","  delay(1000);","}"]},
 {t:"اقرأ الحساس واطبع قيمته",c:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int v = analogRead(A0);","  Serial.println(v);","  delay(200);","}"]},
 {t:"حرّك السيرفو إلى 90 درجة",c:["#include <Servo.h>","Servo s;","void setup() {","  s.attach(9);","  s.write(90);","}","void loop() {","}"]},
 {t:"أشعل LED عند ضغط الزر",c:["void setup() {","  pinMode(2, INPUT_PULLUP);","  pinMode(13, OUTPUT);","}","void loop() {","  if (digitalRead(2) == LOW) {","    digitalWrite(13, HIGH);","  }","}"]},
 {t:"شغّل نغمة على البازر",c:["void setup() {","  pinMode(8, OUTPUT);","}","void loop() {","  tone(8, 440);","  delay(500);","  noTone(8);","  delay(500);","}"]},
 {t:"غيّر شدّة الإضاءة تدريجياً",c:["void setup() {","  pinMode(9, OUTPUT);","}","void loop() {","  for (int i = 0; i < 256; i++) {","    analogWrite(9, i);","    delay(10);","  }","}"]}
];
function sortcode(){setup("رتّب الكود 🧩","الأسطر مبعثرة! اضغط عليها بالترتيب الصحيح لتبني البرنامج. كل لاعب يحصل على 3 برامج.",function(P){
 var turns=[];P.forEach(function(p,pi){turns.push({p:pi,list:shuffle(SORT).slice(0,3)})});var ti=0;
 function turn(){if(ti>=turns.length){podium("رتّب الكود",P,sortcode);return}var tr=turns[ti],i=0;
  function go(){if(i>=tr.list.length){ti++;if(ti<turns.length)pass(P[turns[ti].p],turn);else turn();return}
   var g=tr.list[i],order=shuffle(g.c.map(function(l,k){return k})),built=[],errs=0,t0=Date.now();
   var b=open('<div class="sc"><div class="bh-hud"><span>'+esc(P[tr.p].n)+'</span><span>'+(i+1)+'/'+tr.list.length+'</span><b>'+P[tr.p].s+'</b></div>'+phImg(g.t+' '+g.c.join(' '),'ar-ph sm')+'<h3>🎯 '+esc(g.t)+'</h3><div class="sc-out" dir="ltr"></div><div class="sc-pool" dir="ltr">'+order.map(function(k){return '<button type="button" data-k="'+k+'"><code>'+esc(g.c[k].trim())+'</code></button>'}).join("")+'</div><div class="bh-msg"></div></div>');
   title("رتّب الكود");var out=b.querySelector(".sc-out");
   Array.prototype.forEach.call(b.querySelectorAll(".sc-pool button"),function(x){x.onclick=function(){var k=+x.dataset.k,need=built.length;
    if(g.c[k].trim()===g.c[need].trim()){built.push(k);x.remove();out.insertAdjacentHTML("beforeend",'<div class="sc-l"><i>'+(need+1)+'</i><code>'+esc(g.c[need])+'</code></div>');SND.tick();vib(10);
     if(built.length===g.c.length){var t=(Date.now()-t0)/1000,gain=Math.max(100,Math.round(1000-errs*120-t*8));P[tr.p].s+=gain;SND.ok();
      b.querySelector(".bh-msg").innerHTML='<b>✅ البرنامج كامل! +'+gain+'</b><p>'+(errs?errs+" محاولة خاطئة":"بدون أي خطأ 🏅")+'</p><button type="button" class="ar-btn">التالي ←</button>';b.querySelector(".bh-msg button").onclick=function(){i++;go()}}}
    else{errs++;x.classList.add("shake");SND.bad();vib([30,30,30]);setTimeout(function(){x.classList.remove("shake")},450)}}})}
  go()}
 if(P.length>1)pass(P[0],turn);else turn()})}

window.RLArena={kahoot:kahoot,bughunt:bughunt,sortcode:sortcode,ph:phImg};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-arena]");if(!b)return;e.preventDefault();window.RLArena[b.dataset.arena]()});
})();
