/* MANW French - 3rd Secondary */
(()=>{
'use strict';
const SUBJECT='اللغة الفرنسية';
const lessons=[
{unit:'Unité 1 · Le club des sportifs',title:'Dire quel sport on fait',topic:'الرياضة',words:[['un ballon','كرة'],['un maillot','قميص رياضي'],['un gymnase','صالة رياضية'],['un vestiaire','غرفة تبديل الملابس'],['un entraînement','تدريب'],['un champion','بطل'],['un joueur','لاعب'],['un match','مباراة'],['un terrain','ملعب'],['un court de tennis','ملعب تنس']],explain:'يتناول الدرس أسماء الرياضات والأماكن والأدوات الرياضية، وكيفية السؤال عن الرياضة التي يمارسها الشخص والإجابة عنها. راجع الفرق بين jouer à و faire de وفق تركيب النشاط.'},
{unit:'Unité 1 · Le club des sportifs',title:'Exprimer la possession',topic:'الملكية والأشياء الشخصية',words:[['un modèle','موديل'],['un cours','حصة'],['un appareil photo','كاميرا'],['un bonbon','حلوى'],['un exercice','تمرين'],['un paysage','منظر طبيعي'],['un camarade','زميل'],['une chanson','أغنية'],['une clé','مفتاح'],['une montre','ساعة يد']],explain:'يركز الدرس على صفات الملكية mon, ma, mes و ton, ta, tes و son, sa, ses. الاختيار يتبع جنس وعدد الاسم المملوك، وليس جنس صاحبه. قبل اسم مؤنث يبدأ بحرف متحرك قد نستخدم mon.'},
{unit:'Unité 1 · Le club des sportifs',title:'Proposer, accepter ou refuser des activités',topic:'اقتراح الأنشطة وقبولها أو رفضها',words:[['une invitation','دعوة'],['une activité','نشاط'],['une proposition','اقتراح'],['un concert','حفل موسيقي'],['un tableau','لوحة'],['un dictionnaire','قاموس'],['un réveil','منبه'],['une guitare','جيتار'],['une histoire','قصة'],['une victoire','فوز']],explain:'يعرض الدرس عبارات اقتراح نشاط وقبول الاقتراح أو رفضه بأدب. من صيغ الاقتراح On va… ? و Ça te dit de… ? ومن القبول Bonne idée ! ومن الرفض المهذب Désolé(e), je ne peux pas.'},
{unit:'Unité 2 · Le club des gourmands',title:'Parler des aliments et des boissons',topic:'الأطعمة والمشروبات',words:[['un marché','سوق'],['un supermarché','سوبر ماركت'],['un petit-déjeuner','إفطار'],['un déjeuner','غداء'],['un goûter','وجبة خفيفة'],['un dîner','عشاء'],['une épicerie','بقالة'],['une pâtisserie','محل حلويات'],['une recette','وصفة'],['une boisson','مشروب']],explain:'يتناول الدرس الوجبات والأطعمة والمشروبات والأماكن التي نشتري منها الطعام. راجع أسماء الوجبات petit-déjeuner و déjeuner و goûter و dîner، وأسماء المحلات مثل épicerie و pâtisserie.'},
{unit:'Unité 2 · Le club des gourmands',title:'Parler de quelque chose sans dire son nom',topic:'وصف شيء دون ذكر اسمه',words:[['un abricot','مشمش'],['un ananas','أناناس'],['un melon','شمام'],['un citron','ليمون'],['un raisin','عنب'],['une fraise','فراولة'],['une banane','موز'],['une carotte','جزر'],['une laitue','خس'],['un poisson','سمك']],explain:'يعرض الدرس مفردات الفواكه والخضروات والمنتجات الغذائية، مع التعبير عن شيء دون إعادة اسمه مباشرة. راجع أسماء الفواكه والخضروات الواردة في جداول الوحدة.'},
{unit:'Unité 2 · Le club des gourmands',title:'Exprimer des quantités',topic:'الكميات والمقادير',words:[['un nombre','عدد'],['un gramme','جرام'],['un kilo','كيلو'],['un litre','لتر'],['un centilitre','سنتيلتر'],['un millilitre','ملليلتر'],['une quantité','كمية'],['une différence','اختلاف'],['une cuillère','ملعقة'],['une boulangerie','مخبز']],explain:'يركز الدرس على وحدات القياس والكميات مثل gramme و kilo و litre و millilitre، وصيغ السؤال عن الكمية مثل Combien… ? وأدوات التجزئة du و de la و des.'},
{unit:'Unité 3 · Le club des explorateurs',title:'Dire ce qu’on sait faire',topic:'التعبير عما نستطيع فعله',words:[['un explorateur','مستكشف'],['un compagnon','رفيق'],['un camp','مخيم'],['un animal','حيوان'],['une exploration','استكشاف'],['une campagne','ريف'],['une ville','مدينة'],['une rivière','نهر'],['une activité','نشاط'],['une forêt','غابة']],explain:'يتناول الدرس الحديث عن المهارات والقدرات وما يستطيع الشخص فعله، مع مفردات الاستكشاف والطبيعة والأنشطة. راجع صيغة savoir + infinitif للتعبير عن معرفة القيام بفعل.'},
{unit:'Unité 3 · Le club des explorateurs',title:'Demander et donner une explication',topic:'طلب تفسير وتقديمه',words:[['un exercice','تمرين'],['un contraire','عكس'],['un ordinateur','كمبيوتر'],['un ordre','أمر'],['une logique','منطق'],['une explication','تفسير'],['une humeur','حالة مزاجية'],['une armoire','دولاب'],['une plage','شاطئ'],['une liberté','حرية']],explain:'يركز الدرس على السؤال عن السبب أو طلب تفسير وتقديمه. من أدوات السؤال المهمة pourquoi، ويمكن تقديم السبب باستخدام parce que.'},
{unit:'Unité 3 · Le club des explorateurs',title:'Raconter au passé',topic:'الحكي في الماضي',words:[['un blog','مدونة إنترنت'],['un post','منشور'],['un concert','حفل موسيقي'],['un spectacle','عرض فني'],['un spectateur','مشاهد'],['un jardin','حديقة'],['une préparation','إعداد'],['une réunion','اجتماع'],['une légende','أسطورة'],['une soirée','سهرة']],explain:'يتناول الدرس سرد أحداث وقعت في الماضي. راجع مفردات الأحداث والأنشطة، وانتبه إلى استعمال passé composé في الحديث عن حدث مكتمل واختيار الفعل المساعد المناسب.'},
{unit:'Unité 4 · Le club des voyageurs',title:'Parler des moyens de transport',topic:'وسائل النقل',words:[['un moyen de transport','وسيلة نقل'],['un commerce','متجر'],['un skate','لوح تزلج'],['un voyage','رحلة'],['un passage piéton','ممر مشاة'],['un port','ميناء'],['un aéroport','مطار'],['un arrêt','موقف'],['un casque','خوذة'],['un voyageur','مسافر']],explain:'يتناول الدرس وسائل النقل والسفر والأماكن المرتبطة بهما، مثل الميناء والمطار والموقف وممر المشاة. احفظ أسماء وسائل النقل ومستلزمات السلامة مثل casque.'},
{unit:'Unité 4 · Le club des voyageurs',title:'Dire où on est – où on va',topic:'تحديد المكان والوجهة',words:[['un parking','موقف سيارات'],['un chemin de fer','سكة حديد'],['un rail','قضيب سكة'],['un vol','رحلة طيران'],['un lieu','مكان'],['une route','طريق'],['une avenue','شارع رئيسي'],['une mer','بحر'],['une promenade','نزهة'],['une piste cyclable','مسار دراجات']],explain:'يركز الدرس على تحديد مكان الشخص والوجهة التي يتجه إليها، مع مفردات الطرق والمواصلات والأماكن. راجع التعبير عن المكان والاتجاه والتمييز بين السؤال عن مكان الوجود والوجهة.'},
{unit:'Unité 4 · Le club des voyageurs',title:'Exprimer la douleur physique, des sensations',topic:'الألم الجسدي والإحساس',words:[['le corps','الجسم'],['le mal','الألم'],['un médecin','طبيب'],['un docteur','طبيب'],['un médicament','دواء'],['un dentiste','طبيب أسنان'],['une douleur','ألم'],['une maladie','مرض'],['une infirmière','ممرضة'],['la fièvre','حمى']],explain:'يتناول الدرس التعبير عن الألم الجسدي والإحساس، وأسماء مقدمي الرعاية الصحية والأدوية والأمراض. من التراكيب المهمة avoir mal à + جزء الجسم، مثل J’ai mal à la tête.'}
];
function makeBank(L){
 const out=[];
 L.words.forEach(([fr,ar],i)=>{
  const ar2=L.words[(i+1)%10][1],ar3=L.words[(i+3)%10][1],ar4=L.words[(i+6)%10][1];
  const fr2=L.words[(i+2)%10][0],fr3=L.words[(i+4)%10][0],fr4=L.words[(i+7)%10][0];
  [
   {q:'Que signifie « '+fr+' » ?',a:ar,o:[ar,ar2,ar3,'لا شيء مما سبق']},
   {q:'Choisissez le mot français correspondant à « '+ar+' ».',a:fr,o:[fr,fr2,fr3,fr4]},
   {q:'Complétez : « '+fr+' » signifie en arabe …',a:ar,o:[ar,ar2,ar3,ar4]},
   {q:'Quel est le bon équivalent de « '+fr+' » ?',a:ar,o:[ar,ar3,ar4,ar2]}
  ].forEach(q=>out.push({q:q.q,a:q.a,o:[...new Set(q.o)]}));
 });
 return out;
}
function makeArt(L,i){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480"><defs><radialGradient id="g"><stop stop-color="#501018"/><stop offset="1" stop-color="#050507"/></radialGradient><filter id="b"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="900" height="480" fill="url(#g)"/><path d="M0 370 Q180 260 330 390 T650 350 T900 370 V480 H0Z" fill="#09090c"/><circle cx="720" cy="90" r="100" fill="#a20f22" opacity=".16" filter="url(#b)"/><g fill="none" stroke="#b51d2e" stroke-width="3" opacity=".7"><path d="M0 '+(80+i*7%120)+' L900 '+(130+i*13%150)+' M0 420 L900 300"/><path d="M'+(80+i*31%600)+' 0 L'+(180+i*19%700)+' 480"/></g><g fill="#d5c6c8" opacity=".88"><path d="M405 200 Q450 165 495 200 Q475 250 450 255 Q425 250 405 200Z" fill="#9d1728"/><circle cx="410" cy="185" r="13" fill="#f0d9dc"/><circle cx="490" cy="185" r="13" fill="#f0d9dc"/><path d="M420 290 Q450 320 480 290" stroke="#f0d9dc" stroke-width="8" fill="none"/></g><text x="450" y="430" text-anchor="middle" fill="#ef334b" font-family="Arial" font-size="35" font-weight="bold" letter-spacing="8">MANW · '+String(i+1).padStart(2,'0')+'</text><text x="450" y="52" text-anchor="middle" fill="#e9dadd" font-family="Arial" font-size="22">'+L.topic+'</text></svg>';
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
}
lessons.forEach((L,i)=>{
 const unitNum=i<3?1:i<6?2:i<9?3:4;
 const lessonNum=i%3+1;
 const name='Unité ('+unitNum+') — Leçon ('+lessonNum+') · '+L.title;
 window.MANW_EXPLAIN[name]={
  intro:L.topic+'. '+L.explain,
  sections:[
   ['مفردات الدرس',L.words.map(([fr,ar])=>fr+' = '+ar)],
   ['طريقة المذاكرة',['احفظ الاسم مع أداة التعريف un أو une.','اقرأ المفردة الفرنسية ثم غطِّ معناها العربي وحاول استرجاعه.','استخدم كل مفردة في جملة قصيرة مرتبطة بموضوع الدرس.','أعد حل التدريب وراجع الكلمات التي أخطأت فيها.']],
   ['ملاحظة',['التدريب يتكون من 40 سؤالًا على مفردات الدرس الظاهرة في المذكرة. راجع بقية أمثلة وتدريبات صفحات الدرس في ملف المذكرة الأصلي.']]
  ],
  key:L.explain
 };
 window.MANW_BANK[name]=makeBank(L);
 window.MANW_LESSON_META[name]={subject:SUBJECT,unit:L.unit,kind:'شرح + 40 سؤالًا',image:makeArt(L,i)};
});
const select=document.getElementById('studentSubject');
if(select){
 let opt=[...select.options].find(o=>o.value===SUBJECT);
 if(!opt){opt=document.createElement('option');opt.value=SUBJECT;opt.textContent='🇫🇷 اللغة الفرنسية';select.appendChild(opt)}
 select.value=SUBJECT;
 window.MANW_SET_SELECTED_SUBJECT(SUBJECT);
 window.MANW_RENDER_LESSONS('');
 const count=document.getElementById('lessonCount');
 if(count)count.textContent=String(lessons.length);
}
})();