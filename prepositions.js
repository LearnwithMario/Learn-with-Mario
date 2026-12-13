import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Prepositional Phrases of Place and Time`),
  h(`عبارات الجر الدالة على المكان والزمان`),
  p(`في هذا الدرس سنتعلم كيف نستخدم حروف الجر at و on و in للدلالة على المكان وعلى الزمان. ثم نتعرف على حروف المدة والامتداد مثل since و for و during. وبعد ذلك نفرق بين التعبيرات المتشابهة التي يخطئ فيها كثير من الطلاب، ونتعلم بعض الاستثناءات المهمة في الامتحان.`)
];

const idea = [
  h(`Section 1: What Is a Prepositional Phrase?`),
  m(`أهلا بكم. أنا مَارِيُو. اليوم نتعلم كيف نحدد المكان والزمان بدقة في الجملة الإنجليزية.`),
  s(`أهلا يا ماريو. أخلط كثيرا بين at و on و in.`),
  m(`لا مشكلة. نبدأ بالفكرة الأساسية. شبه الجملة، أو عبارة الجر، تتكون من حرف جر واسم. عبارة المكان تجيب عن السؤال: أين؟ وعبارة الزمان تجيب عن السؤال: متى؟`),
  e(`She waited at the entrance during the morning.`),
  p(`في هذه الجملة، at the entrance تدل على المكان، وduring the morning تدل على الزمان.`)
];

const place = [
  h(`Section 2: Place with At, On and In`),
  m(`نتخيل ثلاثة أشكال. at للنقطة المحددة. on للسطح أو الخط. in للمكان المغلق أو المنطقة.`),
  s(`هل نرى أمثلة؟`),
  m(`نعم. نبدأ بـ at. نستخدمها مع نقطة محددة أو موقع معين، ومع العنوان.`),
  e(`at the entrance\n\nat the top of the hill\n\nat 21 Ramses Street`),
  p(`وon نستخدمها مع السطح، ومع الشارع أو الخط، ومع الأدوار.`),
  e(`on the wall\n\non the avenue\n\non the seventh floor`),
  p(`وin نستخدمها مع المكان المغلق أو المنطقة، ومع المدن والدول.`),
  e(`in the hall\n\nin the fridge\n\nin the bottle\n\nin Luxor\n\nin New York\n\nin Egypt\n\nin the USA`),
  s(`يعني أقول in Cairo، ولا أقول at Cairo؟`),
  m(`نعم. المدينة والدولة تأخذ in دائما.`),
  m(`لنجرب السؤال الأول:`),
  q(`She lives ______ Luxor.`, [`at`, `on`, `in`, `to`], 2,
    `الطالب: أختار C، لأن Luxor مدينة، والمدينة تأخذ in.\n\nماريو: إجابة صحيحة. والخيار A مغر، لكن at للنقطة المحددة والعنوان، وليس للمدن.`)
];

const time = [
  h(`Section 3: Time with At, On and In`),
  m(`نفس الأحرف الثلاثة تعمل مع الزمان، لكن بفكرة أخرى. at للحظة دقيقة. on ليوم أو تاريخ. in لفترة أطول.`),
  s(`ومتى نستخدم at بالتحديد؟`),
  m(`مع الساعة، ومع الأعياد، ومع بعض كلمات الوقت مثل night و noon و midday و midnight و sunrise.`),
  e(`at five\n\nat half past two\n\nat Christmas\n\nat night\n\nat noon\n\nat midnight\n\nat sunrise`),
  p(`وon نستخدمها مع الأيام، والتواريخ، وأجزاء اليوم إذا حددنا اليوم.`),
  e(`on Sunday\n\non 8 March\n\non Friday morning`),
  p(`وin نستخدمها مع الشهور، والفصول، والسنوات، وأجزاء اليوم العامة.`),
  e(`in March\n\nin spring\n\nin 1976\n\nin the morning\n\nin the afternoon\n\nin the evening`),
  s(`لحظة. لماذا نقول in the morning، لكن on Friday morning؟`),
  m(`سؤال ممتاز. in the morning جزء عام من اليوم. أما Friday morning فهو صباح مرتبط بيوم محدد، فنستخدم on.`),
  m(`السؤال الثاني:`),
  q(`I will call you ______ Friday morning.`, [`in`, `at`, `on`, `during`], 2,
    `الطالب: أختار A، لأن الكلمة morning، ونقول in the morning.\n\nماريو: هذا خلط شائع. الصباح هنا مرتبط بيوم محدد هو Friday، فنستخدم on. الإجابة الصحيحة هي C.`)
];

const range = [
  h(`Section 4: Range, Duration and Extent`),
  m(`هناك حروف تبين المدة والمسافة والحدود التي يقع بينها الحدث.`),
  p(`from ... to تعني من ... إلى، وتدل على مدى زمني أو مكاني.`),
  e(`from 2011 to 2015\n\nfrom Edfu to Aswan`),
  p(`since تعني منذ. وتدل على نقطة بداية في الماضي، ويستمر الأمر حتى الآن.`),
  e(`since 1998`),
  p(`until تعني حتى. وتدل على نقطة زمنية ينتهي عندها الأمر.`),
  e(`until sunset`),
  p(`during تعني أثناء. وتدل على أمر يحدث داخل فترة.`),
  e(`during the reign of Ramses II`),
  p(`for تعني لمدة. وتدل على طول المدة.`),
  e(`for two years`),
  p(`by تعني بحلول. أي في موعد لا يتجاوز هذا الوقت.`),
  e(`by noon`),
  p(`across تعني عبر. وتدل على منطقة واسعة.`),
  e(`across the river`),
  p(`along تعني بطول. وتدل على اتباع خط.`),
  e(`along the street`),
  p(`throughout تعني على مر، أو في كل أرجاء.`),
  e(`throughout history\n\nthroughout the city`),
  s(`أخلط بين for و during.`),
  m(`for بعدها مدة تجيب عن: كم من الوقت؟ مثل two years. أما during فبعدها فترة أو حدث مثل the reign of Ramses II.`),
  s(`وبين until و by؟`),
  m(`until يعني أن الأمر يستمر حتى هذا الوقت.`),
  e(`I will wait until five o'clock.`),
  p(`أما by فتعني أن الأمر يجب أن ينتهي في هذا الوقت أو قبله.`),
  e(`I must finish by five o'clock.`)
];

const pairs = [
  h(`Section 5: Do Not Mix These`),
  m(`الآن نتعلم نقاطا يخلط فيها الطلاب كثيرا. نقارن بين تعبيرين كل مرة.`),
  p(`الأولى: at the corner و in the corner.\n\nat the corner تعني عند تقاطع الشوارع من الخارج.`),
  e(`Turn left at the corner.`),
  p(`in the corner تعني في الزاوية من داخل الغرفة.`),
  e(`The lamp is in the corner.`),
  p(`الثانية: at night و in the night.\n\nat night تعني الليل كله بوجه عام.`),
  e(`Owls hunt at night.`),
  p(`in the night تعني لحظة محددة خلال الليل.`),
  e(`I woke in the night.`),
  p(`الثالثة: in the morning و on Friday morning.\n\nin the morning جزء عام من اليوم.`),
  e(`We read in the evening.`),
  p(`on Friday evening مساء مرتبط بيوم محدد.`),
  e(`We met on Friday evening.`),
  p(`الرابعة: between و among.\n\nbetween لشيئين أو شخصين.`),
  e(`Sit between Sama and Rodayna.`),
  p(`among لثلاثة أو أكثر، أو وسط جماعة.`),
  e(`Sit among the students.`),
  p(`الخامسة: in time و on time.\n\nin time تعني في الوقت المناسب قبل فوات الأوان.`),
  e(`We arrived in time for tea.`),
  p(`on time تعني في الموعد المحدد بالضبط.`),
  e(`The train left on time.`),
  p(`السادسة: at the end و in the end.\n\nat the end تعني نهاية الشيء الفعلية، أي المكان الذي ينتهي عنده.`),
  e(`at the end of the street`),
  p(`in the end تعني في النهاية، أي بعد كل شيء.`),
  e(`In the end, he agreed.`),
  p(`السابعة: in a car و on a bus.\n\nin للمركبات الصغيرة المغلقة مثل car و taxi.`),
  e(`She is in a taxi.`),
  p(`on للمركبات الكبيرة التي نمشي داخلها مثل bus و train و plane.`),
  e(`He is on the bus.`),
  p(`الثامنة: arrive at و arrive in.\n\narrive at مع نقطة أو مبنى أو حدث.`),
  e(`We arrived at the temple.`),
  p(`arrive in مع مدينة أو دولة.`),
  e(`We arrived in Egypt.`),
  s(`هذا كثير.`),
  m(`نتذكر الفكرة الأساسية لكل زوج. الأول من الخارج، والثاني من الداخل. والعام مقابل المحدد. والاثنان مقابل الثلاثة. والمبكر مقابل الدقيق.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`We arrived ______ the airport ______ time to catch the flight.`, [`at / in`, `in / on`, `at / on`, `in / in`], 0,
    `الطالب: سأفكر. airport مبنى، فنقول arrive at. وكلمة time تحتاج إلى in time لأن المعنى: في وقت مبكر يكفي للحاق بالرحلة. أختار A.\n\nماريو: إجابة صحيحة ومرتبة. والخيار C هو الأكثر إغراء. لكن on time تعني في الموعد المحدد بالضبط، أما هنا فالمعنى أننا وصلنا مبكرين بما يكفي.`)
];

const exceptions = [
  h(`Section 6: Other Exceptions`),
  s(`هل توجد استثناءات أخرى؟`),
  m(`نعم، أربعة. الأول: لا نضع حرف جر قبل الكلمات last و next و this و every و tomorrow و yesterday.`),
  e(`I saw it last June.`),
  p(`ولا نقول: in last June.`),
  m(`الثاني: مع العطلات والأعياد. at تدل على فترة العيد كلها. وon تدل على اليوم الواحد.`),
  e(`at Christmas\n\non Christmas Day`),
  m(`الثالث: قد يقع حرف الجر في نهاية السؤال أو الجملة الموصولة، وهذا صحيح وشائع.`),
  e(`Which hotel are you staying at?`),
  m(`الرابع: في الإنجليزية البريطانية نقول at the weekend. وفي الإنجليزية الأمريكية نقول on the weekend.`)
];

const conclusion = [
  h(`Section 7: Conclusion`),
  m(`نلخص أهم النقاط. للمكان: at للنقطة، وon للسطح أو الخط، وin للمكان المغلق والمدن والدول. وللزمان: at للحظة الدقيقة، وon لليوم والتاريخ، وin للفترة الأطول. ونستخدم for مع طول المدة، وduring مع فترة أو حدث، وsince مع نقطة البداية، وby للموعد النهائي. ولا تنسوا الأزواج المتشابهة والاستثناءات.`),
  s(`أشعر أن الفكرة أصبحت واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const prepositionsPart = {
  id: "prepositions-place-time",
  maxGroups: 32,
  title: "Prepositional Phrases of Place and Time",
  steps: [intro, idea, place, time, range, pairs, exceptions, conclusion].flat()
};
