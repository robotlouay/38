/* robotlouay — فلتر حماية النصوص (أطفال من 8 سنوات): كلام بذيء، شتم، تهديد، روابط، أرقام هواتف */
(function(){
function norm(s){
 s=(s||"").toLowerCase();
 s=s.replace(/[\u064B-\u065F\u0670\u0640]/g,"");            // تشكيل وتطويل
 s=s.replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
 // أرقام عربيزي شائعة
 s=s.replace(/3/g,"ع").replace(/7/g,"ح").replace(/9/g,"ق").replace(/5/g,"خ").replace(/8/g,"غ");
 s=s.replace(/[@$]/g,"a").replace(/0/g,"o").replace(/1/g,"i");
 s=s.replace(/(.)\1{2,}/g,"$1");                              // حروف مكرّرة
 return s;
}
function squash(s){return norm(s).replace(/[^a-z\u0621-\u064a]/g,"")}
/* كلمات ممنوعة. SUB تُفحص داخل النص كله (حتى مع الفراغات/الرموز). WHOLE تُفحص ككلمة كاملة فقط (لتفادي حجب كلمات تقنية مثل «الكترونيك» و«موتور») */
var SUB=["حمار","خنزير","حقير","وسخ","قذر","زبال","غبي","احمق","تافه","منحط","سافل","ساقط","عاهر","شرموط","قحب","منيوك","متناك","طيز","لوطي","خول","ديوث","يلعن","لعنه","ابنالكلب","بنتالكلب","زامل","زمال","نيكمك","نيكم","كسمك","كسختك","مبلول","قلوط","طحان","ميبون","شلاكه","زكمك","نقتلك","نذبحك","نضربك","اقتلك","اذبحك","انتحر","اقتلنفسك","نحرقك","نفجر","ارهاب","merde","putain","connard","connasse","salope","encule","enfoire","batard","fuck","shit","bitch","bastard","asshole","pussy","cunt","slut","whore","nigga","nigger","retard","killyou","ارسلصورتك","ابعثليصورتك","ابعثصورتك","وينتسكن","عنوانك","تعالنتقابل","نتلاقاو","سنابك","انستاك","فيسبوكك","whatsapp","واتساب","تيليغرام","telegram","messenger","inbox"];
var WHOLE=["كلب","كلبه","بهيم","بغل","زب","كس","زك","نيك","ناك","نيكك","دم","موت","سكين","سلاح","con","conne","pute","pd","tg","ntm","fdp","dick","fag","die","dm","snap","رقمك","نمرتك"];
var SUBQ=SUB.map(squash), WH=WHOLE.map(function(w){return squash(w)});
var LINK=/(https?:|www\.|\.(com|net|org|tn|io|me|ly|gg|co|fr)\b|t\.me|wa\.me|bit\.ly|@[a-z0-9_]{3,}|\/\/)/i;
var PHONE=/(\d[\s.\-]?){6,}/;
function words(s){return norm(s).split(/[^a-z\u0621-\u064a]+/).filter(Boolean)}
function check(s){
 s=String(s||"");
 if(LINK.test(s))return {ok:false,why:"ممنوع وضع الروابط أو الحسابات 🔗"};
 if(PHONE.test(s.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)})))return {ok:false,why:"ممنوع وضع أرقام الهواتف 📵"};
 var W=words(s),sq=squash(s);
 for(var i=0;i<W.length;i++){var w=W[i],v=w.replace(/^(وال|بال|فال|لل|ال|و|ف|ب|يا)/,"");if(WH.indexOf(w)>=0||WH.indexOf(v)>=0)return {ok:false,why:"هذه الكلمة غير مسموح بها 🚫 — المنصة للصغار والكبار، نحترم بعضنا"}}
 for(var j=0;j<SUBQ.length;j++){if(SUBQ[j].length>=3&&sq.indexOf(SUBQ[j])>=0)return {ok:false,why:"هذه الكلمة غير مسموح بها 🚫 — المنصة للصغار والكبار، نحترم بعضنا"}}
 return {ok:true};
}
function name(s){
 s=String(s||"").trim().replace(/\s+/g," ");
 if(s.length<2||s.length>20)return {ok:false,why:"الاسم بين 2 و20 حرفاً"};
 if(!/^[\u0621-\u064a\u0660-\u0669a-zA-Zàâçéèêëîïôûùüÿœ' \-]+$/.test(s))return {ok:false,why:"الاسم بالحروف فقط (بدون أرقام أو رموز)"};
 return check(s);
}
window.RLClean={check:check,name:name,norm:norm};
})();
