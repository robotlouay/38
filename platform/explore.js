/* اكتشف لوحة Arduino UNO الحقيقية — اضغط على أي مكوّن لتعرف اسمه */
(function(){
"use strict";
var W=1600,H=1052;
var P=[
 {x:180,y:235,w:270,h:200,n:"منفذ USB",d:"الطريق بين الحاسوب والأردوينو: منه تأتي الكهرباء ومنه يصل البرنامج.",c:"usb",ph:"usb"},
 {x:250,y:752,w:240,h:150,n:"مقبس الطاقة DC",d:"توصّل فيه بطارية أو شاحناً (7–12 فولت) ليعمل الأردوينو دون حاسوب.",c:"dc-jack",ph:"dc-jack"},
 {x:330,y:105,w:120,h:110,n:"زر إعادة التشغيل Reset",d:"يجعل البرنامج يبدأ من الأوّل، مثل إعادة تشغيل اللعبة.",c:"reset"},
 {x:752,y:612,w:590,h:160,n:"المتحكّم الدقيق ATmega328P",d:"عقل الأردوينو: يقرأ الحساسات، ينفّذ برنامجك، ويعطي الأوامر.",c:"mcu",ph:"atmega-dip"},
 {x:558,y:352,w:100,h:95,n:"شريحة USB (ATmega16U2)",d:"المترجم بين الحاسوب والأردوينو أثناء رفع البرنامج.",c:"usb-chip"},
 {x:500,y:500,w:185,h:78,n:"الكريستال 16MHz",d:"ساعة اللوحة: يدقّ 16 مليون مرة في الثانية ليضبط سرعة العقل.",c:"mcu"},
 {x:335,y:625,w:145,h:110,n:"منظّم الجهد",d:"الحارس الذي يعطي اللوحة 5 فولت بالضبط مهما كانت البطارية.",c:"usb-chip"},
 {x:528,y:755,w:240,h:115,n:"مكثّفات التنعيم",d:"خزّانات صغيرة للكهرباء تجعل التيار هادئاً ومستقرّاً.",c:"power-header"},
 {x:688,y:262,w:85,h:42,n:"المؤشر L",d:"ضوء موصول بالمنفذ 13: يومض مع أوّل برنامج Blink.",c:"leds"},
 {x:665,y:352,w:110,h:72,n:"مؤشرا TX و RX",d:"يومضان عندما يرسل الأردوينو أو يستقبل بيانات.",c:"txrx",ph:"txrx"},
 {x:1195,y:340,w:110,h:52,n:"مؤشر التشغيل ON",d:"يضيء عندما تصل الكهرباء إلى اللوحة.",c:"leds"},
 {x:1295,y:430,w:100,h:140,n:"منفذ ICSP",d:"باب سرّي لبرمجة العقل مباشرة دون USB.",c:"icsp",ph:"icsp"},
 {x:520,y:172,w:130,h:82,n:"منفذ ICSP لشريحة USB",d:"لبرمجة شريحة USB نفسها، ويستعمله المحترفون فقط.",c:"icsp"},
 {x:570,y:98,w:790,h:58,n:"المنافذ الرقمية D0–D13",d:"كل منفذ مثل مفتاح نور: إمّا مُشعل HIGH أو مطفأ LOW. ما عليه ~ يدعم PWM.",c:"digital",ph:"digital-pins"},
 {x:1090,y:890,w:270,h:55,n:"المنافذ التناظرية A0–A5",d:"تقيس «كم»: كم الضوء؟ كم الحرارة؟ من 0 إلى 1023.",c:"analog",ph:"analog-pins"},
 {x:325,y:488,w:62,h:95,n:"الفيوز الذاتي (Polyfuse)",d:"يحمي منفذ USB في حاسوبك: يقطع التيار إذا زاد عن 500mA ثم يعود وحده.",c:"usb"},
 {x:580,y:892,w:110,h:50,n:"ديود الحماية M7",d:"يمنع الكهرباء من الرجوع في الاتجاه الخاطئ إذا عكست البطارية.",c:"dc-jack"},
 {x:722,y:890,w:345,h:55,n:"منافذ الطاقة",d:"محطّة الكهرباء: 5V و3.3V وGND وVin لتغذية الحساسات.",c:"power-header"}
];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function mount(box){
 if(!box||box.dataset.on)return;box.dataset.on=1;
 box.innerHTML='<div class="rl-ex-h"><h3>🔍 اكتشف لوحة Arduino UNO الحقيقية</h3><p>اضغط على أي مكوّن في اللوحة لتعرف اسمه ووظيفته.</p></div>'+
  '<div class="rl-ex-b"><img src="/38/platform/uno-board.webp" alt="لوحة Arduino UNO حقيقية" draggable="false">'+
  P.map(function(p,i){return '<button type="button" class="rl-ex-hs" data-i="'+i+'" aria-label="'+esc(p.n)+'" style="left:'+(p.x/W*100)+'%;top:'+(p.y/H*100)+'%;width:'+(p.w/W*100)+'%;height:'+(p.h/H*100)+'%"><i></i></button>'}).join("")+
  '</div><div class="rl-ex-info" aria-live="polite"><span class="rl-ex-hint">👆 ابدأ بالضغط على الشريحة الكبيرة السوداء</span></div><div class="rl-ex-prog"></div>';
 var seen={},info=box.querySelector(".rl-ex-info"),prog=box.querySelector(".rl-ex-prog");
 function upd(){var n=Object.keys(seen).length;prog.innerHTML='<div class="rl-bar sm"><i style="width:'+Math.round(n*100/P.length)+'%"></i></div><small>اكتشفت '+n+' من '+P.length+' مكوّناً'+(n===P.length?' 🏆 أحسنت! تعرف اللوحة كاملة':'')+'</small>';
  if(n===P.length&&window.RL&&RL.confetti&&!box.dataset.win){box.dataset.win=1;RL.confetti()}}
 Array.prototype.forEach.call(box.querySelectorAll(".rl-ex-hs"),function(b){b.onclick=function(){
  var p=P[+b.dataset.i];seen[b.dataset.i]=1;
  Array.prototype.forEach.call(box.querySelectorAll(".rl-ex-hs"),function(x){x.classList.toggle("on",x===b)});b.classList.add("seen");
  info.innerHTML='<div class="rl-ex-card">'+(p.ph?'<img src="/38/platform/ph/'+p.ph+'.webp" alt="">':'')+'<div><b>'+esc(p.n)+'</b><p>'+esc(p.d)+'</p><a href="/38/arduino/c/'+p.c+'/">شاهد الشرح بالفيديو ←</a></div></div>';
  try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}upd()}});
 upd();
}
function init(){Array.prototype.forEach.call(document.querySelectorAll(".rl-explore"),mount)}
if(document.readyState!=="loading")init();
document.addEventListener("rl:ready",init);document.addEventListener("rl:page",init);
window.RLExplore=init;
})();
