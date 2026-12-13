import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Fronting`),
  h(`التقديم في الجملة الإنجليزية`),
  p(`في هذا الدرس سنتعلم كيف ننقل كلمة أو عبارة إلى بداية الجملة لإبرازها. سنتعرف على التقديم العادي، ثم التقديم الذي يستلزم قلب الفعل المساعد على الفاعل، مع أمثلة وملاحظات مهمة للامتحان.`)
];

const idea = [
  h(`Section 1: What Is Fronting?`),
  m(`أهلا بكم. أنا مَارِيُو. التقديم يعني نقل كلمة أو عبارة إلى بداية الجملة لإبرازها. نستخدمه في الكتابة الرسمية والتقارير، وهو يجعل الجمل أكثر تنوعا.`),
  s(`هل نرى مثالا؟`),
  m(`نعم.`),
  e(`Food waste is a serious problem in Egypt.\n\nIn Egypt, food waste is a serious problem.`),
  p(`في الجملة الثانية قدمنا in Egypt لنبرز المكان.`),
  s(`هل هذا هو النوع الوحيد؟`),
  m(`لا. هناك نوعان. الأول: التقديم العادي، وفيه ننقل الجزء دون تغيير ترتيب الفاعل والفعل. والثاني: التقديم مع القلب، وفيه نضع الفعل المساعد قبل الفاعل.`)
];

const normal = [
  h(`Section 2: Normal Fronting`),
  m(`في التقديم العادي نضع العبارة المقدمة، ثم فاصلة، ثم الفاعل والفعل.`),
  p(`المكان والزمان: نقدمهما لإبراز مكان الحدث أو زمنه.`),
  e(`In Egypt, food waste is a serious problem.\n\nDuring Ramadan, we buy more food than we need.`),
  p(`وفي الكتابة الرسمية نضع غالبا فاصلة بعد عبارة المكان المقدمة.`),
  p(`السبب: نضع السبب قبل النتيجة.`),
  e(`Because of poor storage, bread goes bad quickly.`),
  s(`وما الفرق بين because و because of؟`),
  m(`because of و due to و as a result of يأتي بعدها اسم أو ing. أما because و as و since فيأتي بعدها جملة كاملة.`),
  m(`السؤال الأول:`),
  q(`______ the heavy rain, the match was cancelled.`, [`Because`, `Because of`, `Although`, `Since`], 1,
    `الطالب: أختار B. لأن بعد الفراغ اسم، وهو the heavy rain.\n\nماريو: إجابة صحيحة. والخيار A مغر، لكن because يأتي بعده جملة كاملة.`),
  m(`نكمل أنواع التقديم العادي.`),
  p(`النتيجة: لإبراز النتيجة. as a result وحدها يأتي بعدها فاصلة وجملة جديدة. أما as a result of فيأتي بعدها اسم.`),
  e(`The weather was bad. As a result, the flight was delayed.\n\nAs a result of the bad weather, the flight was delayed.`),
  p(`التباين: نستخدم unlike مع عبارة اسمية.`),
  e(`Unlike some dry countries, Egypt grows many crops.`),
  p(`التناقض أو الأمر غير المتوقع: despite و in spite of مع اسم أو ing. وalthough و even though مع جملة كاملة.`),
  e(`Despite clear labels, some people misunderstand food dates.`),
  p(`المفعول به: لإبراز المفعول به. وقد يبدو خطابيا أو قويا جدا، لذلك نستخدمه بحذر.`),
  e(`This problem, we cannot ignore.`),
  p(`شبه الجملة: لتقديم معلومات تمهيدية مثل المصدر.`),
  e(`According to the report, food waste can be reduced.`),
  p(`عبارة اسم الفاعل أو اسم المفعول: تجعل الكتابة أقصر وأكثر رسمية.`),
  e(`Fresh food goes bad quickly when it is stored incorrectly.\n\nStored incorrectly, fresh food goes bad quickly.`),
  s(`هل هناك شرط لهذا النوع؟`),
  m(`نعم. فاعل هذه العبارة يجب أن يتوافق منطقيا مع فاعل الجملة الرئيسية. في المثال، fresh food هو الذي يخزن.`),
  m(`السؤال الثاني:`),
  q(`______ in a cold place, the medicine lasts longer.`, [`Keeping`, `Kept`, `To keep`, `Keeps`], 1,
    `الطالب: أختار A، لأن الجملة تتحدث عن عمل يحدث، وهو الحفظ.\n\nماريو: هذا خلط شائع. الدواء لا يقوم بالحفظ، بل يتم حفظه. فنحتاج اسم المفعول. الإجابة الصحيحة هي B، Kept. والخيار A غير صحيح لأن Keeping يجعل الدواء هو من يحفظ شيئا.`),
  m(`ونكمل:`),
  p(`عبارة المصدر: للتعبير عن الغرض بوضوح. وهي مفيدة في التوصيات والتقارير الرسمية.`),
  e(`To reduce food waste, families should plan meals carefully.`),
  p(`عبارة What: لإبراز الفكرة المهمة.`),
  e(`What many families need is better planning.`),
  p(`التوكيد بـ It: لتأكيد شخص أو شيء أو زمن أو مكان أو سبب. نستخدم who مع الأشخاص، وthat مع الأشياء والأزمنة والأماكن والأسباب.`),
  e(`It is poor storage that causes food waste.`)
];

const inversion = [
  h(`Section 3: Fronting with Inversion`),
  m(`الآن التقديم مع القلب. نضع الفعل المساعد قبل الفاعل. وهذا أسلوب رسمي قوي.`),
  p(`العبارة المنفية: عبارة منفية أو مقيدة، ثم فعل مساعد، ثم الفاعل، ثم الفعل.`),
  e(`I have never seen so much food wasted.\n\nNever have I seen so much food wasted.`),
  p(`وفي المضارع البسيط والماضي البسيط نستخدم do أو does أو did عند القلب.`),
  e(`Never does he waste food.`),
  p(`Only: لبيان أن الشيء يحدث فقط بعد شرط أو وقت أو وسيلة معينة.`),
  e(`Only after reading the label did she understand the date.`),
  p(`لكن إذا كانت only تصف الفاعل نفسه، فلا يحدث قلب.`),
  e(`Only careful planning can reduce waste.`),
  p(`Not only: للربط القوي بين فكرتين.`),
  e(`Not only does food waste cost money, but it also harms the environment.`),
  p(`وإذا جاءت not only داخل الجملة وليست في بدايتها، فلا يحدث قلب.`),
  e(`Food waste not only costs money but also harms nature.`),
  p(`No sooner وHardly وScarcely: للتعبير عن حدوث فعل مباشرة بعد فعل آخر. نستخدم had ثم الفاعل ثم التصريف الثالث. ومع no sooner نستخدم than. ومع hardly أو scarcely نستخدم when أو before.`),
  e(`No sooner had she opened the package than she noticed the smell.\n\nHardly had she opened the package when she noticed the smell.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`No sooner ______ the room than the lights went out.`, [`she entered`, `had she entered`, `did she enter`, `she had entered`], 1,
    `الطالب: سأفكر. no sooner في بداية الجملة، فيجب أن نقلب. والتركيب: had ثم الفاعل ثم التصريف الثالث. أختار B.\n\nماريو: إجابة صحيحة ومرتبة. والخيار D مغر لأنه يحتوي على had، لكنه لم يقلب الفاعل مع had. والخيار C لا يناسب لأن التركيب مع no sooner يحتاج had.`),
  p(`So وSuch: لتأكيد الدرجة أو الشدة. نضع so ثم الصفة، ثم الفعل، ثم الفاعل.`),
  e(`The problem is so serious that action is needed.\n\nSo serious is the problem that action is needed.`),
  p(`ومع such يأتي تركيب مشابه:`),
  e(`Such was the heat that everybody stayed inside.`),
  p(`وهذا التركيب رسمي وقوي، فلا نكثر منه.`),
  p(`المكمل: لإبراز صفة أو وصف مهم للفاعل. نضع المكمل، ثم الفعل، ثم الفاعل.`),
  e(`Education is most important of all.\n\nMost important of all is education.`),
  p(`قلب الجملة بعد المكان: للأسلوب الوصفي أو الأدبي. نضع عبارة المكان، ثم الفعل، ثم الفاعل الاسم. ويكثر مع أفعال المكان أو الحركة مثل stand و sit و lie و come و go و remain و appear.`),
  e(`Several food packages lay on the table.\n\nOn the table lay several food packages.`),
  p(`Here وThere: للإشارة إلى ظهور شيء أو وجوده أو حدوثه. نضع here أو there ثم الفعل ثم الفاعل الاسم.`),
  e(`The delivery truck comes here.\n\nHere comes the delivery truck.`),
  s(`وماذا لو كان الفاعل ضميرا؟`),
  m(`مع الضمائر نستخدم الترتيب الطبيعي.`),
  e(`Here he comes.`),
  p(`ولا نقول: Here comes he.`)
];

const conclusion = [
  h(`Section 4: Conclusion`),
  m(`نلخص. التقديم العادي: عبارة مقدمة، ثم فاصلة، ثم الفاعل والفعل. والتقديم مع القلب: الفعل المساعد قبل الفاعل بعد عبارة منفية أو only أو not only أو no sooner أو hardly أو so. ولا تنسوا أن only إذا وصفت الفاعل نفسه، فلا يحدث قلب. وأن الفاعل في عبارة اسم الفاعل أو اسم المفعول يجب أن يتوافق مع فاعل الجملة الرئيسية.`),
  s(`أشعر أن الفكرة أصبحت واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const frontingPart = {
  id: "fronting",
  maxGroups: 32,
  title: "Fronting",
  steps: [intro, idea, normal, inversion, conclusion].flat()
};
