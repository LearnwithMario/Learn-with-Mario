import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Relative Clauses`),
  h(`ضمائر الوصل في الإنجليزية`),
  p(`في هذا الدرس سنتعلم كيف نربط جملتين في جملة واحدة باستخدام ضمائر الوصل: who و whom و which و whose و that، ثم where و when. سنعرف متى نستخدم كل ضمير، ومتى نحذفه، وكيف نختصر الجملة، وكيف نتجنب الأخطاء الشائعة في الامتحان.`)
];

const idea = [
  h(`Section 1: The Idea and the Three Steps`),
  m(`أهلا بكم. أنا مَارِيُو. اليوم نتعلم ضمائر الوصل. وظيفتها أن تربط جملتين في جملة واحدة، فيصبح الكلام أقصر وأوضح.`),
  s(`أهلا يا ماريو. المشكلة أنني لا أعرف أي ضمير أختار.`),
  m(`سنتبع ثلاث خطوات. الأولى: نبحث في الجملة الثانية عن عنصر مُشْتَرَك، أي اسم أو ضمير يعود على اسم في الجملة الأولى. الثانية: نحدد موقعه في الجملة الثانية. هل هو فَاعِل، أم مَفْعُولٌ بِهِ، أم صفة ملكية؟ الثالثة: نضع ضمير الوصل بعد الاسم الذي يعود عليه في الجملة الأولى، ثم نكتب الجملة الثانية بعد حذف العنصر المشترك.`),
  s(`هل نجرب مثالا؟`),
  m(`نعم.`),
  e(`That is the doctor. He cured your father.`),
  p(`العنصر المشترك هو He، ويعود على doctor. وهو فاعل لأن بعده فعل cured. والفاعل العاقل يأخذ who:`),
  e(`That is the doctor who cured your father.`)
];

const who = [
  h(`Section 2: Who`),
  m(`who تحل محل الفاعل العاقل، أي أن بعدها فعلا.`),
  e(`Ahmed has a house in Tanta. He is a rich man.\n\nAhmed, who is a rich man, has a house in Tanta.\n\nThe woman is in hospital. The woman was injured in an accident.\n\nThe woman who was injured in an accident is in hospital.`),
  s(`وهل توجد كلمات قبلها نستخدم معها who دائما؟`),
  m(`نعم. بعد someone و anyone و everybody و everyone نستخدم who.`),
  e(`Everyone who works here is friendly.`),
  s(`وهل يمكن أن أضع حرف جر قبل who؟`),
  m(`لا. القاعدة المهمة: لا يوضع حرف جر قبل who أو that أبدا. سنعود إلى هذه النقطة بعد قليل.`)
];

const whom = [
  h(`Section 3: Whom`),
  s(`وماذا لو كان الشخص مفعولا به؟`),
  m(`عندها نستخدم whom. والقاعدة السهلة: إذا جاء بعد ضمير الوصل فعل فهو فاعل. وإذا جاء بعده فاعل فهو مفعول به.`),
  e(`She married the man. She loved him.\n\nShe married the man whom she loved.`),
  p(`بعد whom جاء الفاعل she، إذن whom مفعول به.`),
  s(`لكنني أسمع أحيانا who بدل whom.`),
  m(`في هذه الحالة يجوز استخدام who أو whom، ويمكن أيضا حذف الضمير تماما:`),
  e(`She married the man she loved.`),
  s(`وماذا لو كان قبل الضمير حرف جر؟`),
  m(`whom يمكن أن يسبقها حرف جر.`),
  e(`The driver had an accident. We were talking about him.\n\nThe driver whom we were talking about had an accident.\n\nThe driver we were talking about had an accident.\n\nThe driver about whom we were talking had an accident.`),
  p(`وكذلك:`),
  e(`The men with whom I lived in London were honest.\n\nThe men I lived with in London were honest.`),
  s(`وهل توجد تراكيب خاصة مع whom؟`),
  m(`نعم. بعد either of و neither of و any of و none of نستخدم whom مع الأشخاص.`),
  e(`I have two brothers, none of whom is a doctor.`),
  m(`لنجرب السؤال الأول:`),
  q(`I met a man ______ works at the airport.`, [`whom`, `who`, `which`, `whose`], 1,
    `الطالب: أختار B. لأن بعد الفراغ فعلا هو works، فالضمير فاعل.\n\nماريو: إجابة صحيحة. والخيار A مغر، لكن whom تأتي قبل الفاعل وليس قبل الفعل.`)
];

const which = [
  h(`Section 4: Which`),
  m(`which تستخدم لغير العاقل، سواء كانت فاعلا أو مفعولا به.`),
  e(`That is the book which is a best seller.\n\nThe film was boring. I watched it last night.\n\nThe film which I watched last night was boring.\n\nThe film I watched last night was boring.`),
  s(`وماذا عن حرف الجر مع which؟`),
  m(`يمكن أن يأتي قبلها أو يبقى في آخر الجملة.`),
  e(`I found the camera. You were looking for it.\n\nI found the camera which you were looking for.\n\nI found the camera for which you were looking.\n\nI found the camera you were looking for.\n\nThat is the stadium at which we saw the cup final.`),
  s(`لماذا بقي for مع looking؟`),
  m(`لأن بعض الأفعال ترتبط دائما بحرف جر، مثل object to و reply to و prepare for و apologize for و know about و depend on. حرف الجر جزء من الفعل، فلا نحذفه.`),
  s(`وهل تعود which على جملة كاملة أحيانا؟`),
  m(`نعم. عندها نضع فاصلة قبلها.`),
  e(`She came first, which made her parents pleased.\n\nHe played a long game of tennis with his brother, which made him tired.`),
  p(`هنا which تعود على الجملة السابقة كلها. وفي هذه الحالة لا نستخدم that.`)
];

const that = [
  h(`Section 5: That`),
  m(`that يمكن أن تحل محل who و whom و which. لكن لا يسبقها حرف جر، ولا تأتي بعد فاصلة أبدا.`),
  e(`I like the dress that Mona is wearing.`),
  s(`إذن لماذا نتعلم الضمائر الأخرى؟`),
  m(`لأن هناك حالات يجب فيها استخدام that. إذا ظهرت في الجملة الأولى إحدى الكلمات all أو any أو everything أو little أو much أو few أو anything أو the only أو none أو no أو only أو something، فنستخدم that.`),
  e(`I showed him all the letters that I had received.`),
  p(`لكن إذا جاء حرف جر مثل of قبل الضمير، نستخدم which:`),
  e(`I took three photos, all of which are not clear.`),
  s(`وماذا بعد صفات التفضيل؟`),
  m(`بعد صفة التفضيل نستخدم that لغير العاقل. ومع العاقل يمكن استخدام who أو that.`),
  e(`This is the best book that I have ever read.\n\nHe was the best king who ever sat on the throne.`),
  s(`وكيف نستخدم that مع الجمل التي تبدأ بـ It is؟`),
  m(`نربطها بـ that دائما.`),
  e(`It is Heba that always gets high marks.\n\nIt was Greece that won the final match.`),
  p(`وبعد كلمة way يمكن أن نستخدم that أو in which. وبعد كلمة reason يمكن أن نستخدم that أو why.`),
  e(`He told me the way that I can make cake.\n\nRahma told me the reason why she was absent.`),
  s(`وكيف أتعامل مع حرف الجر والضمير who؟`),
  m(`تذكروا: لا حرف جر قبل who أو that.`),
  e(`The man for whom he works is German.\n\nThe man who he works for is German.`),
  m(`السؤال الثاني:`),
  q(`She told me everything ______ she knew about the accident.`, [`which`, `who`, `that`, `whom`], 2,
    `الطالب: أختار A، لأن everything شيء وليس شخصا، فنستخدم which.\n\nماريو: هذا خلط شائع. بعد everything نستخدم that دائما. الإجابة الصحيحة هي C. أما A فهي الخيار الذي يغري كثيرا، لكن الكلمات مثل everything و all و anything تفرض استخدام that.`)
];

const omit = [
  h(`Section 6: Omitting the Pronoun, and "With"`),
  s(`متى نستطيع حذف ضمير الوصل؟`),
  m(`إذا كان في موضع المفعول به، أي بعده فاعل، يمكن حذف who أو which أو that.`),
  e(`The boy I wanted to talk to was not at home.\n\nThe shoes Basem bought do not fit very well.\n\nIs there anything I can do?`),
  s(`وماذا عن with؟ رأيتها في الأسئلة.`),
  m(`with تأتي أحيانا بمعنى who أو which أو that مع have أو has أو had.`),
  e(`I live in a villa which has four rooms.\n\nI live in a villa with four rooms.\n\nI married a woman who has a degree in medicine.\n\nI married a woman with a degree in medicine.`)
];

const what = [
  h(`Section 7: What and Which`),
  s(`ما الفرق بين what و which؟`),
  m(`what تعني: الشيء الذي. ولا يأتي قبلها اسم. أما which فتأتي بعد اسم.`),
  e(`The things that we saw astonished us.\n\nWhat we saw astonished us.\n\nThe thing that annoys him is that his friend always comes late.\n\nWhat annoys him is that his friend always comes late.\n\nI watched the goal which Ronaldo scored.`)
];

const whose = [
  h(`Section 8: Whose`),
  s(`وماذا عن whose؟`),
  m(`whose تعوض صفة الملكية مثل his و her و their و your و its. ويأتي بعدها دائما اسم الشيء المملوك.`),
  e(`The man reported the robbery to the police. His flat was robbed.\n\nThe man whose flat was robbed reported the robbery to the police.\n\nThe plane had to land. Its engine was out of order.\n\nThe plane whose engine was out of order had to land.\n\nI met the boy whose father was killed.`),
  s(`وكيف أعرف أن الكلمة بعدها اسم وليست فعلا؟`),
  m(`بعض الكلمات تصلح فعلا واسما معا، مثل help و hope و likes و dislikes و exports و imports و pay و visit و stay و wish و design و cause. بعد whose تكون اسما.`),
  e(`He is an architect whose designs are attractive.\n\nChina is a country whose exports exceed its imports.`),
  p(`ويمكن أن يسبق whose حرف جر:`),
  e(`This is my uncle in whose villa I was brought up.`)
];

const place = [
  h(`Section 9: Where and When`),
  m(`where تأتي بعد اسم مكان، وتعوض عبارة مثل in it أو at it. لها شرطان. الأول أن يأتي بعدها فاعل ثم فعل. والثاني ألا تنتهي الجملة بحرف جر، لأن حرف الجر دخل في where نفسها. وإذا اختل أحد الشرطين نستخدم which.`),
  e(`This is my school. I study in it.\n\nThis is my school where I study.\n\nThis is my school in which I study.\n\nAli went to the prison. He spends the rest of his life in it.\n\nAli went to the prison where he spends the rest of his life.`),
  s(`وكيف أعرف متى أستخدم which بدلا من where؟`),
  m(`عندما يكون المكان مفعولا به مباشرا، لا ظرف مكان.`),
  e(`That is the house which we built.\n\nAlex, which I love, is the best city in the world.`),
  p(`في المثالين، المكان هو الشيء الذي بنيناه أو أحببناه. ليس مكانا حدث فيه الفعل.`),
  s(`وهل توجد تراكيب أخرى مع where؟`),
  m(`نعم. يمكن أن نقول:`),
  e(`I took my sister to where my father was waiting.\n\nThe driver took me from where the bus had broken down.\n\nAlex, which is where I live, is a nice city.`),
  p(`وبعد كلمات some و any و every و nowhere و place، يمكن أن نستخدم where أو that، أو نحذفها.`),
  e(`I want to find a place where I can have dinner.\n\nThere is nowhere that I can have tea here.`),
  m(`when لها نفس الفكرة، لكنها للزمن. الشرطان نفسهما.`),
  e(`June is the month. We go on holiday in it.\n\nJune is the month when we go on holiday.\n\nRamadan is a special month when we fast.`),
  p(`وإذا كان الزمن مفعولا به نستخدم which:`),
  e(`Ramadan, which I love, is the month when we fast.\n\nWomen's Day, which we celebrate on the sixteenth of March, marks an important event.`),
  p(`وهناك تركيب which is when:`),
  e(`Saturday, which is when we meet, is the first day of the week.`),
  p(`وبعد time و month و week و year و moment يمكن أن نستخدم when أو that، أو نحذفها.`),
  e(`I cannot remember the time when we first met.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`Cairo, ______ is where I was born, is a huge city.`, [`that`, `which`, `who`, `whose`], 1,
    `الطالب: سأفكر. توجد فاصلة قبل الفراغ، وthat لا تأتي بعد فاصلة. وCairo مكان وليس شخصا، فإذن لا نستخدم who. والمقصود التركيب which is where. أختار B.\n\nماريو: إجابة صحيحة ومنظمة. والخيار A هو أكثر خيار يغري، لكنه خطأ بسبب الفاصلة.`)
];

const shorten = [
  h(`Section 10: Shortening the Relative Clause`),
  s(`سمعت أن هناك طريقة لاختصار هذه الجمل.`),
  m(`نعم. يمكن حذف who أو which مع الفعل to be.`),
  e(`The thief who was arrested yesterday stole a lot of money from the bank.\n\nThe thief arrested yesterday stole a lot of money from the bank.\n\nThe apples which are in that basket are all bad.\n\nThe apples in that basket are all bad.\n\nJohn Smith, who is a famous runner, was interviewed on TV.\n\nJohn Smith, a famous runner, was interviewed on TV.`),
  s(`وماذا عن الفعل المبني للمجهول؟`),
  m(`نحذف who أو which مع to be، ونبقي التصريف الثالث، كما في arrested.`),
  s(`وماذا لو كان الفعل بعد الضمير مبنيا للمعلوم؟`),
  m(`عندها نحذف who أو which ونضيف ing إلى الفعل.`),
  e(`The boys who take part in the race will be given prizes.\n\nThe boys taking part in the race will be given prizes.`),
  p(`وإذا كان الفعل من أفعال التمني مثل want و wish و desire:`),
  e(`The boys who wish to play will be tested first.\n\nThe boys wishing to play will be tested first.`),
  p(`وهذا الأسلوب يستخدم مع There is و There are و There was و There were:`),
  e(`There are boys playing near my villa.`)
];

const conclusion = [
  h(`Section 11: Conclusion`),
  m(`لنلخص أهم النقاط. who للفاعل العاقل، وwhom للمفعول العاقل، وwhich لغير العاقل، وwhose للملكية. that لا يسبقها حرف جر ولا فاصلة. where للمكان، وwhen للزمن. وwhat تعني: الشيء الذي. ويمكن حذف الضمير إذا كان مفعولا به.`),
  s(`أشعر أنني استوعبت الفكرة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const relativeClausesPart = {
  id: "relative-clauses",
  maxGroups: 32,
  title: "Relative Clauses",
  steps: [intro, idea, who, whom, which, that, omit, what, whose, place, shorten, conclusion].flat()
};
