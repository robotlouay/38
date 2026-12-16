/* مختبر التوصيل التفاعلي — robotlouay */
(function(){
"use strict";
var RL=window.RL||{};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function say(t,ms){if(RL.say)RL.say(t,ms)}
var COLORS=["#f97316","#2563eb","#16a34a","#a855f7","#eab308","#0891b2","#db2777","#65a30d","#7c3aed","#ea580c"];
function wireColor(t,i){if(t==="GND")return"#111827";if(t==="5V"||t==="VIN"||t==="12V")return"#dc2626";if(t==="3V3")return"#f59e0b";return COLORS[i%COLORS.length]}
function init(){
 var dn=document.getElementById("rl-labdata");if(!dn||document.getElementById("rl-lab"))return;
 var L;try{L=JSON.parse(dn.textContent)}catch(e){return}
 var itemId=(location.pathname.match(/\/(?:c|p)\/([^\/]+)/)||[])[1]||"x";
 var need=[];L.parts.forEach(function(p,pi){p.p.forEach(function(q,qi){need.push({id:pi+"-"+qi,part:pi,l:q.l,t:q.t,r:q.r})})});
 var usesExt=need.some(function(n){return n.t==="12V"}),uses33=need.some(function(n){return n.t==="3V3"});
 var digital=[];for(var i=13;i>=0;i--)digital.push("D"+i);
 var power=["5V"].concat(uses33?["3V3"]:[]).concat(["GND","VIN"]).concat(usesExt?["12V"]:[]),analog=["A0","A1","A2","A3","A4","A5"];
 var conn={},sel=null,checks=0,solved=false;
 var sec=el("section","block rl-lab");sec.id="rl-lab";
 sec.innerHTML='<h2><i class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/></svg></i>مختبر التوصيل التفاعلي</h2>'+
 '<p class="rl-lab-in">وصّل القطع بنفسك كما في كتابك: اضغط على طرف القطعة ثم على منفذ اللوحة. اضغط <b>«تحقّق»</b> لنكتشف الأخطاء معاً، وعند النجاح يظهر لك الكود الخاص بهذا التوصيل.</p>'+
 '<div class="rl-lab-stage"><svg class="rl-wires" aria-hidden="true"></svg>'+
 '<div class="rl-uno"><div class="rl-uno-h"><span class="rl-uno-logo">∞</span><b>ARDUINO UNO</b></div>'+
 '<div class="rl-pg"><small>المنافذ الرقمية</small><div class="rl-pins d">'+digital.map(function(p){return '<button type="button" class="rl-pin" data-b="'+p+'">'+p.replace("D","")+'</button>'}).join("")+'</div></div>'+
 '<div class="rl-pg2"><div class="rl-pg"><small>الطاقة</small><div class="rl-pins p">'+power.map(function(p){return '<button type="button" class="rl-pin pw'+(p==="GND"?" g":"")+'" data-b="'+p+'">'+(p==="12V"?"12V خارجي":p)+'</button>'}).join("")+'</div></div>'+
 '<div class="rl-pg"><small>التناظرية</small><div class="rl-pins a">'+analog.map(function(p){return '<button type="button" class="rl-pin" data-b="'+p+'">'+p+'</button>'}).join("")+'</div></div></div></div>'+
 '<div class="rl-parts">'+L.parts.map(function(p,pi){return '<div class="rl-part">'+(p.ph?'<img src="/38/platform/ph/'+p.ph+'.webp" alt="" loading="lazy">':'<span class="rl-part-ic" style="background:'+(p.c||"#e2e8f0")+'"></span>')+
  '<div class="rl-part-b"><b>'+esc(p.n)+'</b><small dir="ltr">'+esc(p.e)+'</small><div class="rl-ppins">'+p.p.map(function(q,qi){return '<button type="button" class="rl-pp" data-p="'+pi+"-"+qi+'"><span>'+esc(q.l)+'</span>'+(q.r&&/\d/.test(q.r)?'<i>'+esc(q.r)+'</i>':'')+'<em></em></button>'}).join("")+'</div></div></div>'}).join("")+'</div></div>'+
 '<div class="rl-lab-bar"><span id="rlLabCount"></span><div class="rl-row"><button class="rl-btn" type="button" id="rlLabCheck">⚡ تحقّق من التوصيل</button><button class="rl-btn ghost" type="button" id="rlLabReset">↺ من جديد</button><button class="rl-btn ghost" type="button" id="rlLabHint" hidden>💡 تلميح</button></div></div>'+
 '<div id="rlLabMsg" class="rl-lab-msg" hidden></div><div id="rlLabCode" class="rl-lab-code" hidden></div>';
 var anchor=document.getElementById("wiring")||document.getElementById("src")||document.getElementById("code");
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);else(document.querySelector("main")||document.body).appendChild(sec);
 var svg=sec.querySelector(".rl-wires"),stage=sec.querySelector(".rl-lab-stage");
 function q(s){return sec.querySelector(s)}function qa(s){return sec.querySelectorAll(s)}
 function center(n){var r=n.getBoundingClientRect(),s=stage.getBoundingClientRect();return{x:r.left-s.left+r.width/2,y:r.top-s.top+r.height/2,top:r.top-s.top,bot:r.bottom-s.top}}
 function draw(){
  var s=stage.getBoundingClientRect();svg.setAttribute("viewBox","0 0 "+s.width+" "+s.height);svg.setAttribute("width",s.width);svg.setAttribute("height",s.height);
  var h="",i=0;
  need.forEach(function(n){var b=conn[n.id];if(!b)return;var pe=q('[data-p="'+n.id+'"]'),be=q('[data-b="'+b+'"]');if(!pe||!be)return;
   var a=center(pe),c=center(be),col=wireColor(b,i++),y1=a.top,y2=c.bot,dy=Math.max(40,(y1-y2)*.45);
   var st=n.state==="ok"?' class="ok"':n.state==="bad"?' class="bad"':"";
   h+='<path'+st+' d="M'+a.x+' '+y1+' C'+a.x+' '+(y1-dy)+' '+c.x+' '+(y2+dy)+' '+c.x+' '+y2+'" stroke="'+col+'"/>'+
      '<circle cx="'+c.x+'" cy="'+y2+'" r="4" fill="'+col+'"/><circle cx="'+a.x+'" cy="'+y1+'" r="4" fill="'+col+'"/>'});
  svg.innerHTML=h;
  Array.prototype.forEach.call(qa(".rl-pin"),function(p){p.classList.toggle("used",Object.keys(conn).some(function(k){return conn[k]===p.dataset.b}))});
  Array.prototype.forEach.call(qa(".rl-pp"),function(p){var b=conn[p.dataset.p];p.classList.toggle("on",!!b);p.classList.toggle("sel",sel===p.dataset.p);$em(p,b)});
  q("#rlLabCount").textContent="وصّلت "+Object.keys(conn).length+" من "+need.length+" أسلاك";
 }
 function $em(p,b){var e=p.querySelector("em");e.textContent=b?("← "+(b==="12V"?"12V":b)):""}
 Array.prototype.forEach.call(qa(".rl-pp"),function(p){p.onclick=function(){if(solved)return;var id=p.dataset.p;
  if(conn[id]){delete conn[id];need.forEach(function(n){n.state=null});sel=null;draw();return}
  sel=sel===id?null:id;stage.classList.toggle("picking",!!sel);draw();if(sel)say("الآن اختر منفذ اللوحة ⬆️",1600)}});
 Array.prototype.forEach.call(qa(".rl-pin"),function(p){p.onclick=function(){if(solved)return;if(!sel){say("اختر أولاً طرف القطعة ⬇️",1600);return}
  conn[sel]=p.dataset.b;sel=null;stage.classList.remove("picking");need.forEach(function(n){n.state=null});try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}draw()}});
 q("#rlLabReset").onclick=function(){conn={};sel=null;solved=false;need.forEach(function(n){n.state=null});q("#rlLabMsg").hidden=true;q("#rlLabCode").hidden=true;sec.classList.remove("win");draw()};
 q("#rlLabHint").onclick=function(){var n=need.filter(function(n){return conn[n.id]!==n.t})[0];if(!n)return;
  var p=L.parts[n.part];msg("💡 تلميح: الطرف «"+n.l+"» في «"+p.n+"» يذهب إلى المنفذ <b dir=\"ltr\">"+n.t+"</b>"+(n.r&&/\d/.test(n.r)?" (عبر "+esc(n.r)+")":"")+". راجع مخطط التوصيل في كتابك.","info")};
 function msg(h,c){var m=q("#rlLabMsg");m.className="rl-lab-msg "+(c||"");m.innerHTML=h;m.hidden=false}
 q("#rlLabCheck").onclick=function(){
  var miss=need.filter(function(n){return !conn[n.id]}),bad=need.filter(function(n){return conn[n.id]&&conn[n.id]!==n.t});
  need.forEach(function(n){n.state=conn[n.id]?(conn[n.id]===n.t?"ok":"bad"):null});draw();checks++;
  if(!miss.length&&!bad.length){win();return}
  var h='<b>'+(bad.length?"⚠️ وجدنا "+bad.length+" خطأ في التوصيل":"🔌 بقي "+miss.length+" أسلاك")+'</b><ul>';
  bad.slice(0,4).forEach(function(n){var p=L.parts[n.part];h+='<li>✗ «'+esc(n.l)+'» من «'+esc(p.n)+'» موصول بـ <b dir="ltr">'+conn[n.id]+'</b> — '+(n.t==="GND"?"هذا الطرف يحتاج الأرضي":n.t==="5V"||n.t==="3V3"?"هذا طرف تغذية":"ليس المنفذ الصحيح")+'</li>'});
  if(miss.length)h+='<li>○ أطراف لم توصَّل بعد: '+miss.slice(0,4).map(function(n){return "«"+esc(n.l)+"»"}).join("، ")+'</li>';
  h+='</ul><small>لو شغّلت الدارة هكذا: '+(bad.some(function(n){return n.t==="GND"||conn[n.id]==="5V"&&n.t!=="5V"})?"قد تتلف القطعة أو اللوحة! 🔥":"لن يعمل المشروع كما يجب.")+'</small>';
  msg(h,"bad");if(checks>=2)q("#rlLabHint").hidden=false;try{navigator.vibrate&&navigator.vibrate([40,40,40])}catch(e){}
 };
 function win(){solved=true;sec.classList.add("win");
  if(RL.confetti)RL.confetti();try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch(e){}
  var D=RL.D;if(D){D.lab=D.lab||{};if(!D.lab[itemId]){D.lab[itemId]=Date.now();RL.save&&RL.save();say("⚡ +20 نقطة: توصيل صحيح!",3000)}}
  msg('<b>⚡ ممتاز! التوصيل صحيح 100%</b><br>أطفئ الكهرباء دائماً قبل التعديل، ثم ارفع الكود التالي إلى لوحتك. '+(checks<=1?"🏅 من المحاولة الأولى!":""),"ok");
  var pre=document.querySelector("#src pre, #code pre, main pre"),box=q("#rlLabCode");
  if(pre){var code=pre.innerText;box.innerHTML='<div class="rl-lab-code-h"><b>💻 الكود الخاص بتوصيلك</b><button class="rl-btn sm" type="button" id="rlLabCopy">نسخ</button></div><pre dir="ltr"></pre><p class="rl-small">📖 شرح الكود سطراً بسطر في كتابك المطبوع.</p>';
   box.querySelector("pre").textContent=code;box.hidden=false;
   q("#rlLabCopy").onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(code).then(function(){say("✓ تمّ نسخ الكود")})}}
  // simulate: LEDs glow
  Array.prototype.forEach.call(qa(".rl-part-ic"),function(d){d.classList.add("glow")});
 }
 draw();addEventListener("resize",draw);setTimeout(draw,400);
 if(window.ResizeObserver)new ResizeObserver(draw).observe(stage);
}
if(document.readyState!=="loading")init();
document.addEventListener("rl:page",init);
})();
