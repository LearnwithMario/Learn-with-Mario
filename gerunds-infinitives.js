import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Gerunds and Infinitives`),
  h(`صيغة ing أو to مع الفعل الأصلي`),
  p(`في هذا الدرس سنتعلم ماذا يأتي بعد الفعل: صيغة ing، أم to مع الفعل الأصلي، أم الاثنان. سنتعرف على مجموعات الأفعال، والأفعال التي يتغير معناها، والعبارات التي تأتي بعدها ing، وبعض الحالات الخاصة المهمة في الامتحان.`)
];

const welcome = [
  h(`Section 1: Welcome`),
  m(`أهلا بكم. أنا مَارِيُو. اليوم نتعلم موضوعا يسبب حيرة كثيرة: متى نضع بعد الفعل صيغة ing، ومتى نضع to مع الفعل الأصلي؟`),
  s(`نعم. أحيانا أكتب decide going، ثم أعرف أنها خاطئة.`),
  m(`هذا خطأ شائع. السبب أن الفعل الأول هو الذي يحدد ما يأتي بعده. بعض الأفعال تأخذ ing، وبعضها يأخذ to مع الفعل الأصلي، وبعضها يقبل الاثنين.`),
  s(`وماذا تعني صيغة ing هنا؟`),
  m(`نأخذ الفعل ونضيف إليه ing، فيصبح مصدرا يعمل عمل الاسم، مثل swimming بمعنى السباحة. أما الفعل الأصلي فهو الفعل دون to ودون أي إضافة، مثل swim.`)
];

const ingVerbs = [
  h(`Section 2: Verbs Followed by the ing Form`),
  m(`نبدأ بالأفعال التي يأتي بعدها ing. سنقسمها إلى مجموعات لنحفظها بسهولة.`),
  p(`الاعتراف والإنكار: admit يعني يعترف، وdeny يعني ينكر.\n\nالمشاعر: appreciate يعني يقدر، وenjoy يعني يستمتع، وdislike يعني يكره، وmind يعني يمانع، وfancy يعني يرغب في.\n\nالتجنب والتأجيل: avoid يعني يتجنب، وdelay يعني يؤجل، وrisk يعني يخاطر، وmiss يعني يفوته.\n\nالتفكير: consider يعني يفكر في، وimagine يعني يتخيل.\n\nالاستمرار والإنهاء: finish يعني ينهي، وkeep يعني يظل أو يستمر، وpractise يعني يمارس، وinclude يعني يشمل، وsuggest يعني يقترح.`),
  s(`هل نرى أمثلة؟`),
  m(`نعم.`),
  e(`Karim admitted borrowing my pen without asking me.`),
  p(`معناها: كريم اعترف بأنه استعار قلمي دون أن يسألني.`),
  e(`The driver of the car avoided hitting the motorbike.`),
  p(`معناها: سائق السيارة تجنب الاصطدام بالدراجة النارية.`),
  e(`He enjoys sleeping during the day.\n\nThey are going home as soon as they have finished working.\n\nSamir and his brother practise playing tennis every day.\n\nMy friend suggested going for a picnic on the beach.`),
  s(`وكيف نصنع جملة منفية؟`),
  m(`نضع not قبل صيغة ing.`),
  e(`He suggested not going to the club and helping his mother instead.`),
  p(`معناها: اقترح ألا يذهب إلى النادي وأن يساعد أمه بدلا من ذلك.`),
  m(`لنجرب السؤال الأول:`),
  q(`She enjoys ______ stories to her little brother.`, [`to read`, `read`, `reading`, `reads`], 2,
    `الطالب: أختار C، لأن enjoy من الأفعال التي يأتي بعدها ing.\n\nماريو: إجابة صحيحة. والخيار A هو الأكثر إغراء، لكن to مع الفعل الأصلي لا تأتي بعد enjoy.`)
];

const toVerbs = [
  h(`Section 3: Verbs Followed by to and the Base Verb`),
  m(`المجموعة الثانية هي الأفعال التي يأتي بعدها to مع الفعل الأصلي.`),
  p(`القرار والاتفاق: agree يعني يوافق، وarrange يعني يرتب، وchoose يعني يختار، وdecide يعني يقرر، وplan يعني يخطط.\n\nالأمل والنية: hope يعني يأمل، وexpect يعني يتوقع، وintend يعني ينوي، وwant يعني يريد، وwish يعني يتمنى.\n\nالقدرة والمحاولة: afford يعني يتحمل التكلفة، وmanage يعني يتمكن، وtry يعني يحاول، وfail يعني يفشل، وlearn يعني يتعلم، وhelp يعني يساعد.\n\nالعرض والوعد والتهديد: offer يعني يعرض، وpromise يعني يعد، وthreaten يعني يهدد.\n\nوأفعال أخرى: deserve يعني يستحق، وpretend يعني يتظاهر، وseem يعني يبدو.`),
  s(`هل نرى أمثلة؟`),
  m(`نعم.`),
  e(`Everyone agreed to meet at the airport.\n\nI expect to finish my homework later this evening.\n\nI learned to swim when I was three years old.\n\nShe promised to help her mother prepare lunch.\n\nWhat do you plan to do in the summer?`),
  p(`وللنفي نضع not قبل to:`),
  e(`He intended not to go to the club with us.`),
  s(`فهل أقول decide going؟`),
  m(`لا. الصحيح: decide to go. لأن decide من أفعال هذه المجموعة.`)
];

const both = [
  h(`Section 4: Verbs That Take Both Forms`),
  s(`وهل توجد أفعال تقبل الصيغتين؟`),
  m(`نعم. الأفعال love و hate و like و prefer و start و begin و continue يأتي بعدها to مع الفعل الأصلي أو ing، دون اختلاف في المعنى.`),
  e(`I like to do exercise every day.\n\nI like doing exercise every day.\n\nIt has started to rain.\n\nIt has started raining.`),
  s(`إذن أستطيع استخدام الاثنين دائما؟`),
  m(`ليس دائما. هناك استثناءان. الأول: إذا جاء would قبل الفعل نستخدم to فقط.`),
  e(`I would love to go for a swim this evening.`),
  p(`ولا نقول: I would love going.`),
  p(`والثاني: إذا كان الفعل start أو begin على صيغة ing نفسها، مثل starting أو beginning، نستخدم to فقط.`),
  e(`It was starting to rain.`),
  p(`ولا نقول: It was starting raining.`),
  m(`السؤال الثاني:`),
  q(`We were walking home when it was starting ______.`, [`raining`, `to rain`, `rain`, `rains`], 1,
    `الطالب: أختار A، لأن start raining صحيحة في الجملة السابقة.\n\nماريو: الفعل starting هنا على صيغة ing. لذلك نختار to. الإجابة الصحيحة هي B. والخيار A صحيح مع started أو start، لكن ليس مع starting.`)
];

const meaning = [
  h(`Section 5: Verbs That Change Meaning`),
  s(`وماذا عن الأفعال التي يتغير معناها؟`),
  m(`هذه مهمة جدا في الامتحان. المعنى يتغير حسب ما يأتي بعد الفعل.`),
  p(`الفعل stop:`),
  e(`Leila stopped listening to the radio.`),
  p(`معناها: توقفت عن الاستماع.`),
  e(`Leila stopped to listen to the radio.`),
  p(`معناها: توقفت لكي تستمع.`),
  p(`الفعل remember:`),
  e(`I remembered phoning my mother.`),
  p(`معناها: تذكرت أنني اتصلت بها.`),
  e(`I remembered to phone my mother.`),
  p(`معناها: تذكرت أن أتصل، ثم اتصلت.`),
  p(`الفعل forget:`),
  e(`I will never forget visiting Luxor.`),
  p(`معناها: لن أنسى أنني زرت الأقصر.`),
  e(`I forgot to bring my book.`),
  p(`معناها: نسيت أن أحضر كتابي.`),
  p(`الفعل regret:`),
  e(`I regret arriving late.`),
  p(`معناها: أندم على أنني وصلت متأخرا.`),
  e(`I regret to say that you cannot go.`),
  p(`معناها: يؤسفني أن أقول لكم إنه لا يمكنكم الذهاب.`),
  p(`الفعل try:`),
  e(`He tried to control the children, but they went on shouting.`),
  p(`معناها: حاول أن يسيطر عليهم. وهذه محاولة وبذل جهد.`),
  e(`Try logging off and logging on again.`),
  p(`معناها: جرب أن تفعل ذلك. وهذه تجربة وليست جهدا كبيرا.`),
  p(`الفعل go on:`),
  e(`He finished his English homework, and then he went on to study physics.`),
  p(`معناها: انتقل إلى عمل آخر.`),
  e(`He went on working for the same company.`),
  p(`معناها: استمر في نفس العمل.`),
  s(`هل توجد طريقة تساعد على التذكر؟`),
  m(`هناك فكرة تفيد غالبا. ing تدل على فعل حدث بالفعل أو يستمر، وto تدل على فعل جديد أو مطلوب بعده.`)
];

const purpose = [
  h(`Section 6: To Meaning "In Order To"`),
  m(`أحيانا تأتي to بمعنى: من أجل أو لكي. وهي تساوي in order to و so as to. وبعدها الفعل الأصلي.`),
  e(`I study hard to get good marks.\n\nSama went home early in order to welcome the visitors.`),
  s(`لكن رأيت to ويأتي بعدها ing.`),
  m(`نعم، في القسم التالي.`)
];

const prepTo = [
  h(`Section 7: To Followed by the ing Form`),
  m(`أحيانا تكون to جزءا من تعبير ثابت. وبعدها يأتي ing أو اسم. ومن هذه التعبيرات:`),
  p(`adapt to يعني يتأقلم مع. apply to يعني يطبق على. be used to يعني يكون معتادا على. become used to وget used to وgrow used to تعني يتعود على. be accustomed to يعني معتاد على. be opposed to يعني يعترض على. confess to يعني يعترف بـ. contribute to يعني يساهم في. devote to يعني يخصص لـ. lead to يعني يؤدي إلى. look forward to يعني يتطلع إلى. object to يعني يعترض على. take to يعني يعتاد على.`),
  e(`I look forward to spending the holidays in Sharm.\n\nRodayna took to living in Aswan.`),
  s(`كيف أعرف أن to جزء من تعبير ثابت؟`),
  m(`نجرب أن نضع بعدها اسما. نقول: I look forward to it. الجملة صحيحة، إذن to هنا حرف جر وبعدها ing. أما في I want to go فلا نستطيع أن نقول: I want to it.`)
];

const expressions = [
  h(`Section 8: Expressions Followed by ing`),
  m(`وهناك تعبيرات يأتي بعدها ing دائما:`),
  p(`be busy يعني مشغول بـ. be interested in يعني مهتم بـ. be worth يعني يستحق. cannot help يعني لا يستطيع أن يتوقف عن. cannot stand يعني لا يطيق. feel like يعني يود. It is a waste of money يعني مضيعة للمال. It is a waste of time يعني مضيعة للوقت. It is no good وIt is no use تعنيان لا فائدة من. prefer ... to ... تعني يفضل كذا على كذا.`),
  e(`It is a waste of money buying this second-hand car.\n\nI prefer drinking coffee to eating sweets.\n\nI cannot help feeling sorry for this poor man.`)
];

const special = [
  h(`Section 9: Special Cases`),
  m(`الحالة الأولى: بعض الأفعال يأتي بعدها مفعول به ثم to مع الفعل الأصلي. منها: advise يعني ينصح، وallow يعني يسمح، وask يعني يطلب، وbeg يعني يتوسل، وchallenge يعني يتحدى، وchoose يعني يختار، وcommand يعني يأمر، وencourage يعني يشجع، وexpect يعني يتوقع، وforce يعني يجبر، وhelp يعني يساعد، وhire يعني يوظف شخصا، وinstruct يعني يأمر، وinvite يعني يدعو، وmotivate يعني يحفز، وorder يعني يأمر، وpermit يعني يسمح، وpersuade يعني يقنع، وpromise يعني يعد، وremind يعني يذكر، وteach يعني يعلم، وtell يعني يأمر، وurge يعني يحث، وwant يعني يريد، وwarn يعني يحذر، وwould like يعني يود.`),
  e(`I advised Ola to see a doctor.\n\nRodayna allows Ahmed to play with her toys.\n\nOur teacher has asked us to write a letter.\n\nWe will choose Mr Nasser to be the manager.`),
  s(`وماذا في المبني للمجهول؟`),
  m(`يأتي to مع الفعل الأصلي مباشرة بعد الفعل:`),
  e(`Ola was advised to see a doctor.\n\nAhmed is allowed to use Rodayna's toys.\n\nWe have been asked to write a letter.\n\nMr Nasser will be chosen to be the manager.`),
  s(`وهل هناك حالة تختلف؟`),
  m(`نعم. الأفعال advise و allow و forbid و recommend و permit و encourage، إذا لم يأت بعدها مفعول به، يأتي بعدها ing.`),
  e(`We do not allow smoking here.`),
  p(`وإذا وجد مفعول به نستخدم to:`),
  e(`We do not allow anyone to smoke here.`),
  s(`والحالة الأخيرة؟`),
  m(`الأفعال hear و see و notice و watch. إذا أردنا الحدث كاملا نستخدم الفعل الأصلي بعد المفعول به. وإذا أردنا جزءا من الحدث فقط نستخدم ing.`),
  e(`I heard Mariam sing a song.`),
  p(`معناها: سمعت الأغنية كلها.`),
  e(`I heard Mariam singing a song.`),
  p(`معناها: سمعت جزءا من الأغنية.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`The school does not allow ______ phones in the classroom.`, [`to use`, `using`, `use`, `used`], 1,
    `الطالب: سأفكر. الفعل allow ليس بعده مفعول به. فبعد allow دون مفعول به نستخدم ing. أختار B.\n\nماريو: إجابة صحيحة. والخيار A مغر لأن allow كثيرا ما يأتي مع to، لكن ذلك عند وجود مفعول به مثل: allow students to use.`)
];

const conclusion = [
  h(`Section 10: Conclusion`),
  m(`نلخص أهم النقاط. بعد avoid و enjoy و finish نستخدم ing. وبعد decide و hope و want نستخدم to مع الفعل الأصلي. الأفعال stop و remember و forget و regret و try و go on يتغير معناها. وبعد would و starting نستخدم to فقط. ولا تنسوا to التي تكون جزءا من تعبير ثابت، فبعدها ing.`),
  s(`أشعر أن الفكرة أصبحت واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const gerundsInfinitivesPart = {
  id: "gerunds-infinitives",
  maxGroups: 32,
  title: "Gerunds and Infinitives",
  steps: [intro, welcome, ingVerbs, toVerbs, both, meaning, purpose, prepTo, expressions, special, conclusion].flat()
};
