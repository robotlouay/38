/* robotlouay — حقيبة الأستاذ: درس + شرائح + ورقة عمل لكل مشروع */
(function(){
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ub(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
var box,L=[];
function wait(cb){if(window.RL&&RL.decrypt)cb();else setTimeout(function(){wait(cb)},150)}
function start(){box=document.getElementById("tk");if(!box)return;wait(function(){
 if(!RL.hasKey()){box.innerHTML='<div class="tk-lock"><img src="/38/platform/book-38.webp" alt=""><h2>🔒 حقيبة الأستاذ لأصحاب الكتاب</h2><p>أجب عن سؤال من كتاب «38 مشروع في شهر» لتفتح 38 درساً جاهزاً بالشرائح وأوراق العمل.</p><button class="rl-btn" id="tkOpen" type="button">🔑 افتح الحقيبة</button></div>';
  document.getElementById("tkOpen").onclick=function(){RL.unlock(function(){location.reload()})};return}
 var dEl=document.getElementById("tkData");RL.decrypt(dEl.dataset.iv,dEl.dataset.ct).then(function(t){if(!t){box.innerHTML='<div class="tk-lock">تعذّر فتح الحقيبة. أعد تحميل الصفحة.</div>';return}L=JSON.parse(t);list()})})}
function list(){box.innerHTML='<input class="tk-search" id="tkQ" placeholder="🔍 ابحث عن مشروع أو قطعة…"><div class="tk-grid">'+L.map(function(l){return '<button class="tk-card" type="button" data-i="'+l.id+'"><img src="/38/platform/bk/38-'+l.id+'.webp" alt="" loading="lazy"><b>'+l.n+'. '+esc(l.t)+'</b><small>'+l.lv+' · ⏱ '+l.T+' دقيقة · 📖 ص '+(l.pg||"")+'</small></button>'}).join("")+'</div>';
 box.querySelectorAll(".tk-card").forEach(function(b){b.onclick=function(){lesson(b.dataset.i)}});
 document.getElementById("tkQ").oninput=function(){var q=this.value.trim();box.querySelectorAll(".tk-card").forEach(function(b){var l=L.find(function(x){return x.id===b.dataset.i});b.style.display=!q||(l.t+l.en+l.parts.join(" ")).indexOf(q)>=0||(l.t+l.en+l.parts.join(" ")).toLowerCase().indexOf(q.toLowerCase())>=0?"":"none"})}}
function lesson(id){var l=L.find(function(x){return x.id===id});scrollTo(0,0);
 box.innerHTML='<div class="tk-l"><button class="rl-btn ghost" id="tkBack" type="button">→ كل الدروس</button><h2>الدرس '+l.n+': '+esc(l.t)+'</h2><div class="rl-small" dir="ltr" style="text-align:right">'+esc(l.en)+'</div>'+
  '<div class="tk-meta"><span>🎚 '+l.lv+'</span><span>⏱ '+l.T+' دقيقة</span><span>📖 صفحة '+(l.pg||"")+'</span><span>🧩 '+l.parts.length+' قطع</span></div>'+
  '<div class="tk-acts"><button class="s" id="tkS" type="button">📽 شرائح العرض</button><button class="w" id="tkW" type="button">🖨 ورقة عمل</button><button class="b" id="tkP" type="button">📄 مخطط الحصة</button></div>'+
  '<div class="tk-sec"><h3>🎯 أهداف الحصة</h3><ul>'+l.obj.map(function(o){return '<li>'+esc(o)+'</li>'}).join("")+'</ul></div>'+
  '<div class="tk-sec"><h3>⏱ سير الحصة بالدقائق</h3><div class="tk-flow">'+l.flow.map(function(f){return '<div><b>'+f[0]+'</b><span>'+esc(f[2])+'</span><i>'+f[1]+' د</i></div>'}).join("")+'</div></div>'+
  '<div class="tk-sec"><h3>🧩 القطع لكل مجموعة</h3><ul>'+l.parts.map(function(p){return '<li>'+esc(p[0])+' <small dir="ltr">('+esc(p[1])+')</small></li>'}).join("")+'</ul></div>'+
  (l.pins.length?'<div class="tk-sec"><h3>🔌 جدول التوصيل</h3><table><tr><th>القطعة</th><th>الطرف</th><th>إلى</th></tr>'+l.pins.map(function(p){return '<tr><td>'+esc(p[0])+'</td><td>'+esc(p[1])+'</td><td dir="ltr">'+esc(p[2])+'</td></tr>'}).join("")+'</table></div>':'')+
  '<div class="tk-sec"><h3>🪜 خطوات الشرح</h3><ol>'+l.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol></div>'+
  (l.code?'<div class="tk-sec"><h3>💻 الكود</h3><pre>'+esc(l.code)+'</pre></div>':'')+
  '<div class="tk-sec"><h3>🚀 تحدّيات للمتفوّقين</h3><ul>'+l.chal.map(function(c){return '<li>'+esc(c)+'</li>'}).join("")+'</ul></div>'+
  '<div class="tk-sec"><h3>✅ أسئلة التقييم</h3><ol>'+l.quiz.map(function(q){return '<li>'+esc(q.q)+'<br><small>الإجابة: <b>'+esc(q.o[q.a])+'</b></small></li>'}).join("")+'</ol></div>'+
  '<p class="rl-small">📖 المرجع الأساسي للتلاميذ: كتاب «38 مشروع في شهر» — صفحة '+(l.pg||"")+'. كل تلميذ يمسح رمز QR في الصفحة ليشاهد الفيديو.</p></div>';
 document.getElementById("tkBack").onclick=list;document.getElementById("tkS").onclick=function(){slides(l)};document.getElementById("tkW").onclick=function(){sheet(l)};document.getElementById("tkP").onclick=function(){window.print()}}
function slides(l){var S=[];
 S.push('<img src="/38/platform/bk/38-'+l.id+'.webp" alt=""><h1>'+esc(l.t)+'</h1><p>الدرس '+l.n+' · '+l.lv+' · كتاب «38 مشروع في شهر» ص '+(l.pg||"")+'</p>');
 S.push('<h2>🤔 أين نجده في حياتنا؟</h2><p>'+esc(l.intro)+'</p>');
 S.push('<h2>🎯 ماذا سنتعلّم اليوم؟</h2><ul>'+l.obj.map(function(o){return '<li>'+esc(o)+'</li>'}).join("")+'</ul>');
 S.push('<h2>🧩 القطع</h2><ul>'+l.parts.map(function(p){return '<li>'+esc(p[0])+' <small dir="ltr">'+esc(p[1])+'</small></li>'}).join("")+'</ul>');
 if(l.pins.length)S.push('<h2>🔌 التوصيل</h2><ul>'+l.pins.slice(0,10).map(function(p){return '<li>'+esc(p[0])+' — '+esc(p[1])+' ← <b dir="ltr">'+esc(p[2])+'</b></li>'}).join("")+'</ul><p>📖 المخطط الكامل في صفحة '+((l.pg||0)+1)+' من الكتاب</p>');
 S.push('<h2>🪜 كيف يعمل؟</h2><ol>'+l.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol>');
 if(l.code)S.push('<h2>💻 الكود</h2><pre>'+esc(l.code.split("\n").slice(0,28).join("\n"))+'</pre>');
 l.quiz.slice(0,3).forEach(function(q,i){var C=["#e11d48","#2563eb","#d97706","#059669"];S.push('<h2>❓ سؤال '+(i+1)+'</h2><p>'+esc(q.q)+'</p><div class="opt">'+q.o.map(function(o,k){return '<div style="background:'+C[k]+'">'+esc(o)+'</div>'}).join("")+'</div>')});
 S.push('<h2>🚀 التحدّي</h2><ul>'+l.chal.map(function(c){return '<li>'+esc(c)+'</li>'}).join("")+'</ul>');
 S.push('<h1>👏 أحسنتم!</h1><p>امسحوا رمز QR في صفحة '+(l.pg||"")+' من الكتاب لمشاهدة الفيديو في المنزل</p><p style="opacity:.7">robotlouay · لؤي النصري</p>');
 var i=0,w=document.createElement("div");w.className="tk-show";document.body.appendChild(w);
 function draw(){w.innerHTML='<span class="tk-brand">robotlouay</span><div class="tk-slide">'+S[i]+'</div><div class="tk-bar"><button type="button" id="tsX">✕</button><button type="button" id="tsP">→</button><span dir="ltr">'+(i+1)+' / '+S.length+'</span><button type="button" id="tsF">⛶</button><button type="button" id="tsN">←</button></div>';
  w.querySelector("#tsX").onclick=function(){if(document.fullscreenElement)document.exitFullscreen();w.remove();document.removeEventListener("keydown",kd)};
  w.querySelector("#tsP").onclick=function(){if(i>0){i--;draw()}};w.querySelector("#tsN").onclick=function(){if(i<S.length-1){i++;draw()}};
  w.querySelector("#tsF").onclick=function(){if(w.requestFullscreen)w.requestFullscreen()}}
 function kd(e){if(e.key==="ArrowLeft"||e.key===" "){if(i<S.length-1){i++;draw()}}else if(e.key==="ArrowRight"){if(i>0){i--;draw()}}else if(e.key==="Escape")w.querySelector("#tsX").click()}
 document.addEventListener("keydown",kd);
 var sx=0;w.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});w.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){if(dx>0&&i<S.length-1)i++;else if(dx<0&&i>0)i--;draw()}});
 draw()}
function sheet(l){var w=document.querySelector(".tk-ws");if(!w){w=document.createElement("div");w.className="tk-ws";document.body.appendChild(w)}
 w.innerHTML='<h1>ورقة عمل — الدرس '+l.n+': '+esc(l.t)+'</h1><p>الاسم واللقب: ............................ القسم: .............. التاريخ: ..............</p>'+
  '<h3>1) اكتب اسم كل قطعة ودورها في المشروع</h3><table><tr><th>القطعة</th><th>دورها</th></tr>'+l.parts.map(function(p){return '<tr><td>'+esc(p[0])+'</td><td></td></tr>'}).join("")+'</table>'+
  (l.pins.length?'<h3>2) أكمل جدول التوصيل (انظر صفحة '+((l.pg||0)+1)+' من الكتاب)</h3><table><tr><th>القطعة</th><th>الطرف</th><th>المنفذ في الأردوينو</th></tr>'+l.pins.map(function(p){return '<tr><td>'+esc(p[0])+'</td><td>'+esc(p[1])+'</td><td></td></tr>'}).join("")+'</table>':'')+
  '<h3>3) أسئلة</h3>'+l.quiz.slice(0,4).map(function(q,i){return '<p><b>'+(i+1)+'.</b> '+esc(q.q)+'<br>'+q.o.map(function(o){return '☐ '+esc(o)}).join(" &nbsp; ")+'</p>'}).join("")+
  '<h3>4) تحدٍّ: كيف تطوّر هذا المشروع؟</h3><div class="ln"></div><div class="ln"></div><div class="ln"></div>'+
  '<h3>5) بطاقة خروج: أهمّ شيء تعلّمته اليوم</h3><div class="ln"></div><div class="ln"></div><p style="margin-top:14px;font-size:12px">كتاب «38 مشروع في شهر» — لؤي النصري · robotlouay</p>';
 document.body.classList.add("tk-printing");setTimeout(function(){window.print();setTimeout(function(){document.body.classList.remove("tk-printing")},500)},200)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
