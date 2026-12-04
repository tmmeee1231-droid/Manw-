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
,
{unit:'Unité 1 · Le club des sportifs',title:'Le coin de la grammaire',topic:'مراجعة قواعد الوحدة الأولى',words:[['faire du sport','ممارسة الرياضة'],['jouer au football','لعب كرة القدم'],['mon / ma / mes','صفات الملكية'],['un pronom COD','ضمير مفعول مباشر'],['un pronom COI','ضمير مفعول غير مباشر'],['devoir','يجب / فعل الوجوب'],['il faut','من الضروري'],['à l’impératif','في صيغة الأمر'],['si','بلى في الرد على النفي'],['l’ordre des pronoms','ترتيب الضمائر']],explain:'مراجعة مركزة لقواعد الوحدة الأولى: نستخدم faire مع كثير من الأنشطة الرياضية مثل faire de la natation، ونستخدم jouer مع الألعاب مثل jouer au football. صفة الملكية تتبع الاسم المملوك: mon للمذكر وma للمؤنث وmes للجمع، مع mon قبل مؤنث يبدأ بصوت متحرك. ضمير COD يحل محل المفعول المباشر، وCOI يحل محل المفعول المسبوق غالبًا بـ à. يأتي الضمير قبل الفعل في الجملة المثبتة، ويتغير ترتيبه في الأمر المثبت. devoir يعبر عن الوجوب، وil faut + مصدر تعني يجب. ويمكن استخدام si للرد بالإيجاب على سؤال منفي.'},
{unit:'Unité 1 · Le club des sportifs',title:'Le coin du lexique',topic:'مراجعة مفردات الرياضة',words:[['un terrain','ملعب'],['un gymnase','صالة رياضية'],['un vestiaire','غرفة ملابس'],['un maillot','قميص رياضي'],['un ballon','كرة'],['un joueur','لاعب'],['un entraîneur','مدرب'],['un arbitre','حكم'],['un match','مباراة'],['un entraînement','تدريب']],explain:'مراجعة معجم الرياضة في مجموعات: أماكن ممارسة الرياضة مثل terrain وgymnase، والأدوات والملابس مثل ballon وmaillot، والأشخاص مثل joueur وentraîneur وarbitre، والأحداث مثل match وentraînement. اربط كل كلمة بالمجموعة المناسبة، وميّز بين faire de وjouer à عند وصف النشاط.'},
{unit:'Unité 2 · Le club des gourmands',title:'Le coin de la grammaire',topic:'مراجعة قواعد الطعام والكميات',words:[['un article partitif','أداة تبعيض'],['du / de la / de l’','بعض من'],['des','بعض / جمع غير محدد'],['ne … pas de','النفي مع الكمية'],['le pronom en','ضمير يحل محل كمية أو اسم مسبوق بـ de'],['combien de','كمية / كم من'],['un kilo de','كيلوجرام من'],['un litre de','لتر من'],['plus que','أكثر من'],['moins que','أقل من']],explain:'نستخدم أدوات التجزئة du وde la وde l’ وdes للتعبير عن كمية غير محددة من الطعام أو الشراب. في النفي تتحول غالبًا إلى de أو d’: Je mange du pain / Je ne mange pas de pain. الضمير en يحل محل اسم أو كمية مسبوقة بـ de ويأتي غالبًا قبل الفعل. للسؤال عن الكمية نستخدم combien de، وبعد ألفاظ القياس نذكر de: un kilo de pommes. وتستخدم plus … que وmoins … que للمقارنة.'},
{unit:'Unité 2 · Le club des gourmands',title:'Le coin du lexique',topic:'مراجعة مفردات الطعام والتسوق',words:[['une boulangerie','مخبز'],['une boucherie','محل جزارة'],['une poissonnerie','محل أسماك'],['une pâtisserie','محل حلويات'],['une épicerie','بقالة'],['un supermarché','سوبر ماركت'],['un rayon','قسم في متجر'],['un vendeur','بائع'],['une caisse','خزينة / كاشير'],['un panier','سلة تسوق']],explain:'مراجعة أماكن التسوق وأقسام المتجر والأشخاص والأدوات المرتبطة بشراء الطعام. boulangerie للمخبوزات، boucherie للحوم، poissonnerie للأسماك، وpâtisserie للحلويات. احفظ أسماء الأقسام وأدوات التسوق، واستخدم عبارات مهذبة عند طلب المنتجات وتحديد الكمية والسعر.'},
{unit:'Unité 3 · Le club des explorateurs',title:'Le coin de la grammaire',topic:'مراجعة قواعد المعرفة والسبب والماضي',words:[['savoir + infinitif','يعرف كيف / يستطيع القيام بفعل'],['parce que','لأن'],['pourquoi','لماذا'],['ne … jamais','لا … أبدًا'],['ne … plus','لم يعد'],['ne … rien','لا شيء'],['ne … personne','لا أحد'],['avoir au passé composé','الماضي المركب مع avoir'],['être au passé composé','الماضي المركب مع être'],['l’accord du participe passé','مطابقة اسم المفعول']],explain:'يأتي الفعل savoir متبوعًا بمصدر للتعبير عن معرفة أداء فعل: Je sais nager. نسأل عن السبب بـ pourquoi ونجيب بـ parce que. من صيغ النفي ne…jamais بمعنى أبدًا، وne…plus بمعنى لم يعد، وne…rien بمعنى لا شيء، وne…personne بمعنى لا أحد. يتكون passé composé من avoir أو être في المضارع واسم المفعول. تستخدم أفعال معينة être، ومع être يطابق اسم المفعول الفاعل في النوع والعدد. راجع قواعد المطابقة في الحالات التي يأتي فيها المفعول المباشر قبل الفعل مع avoir.'},
{unit:'Unité 3 · Le club des explorateurs',title:'Le coin du lexique',topic:'مراجعة مفردات المزرعة والريف',words:[['une ferme','مزرعة'],['un fermier','مزارع'],['un cheval','حصان'],['une vache','بقرة'],['un mouton','خروف'],['une chèvre','ماعز'],['un poulet','دجاجة / دجاج'],['une rivière','نهر'],['une forêt','غابة'],['un champ','حقل']],explain:'مراجعة مفردات الحيوانات والمزرعة والريف. اربط الحيوان بصغيره ومكان معيشته، وتدرب على المذكر والمؤنث والجمع في أسماء الحيوانات والصفات. من مفردات الريف rivière وforêt وchamp، ويمكن وصف الأنشطة باستخدام أفعال الحركة والعمل والاستكشاف.'},
{unit:'Unité 4 · Le club des voyageurs',title:'Le coin de la grammaire',topic:'مراجعة قواعد المواصلات والمكان والألم',words:[['à vélo','بالدراجة'],['en voiture','بالسيارة'],['en train','بالقطار'],['à pied','سيرًا على الأقدام'],['chez','عند / لدى'],['y','ضمير يحل محل مكان مسبوق بحرف جر مناسب'],['monter','يصعد / يركب'],['descendre','ينزل'],['avoir mal à','يشعر بألم في'],['ne … pas encore','لم … بعد']],explain:'نستخدم حروف الجر مع وسائل النقل: en voiture وen train، وà vélo وà pied. chez تستعمل مع الأشخاص أو أماكنهم: chez le médecin. الضمير y يحل محل مكمل يدل على مكان مسبوق بحرف جر مناسب ويأتي قبل الفعل غالبًا. انتبه إلى اختلاف monter وdescendre حسب الوسيلة والسياق. للتعبير عن الألم نقول avoir mal à مع جزء الجسم. وفي النفي حول الماضي المركب توضع ne وpas حول الفعل المساعد: Je ne suis pas allé.'},
{unit:'Unité 4 · Le club des voyageurs',title:'Le coin du lexique',topic:'مراجعة مفردات السفر والمواصلات',words:[['un métro','مترو'],['une station','محطة'],['un quai','رصيف محطة'],['un billet','تذكرة'],['un trajet','مسار / رحلة'],['un conducteur','سائق'],['un passager','راكب'],['un magasin','متجر'],['un pharmacien','صيدلي'],['un moyen de transport','وسيلة مواصلات']],explain:'مراجعة مفردات وسائل النقل ومحطاتها والأشخاص والأماكن المرتبطة بالسفر والتسوق. ميّز بين station وquai وbillet وtrajet، واربط كل وسيلة ببيئة استخدامها: البر أو البحر أو الجو. راجع أسماء المتاجر والعاملين بها، وتدرب على وصف طريقك ووسيلة انتقالك والوجهة التي تقصدها.'}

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
/* Real photographic images for the 20 French lessons; one distinct photo per lesson. */
const FRENCH_LESSON_PHOTOS = [
  "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1455390582262-044c9183a5ad?auto=format&fit=crop&w=1200&q=85"
];
function makeArt(L,i){ return FRENCH_LESSON_PHOTOS[i] || FRENCH_LESSON_PHOTOS[0]; }
lessons.forEach((L,i)=>{
 const unitNum=Math.floor(i/5)+1;
 const lessonNum=i%5+1;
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

// Retry a failed French lesson photo with the next distinct course photo.
document.addEventListener('error',function(event){
 const img=event.target;
 if(!img || img.tagName!=='IMG' || !img.alt || !img.alt.startsWith('صورة توضيحية لدرس')) return;
 if(img.dataset.manwPhotoRetry) return;
 img.dataset.manwPhotoRetry='1';
 const current=img.getAttribute('src')||'';
 const idx=FRENCH_LESSON_PHOTOS.indexOf(current);
 const next=FRENCH_LESSON_PHOTOS[(idx>=0?idx+1:0)%FRENCH_LESSON_PHOTOS.length];
 if(next && next!==current) img.src=next;
},true);
})();