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
 var IW=1600,IH=1052,TY=124,BY=916;
 var PINS=[["SCL",600,TY],["SDA",642,TY],["AREF",684,TY],["GND",725,TY],["D13",767,TY],["D12",809,TY],["D11",851,TY],["D10",892,TY],["D9",934,TY],["D8",976,TY],
  ["D7",1043,TY],["D6",1085,TY],["D5",1126,TY],["D4",1168,TY],["D3",1210,TY],["D2",1251,TY],["D1",1294,TY],["D0",1332,TY],
  ["IOREF",789,BY],["RESET",830,BY],["3V3",872,BY],["5V",914,BY],["GND",956,BY],["GND",998,BY],["VIN",1039,BY],["A0",1121,BY],["A1",1163,BY],["A2",1204,BY],["A3",1247,BY],["A4",1289,BY],["A5",1331,BY]];
 var REG={tl:{t:"المنافذ الرقمية 8 → 13",x0:575,x1:1002,y0:92,y1:262,p:[0,10]},tr:{t:"المنافذ الرقمية 0 → 7",x0:1018,x1:1358,y0:92,y1:262,p:[10,18]},
  bp:{t:"منافذ الطاقة",x0:764,x1:1064,y0:792,y1:946,p:[18,25]},ba:{t:"المنافذ التناظرية",x0:1096,x1:1356,y0:792,y1:946,p:[25,31]}};
 var NOPE={SCL:1,SDA:1,AREF:1,IOREF:1,RESET:1};
 var conn={},sel=null,checks=0,solved=false;
 var sec=el("section","block rl-lab");sec.id="rl-lab";
 sec.innerHTML='<h2><i class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/></svg></i>مختبر التوصيل التفاعلي</h2>'+
 '<p class="rl-lab-in">وصّل القطع بنفسك كما في كتابك: اضغط على طرف القطعة ثم على منفذ اللوحة. اضغط <b>«تحقّق»</b> لنكتشف الأخطاء معاً، وعند النجاح يظهر لك الكود الخاص بهذا التوصيل.</p>'+
 '<div class="rl-lab-stage"><svg class="rl-wires" aria-hidden="true"></svg>'+
 '<div class="rl-uno"><img src="/38/platform/uno-board.webp" alt="لوحة Arduino UNO الحقيقية" draggable="false">'+
  PINS.map(function(p,i){return '<span class="rl-pin" data-i="'+i+'" data-b="'+p[0]+'" style="left:'+(p[1]/IW*100)+'%;top:'+(p[2]/IH*100)+'%"></span>'}).join("")+
  Object.keys(REG).map(function(k){var r=REG[k];return '<button type="button" class="rl-hz" data-r="'+k+'" aria-label="'+r.t+'" style="left:'+(r.x0/IW*100)+'%;top:'+(r.y0/IH*100)+'%;width:'+((r.x1-r.x0)/IW*100)+'%;height:'+((r.y1-r.y0)/IH*100)+'%"></button>'}).join("")+
  (usesExt?'<button type="button" class="rl-ext" data-b="12V">🔋 مصدر خارجي 12V</button>':'')+
  '<div class="rl-uno-tip">👆 اضغط على صف المنافذ لتكبيره</div></div>'+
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
  need.forEach(function(n){var b=conn[n.id];if(!b)return;var pe=q('[data-p="'+n.id+'"]'),be=q('.rl-uno [data-b="'+b+'"]')||q('[data-b="'+b+'"]');if(!pe||!be)return;
   var a=center(pe),c=center(be),col=wireColor(b,i++),y1=a.top,y2=c.y,dy=Math.max(40,(y1-y2)*.45);
   var st=n.state==="ok"?' class="ok"':n.state==="bad"?' class="bad"':"";
   h+='<path'+st+' d="M'+a.x+' '+y1+' C'+a.x+' '+(y1-dy)+' '+c.x+' '+(y2+dy)+' '+c.x+' '+y2+'" stroke="'+col+'"/>'+
      '<circle cx="'+c.x+'" cy="'+y2+'" r="4" fill="'+col+'"/><circle cx="'+a.x+'" cy="'+y1+'" r="4" fill="'+col+'"/>'});
  svg.innerHTML=h;
  Array.prototype.forEach.call(qa(".rl-pin"),function(p){p.classList.toggle("used",Object.keys(conn).some(function(k){return conn[k]===p.dataset.b}))});
  Array.prototype.forEach.call(qa(".rl-hz"),function(h){h.classList.toggle("pulse",!!sel)});
  Array.prototype.forEach.call(qa(".rl-pp"),function(p){var b=conn[p.dataset.p];p.classList.toggle("on",!!b);p.classList.toggle("sel",sel===p.dataset.p);$em(p,b)});
  q("#rlLabCount").textContent="وصّلت "+Object.keys(conn).length+" من "+need.length+" أسلاك";
 }
 function $em(p,b){var e=p.querySelector("em");e.textContent=b?("← "+(b==="12V"?"12V":b)):""}
 Array.prototype.forEach.call(qa(".rl-pp"),function(p){p.onclick=function(){if(solved)return;var id=p.dataset.p;
  if(conn[id]){delete conn[id];need.forEach(function(n){n.state=null});sel=null;draw();return}
  sel=sel===id?null:id;stage.classList.toggle("picking",!!sel);draw();if(sel){say("الآن اضغط على صف المنافذ في اللوحة ⬆️",1800);q(".rl-uno").scrollIntoView({behavior:"smooth",block:"center"})}}});
 function pick(b){if(solved)return;if(!sel){say("اختر أولاً طرف القطعة ⬇️",1600);return}
  conn[sel]=b;sel=null;stage.classList.remove("picking");need.forEach(function(n){n.state=null});try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}closeZoom();draw()}
 var zoom=el("div","rl-zoom");zoom.hidden=true;document.body.appendChild(zoom);
 function closeZoom(){zoom.hidden=true;zoom.innerHTML=""}
 zoom.addEventListener("click",function(e){if(e.target===zoom)closeZoom()});
 function openZoom(k){var r=REG[k],W=Math.min(innerWidth-24,520),sc=W/(r.x1-r.x0),H=(r.y1-r.y0)*sc;
  var h='<div class="rl-zc"><div class="rl-zh"><b>'+r.t+'</b><button type="button" class="rl-zx">✕</button></div><div class="rl-zs">'+(sel?"اختر المنفذ الذي يذهب إليه هذا الطرف":"اختر أولاً طرف القطعة من الأسفل")+'</div>'+
   '<div class="rl-zi" style="width:'+W+'px;height:'+H+'px"><img src="/38/platform/uno-board.webp" alt="" style="width:'+(IW*sc)+'px;left:'+(-r.x0*sc)+'px;top:'+(-r.y0*sc)+'px">';
  for(var i=r.p[0];i<r.p[1];i++){var p=PINS[i],x=(p[1]-r.x0)*sc,y=(p[2]-r.y0)*sc,off=NOPE[p[0]],lab=p[0].replace(/^D/,"");
   h+='<button type="button" class="rl-zp'+(off?" off":"")+(Object.keys(conn).some(function(c){return conn[c]===p[0]})?" used":"")+'" data-b="'+p[0]+'" style="left:'+x+'px;top:'+y+'px;width:'+(36*sc)+'px;height:'+(36*sc)+'px" '+(off?"disabled":"")+'></button>'+
      '<span class="rl-zl" style="left:'+x+'px;top:'+(p[2]===TY?y+26*sc+8:y-26*sc-22)+'px">'+lab+'</span>'}
  h+='</div></div>';zoom.innerHTML=h;zoom.hidden=false;
  zoom.querySelector(".rl-zx").onclick=closeZoom;
  Array.prototype.forEach.call(zoom.querySelectorAll(".rl-zp"),function(b){b.onclick=function(){if(!sel){say("اختر أولاً طرف القطعة ⬇️",1600);closeZoom();return}pick(b.dataset.b)}})}
 Array.prototype.forEach.call(qa(".rl-hz"),function(b){b.onclick=function(){openZoom(b.dataset.r)}});
 var ext=q(".rl-ext");if(ext)ext.onclick=function(){pick("12V")};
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
