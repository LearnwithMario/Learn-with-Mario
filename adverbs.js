import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Adverbs`),
  h(`الظروف: التكرار، الزمان، المكان، الغرض، الدرجة، الطريقة`),
  p(`في هذا الدرس سنتعرف على الظرف وأنواعه الستة، وأين نضع كل نوع في الجملة. ثم نتعلم كيف نكوّن ظرف الطريقة من الصفة، ونفرق بين الكلمات المتشابهة مثل hard و hardly، وlate و lately، وgood و well. وننتهي بملاحظات مهمة للامتحان.`)
];

const idea = [
  h(`Section 1: What Is an Adverb?`),
  m(`أهلا بكم. أنا مَارِيُو. الظرف كلمة تعبر عن التكرار، أو الزمان، أو المكان، أو الغرض، أو الدرجة، أو الطريقة. وله ستة أنواع.`),
  s(`هل نرى أمثلة لكل نوع؟`),
  m(`نعم.`),
  p(`ظروف المكان: outside, upstairs, here, there, everywhere\n\nظروف التكرار: often, never, always, sometimes\n\nظروف الزمان: afterwards, before, yet, still, later\n\nظروف الطريقة: well, quickly, carefully, beautifully\n\nظروف الغرض: to avoid, to get, to remember\n\nظروف الدرجة: very, so, extremely`)
];

const frequency = [
  h(`Section 2: Adverbs of Frequency`),
  m(`نبدأ بظروف التكرار. تدل على درجة تكرار الحدث. وهذه أهمها:`),
  e(`always, usually, often, frequently, sometimes, occasionally, rarely, seldom, never, consistently, regularly`),
  p(`ومعناها بالترتيب: دائما، عادة، غالبا، كثيرا، أحيانا، بين الحين والآخر، نادرا، نادرا، أبدا، باستمرار، بشكل منتظم.`),
  s(`وأين نضعها في الجملة؟`),
  m(`نضعها قبل الفعل الرئيسي، وبعد فعل be، وبعد الفعل المساعد الأول مثل have و will و can.`),
  e(`Mr Nasser always arrives at work on time.\n\nMr Nasser is always at work on time.`),
  s(`وهل تأتي في بداية الجملة؟`),
  m(`بعضها فقط، مثل sometimes. تأتي في البداية أو في النهاية.`),
  e(`Sometimes, Yara prepares the family lunch.\n\nYara prepares the family lunch sometimes.`),
  p(`وهناك تعبيرات تكرار تأتي غالبا في البداية أو النهاية:`),
  e(`once, twice, three times, four times`),
  p(`وبعدها: a day, a week, a month, a year. وكذلك every morning, every day, every week, every year.`),
  e(`I get up early every morning.\n\nEvery morning, I get up early.`),
  m(`السؤال الأول:`),
  q(`Omar ______ late for school.`, [`is never`, `never is`, `does never`, `never be`], 0,
    `الطالب: أختار A، لأن الفعل be موجود، وظرف التكرار يأتي بعده.\n\nماريو: إجابة صحيحة. والخيار B مغر، لكن ظروف التكرار لا تسبق be.`)
];

const others = [
  h(`Section 3: Time, Place, Purpose, Degree and Manner`),
  m(`ظروف الزمان تدل على وقت حدوث الفعل. وتأتي غالبا في بداية الجملة أو نهايتها، وقد تأتي بعد الأفعال. وأمثلتها:`),
  e(`today, yesterday, now, still, currently, afterwards, after, before, yet`),
  e(`I have not done the shopping yet.\n\nI am sure we met somewhere before.\n\nShe is still doing the shopping.`),
  m(`ظروف المكان تدل على مكان حدوث الفعل. وتأتي غالبا في البداية أو النهاية. وأمثلتها:`),
  e(`inside, outside, here, there, somewhere, everywhere, outdoors, indoors`),
  e(`I have lived here since I was born.\n\nThe children are playing outdoors.`),
  m(`ظروف الغرض عبارات تبدأ بـ to مع الفعل الأصلي. وهي بمعنى: لكي. وتأتي في البداية أو النهاية.`),
  e(`I follow a strict diet to lose weight.\n\nTo overcome a challenge, you need to work hard.`),
  m(`ظروف الدرجة تحدد درجة الصفة. وأمثلتها:`),
  e(`quite, rather, so, very, extremely, completely, utterly, totally, absolutely, significantly, greatly, largely, considerably, slightly`),
  e(`The weather is very hot today.\n\nShe is completely exhausted.`),
  m(`ظروف الطريقة تصف كيف حدث الفعل. وهي تجيب عن السؤال بـ how.`),
  e(`How did Sama write?\n\nShe wrote clearly.\n\nHow does he walk?\n\nHe walks quickly.`),
  p(`وتأتي بعد الفعل أو بعد المفعول به:`),
  e(`A tortoise moves slowly.\n\nRodayna spoke to me quietly.`)
];

const formation = [
  h(`Section 4: Turning Adjectives into Adverbs of Manner`),
  s(`كيف نصنع ظرف الطريقة؟`),
  m(`غالبا نضيف ly إلى الصفة.`),
  e(`impressive, impressively\n\nweak, weakly\n\nsignificant, significantly\n\nquiet, quietly`),
  p(`وإذا انتهت الصفة بحرف l، نضيف ly أيضا، فيصبح الحرف l مضاعفا.`),
  e(`hopeful, hopefully\n\nbeautiful, beautifully`),
  p(`وإذا انتهت الصفة بـ le، نحذف e ونضيف y.`),
  e(`terrible, terribly\n\nsensible, sensibly`),
  p(`وإذا انتهت الصفة بحرف y مسبوق بحرف ساكن، نحول y إلى ily.`),
  e(`happy, happily\n\ncrazy, crazily`),
  p(`وإذا انتهت الصفة بـ ly أصلا، مثل friendly، لا نضيف إليها ly. نستخدم عبارة تبدأ بـ in وتنتهي بـ way.`),
  e(`friendly, in a friendly way\n\ncowardly, in a cowardly way`),
  p(`وهناك ظروف غير منتظمة، لها الشكل نفسه أو شكل مختلف:`),
  e(`good, well\n\nfast, fast\n\nhard, hard\n\nlate, late\n\nearly, early`),
  m(`السؤال الثاني:`),
  q(`He answered the question ______.`, [`sensible`, `sensibly`, `sensiblely`, `sensibley`], 1,
    `الطالب: أختار C، لأننا نضيف ly إلى الصفة.\n\nماريو: هذه هي القاعدة العامة، لكن الصفة sensible تنتهي بـ le. لذلك نحذف e ونضيف y. الإجابة الصحيحة هي B، sensibly. والخيار C يضيف ly دون حذف le.`)
];

const confusion = [
  h(`Section 5: Clear Up the Confusion`),
  m(`الآن نفرق بين كلمات متشابهة. أولا: hard و hardly.`),
  p(`hard صفة بمعنى: صلب، أو صعب، أو شاق.`),
  e(`This rock is too hard to be broken easily.\n\nLast year's exam was really hard.\n\nHe got tired of the hard work in that factory.`),
  p(`hard ظرف بمعنى: بجد، أو بقوة.`),
  e(`My father has worked hard to provide a good life for our family.\n\nYou must hit the rock hard to break it.`),
  p(`hardly ظرف بمعنى: بالكاد، أو قلما. ويأتي مع any، أو at all.`),
  e(`I have eaten hardly anything today.\n\nShe hardly meets her old friends at all.`),
  p(`hardly ever تعني: almost never.`),
  e(`She hardly ever goes out.\n\nShe almost never goes out.`),
  p(`وhardly تدل على النفي.`),
  e(`He hardly speaks Spanish, does he?`),
  s(`وماذا عن late و lately؟`),
  m(`late صفة بمعنى: متأخر. تأتي قبل الاسم، أو بعد be.`),
  e(`I am late for school.\n\nThe head teacher punished the late students.`),
  p(`وتأتي صفة بمعنى: أواخر، أو قرب النهاية. وتأتي قبل الاسم فقط.`),
  e(`She is in her late forties.`),
  p(`وللظرف: late بمعنى: متأخرا. وlater بمعنى: فيما بعد. وlately بمعنى: مؤخرا.`),
  e(`I will call you later.\n\nI have visited my aunt lately.`),
  p(`وlately تساوي: recently.`),
  s(`وما الفرق بين later و latter؟`),
  m(`later ظرف بمعنى: فيما بعد.`),
  e(`I met her two years later.`),
  p(`وlater صفة بمعنى: لاحق، أو تال.`),
  e(`We will discuss this problem in a later meeting.`),
  p(`أما latter فهي اسم أو صفة بمعنى: الأخير، أو الثاني من اثنين.`),
  e(`I have two daughters: Rodayna and Sama. The latter is younger.\n\nWe will announce the result of the competition in the latter part of the program.`),
  s(`وما الفرق بين most و most of و mostly؟`),
  m(`most و most of صفة بمعنى: غالبية، أو معظم.`),
  e(`Most students like Mr Nasser.\n\nMost of my friends go to the same school.`),
  p(`وmost ظرف بمعنى: الأكثر.`),
  e(`Amira is the most intelligent student in class.\n\nI play tennis and handball, but I like football most.`),
  p(`وmostly ظرف بمعنى: أساسا، أو عادة.`),
  e(`We mostly play football, but sometimes we play table tennis.`),
  s(`وأخيرا good و well؟`),
  m(`good صفة بمعنى: جيد، أو صالح، أو طيب. وتصريفها: better, best.`),
  e(`Mr Taha is a good man.\n\nHis good presentation impressed us all.`),
  p(`وwell ظرف بمعنى: جيدا، أو بشكل جيد.`),
  e(`She did well in the final exam.`),
  p(`وwell صفة بمعنى: بصحة جيدة.`),
  e(`How are you? Very well, thanks.`),
  p(`وتصريف well هو better, best. ويمكن استخدام good اسما بمعنى: الخير.`),
  e(`Exercise does me good.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`I have two brothers, Ali and Hassan. The ______ is a doctor.`, [`later`, `late`, `latter`, `lately`], 2,
    `الطالب: سأفكر. الجملة تتحدث عن اثنين، والمقصود الثاني منهما. لا أريد ظرفا ولا صفة. أريد اسما بمعنى: الأخير. أختار C.\n\nماريو: إجابة صحيحة ومرتبة. والخيار A مغر لأنه يشبه latter، لكن later ظرف أو صفة، وليس اسما.`)
];

const notes = [
  h(`Section 6: Important Notes`),
  m(`ملاحظات مهمة. الأولى: الصفة تصف الاسم، وظرف الطريقة يصف الفعل.`),
  e(`She is a good speaker.\n\nShe speaks well.\n\nAmir is a quick runner.\n\nAmir runs quickly.\n\nChess is an indoor game.\n\nChess is played indoors.`),
  m(`الثانية: بعد how نستخدم صفة لوصف الاسم، وظرفا لوصف الفعل.`),
  e(`How good is his behaviour?\n\nHow well does he behave?`),
  m(`الثالثة: نقارن الظروف الطويلة مثل الصفات الطويلة، باستخدام more أو less، ثم الظرف، ثم than.`),
  e(`Sama writes more carefully than Ahmed.\n\nI drive less quickly than Moataz.`),
  m(`الرابعة: ظروف الشك والتكرار والاحتمال تأتي قبل الفعل، وليس بعده، وتأتي بعد be.`),
  e(`usually, probably, possibly, definitely`),
  e(`It is possible that he will visit us.\n\nHe will possibly visit us.`),
  m(`الخامسة: هناك ظروف تغير معنى الجملة كاملة، وتسمى ظروف الجملة. وتستخدم غالبا في بداية الجملة.`),
  e(`fortunately, luckily\n\nunfortunately, unluckily\n\nstrangely, interestingly, surprisingly\n\nclearly, undoubtedly, arguably\n\ncurrently, generally`),
  p(`ومعناها بالترتيب: لحسن الحظ، لسوء الحظ، من الغريب أو من المثير للاهتمام أو من المدهش، بوضوح أو بلا شك أو من الممكن أن يقال، حاليا أو بوجه عام.`),
  e(`Luckily, I found my lost keys.\n\nStrangely, he agreed to help us.`),
  m(`وهناك تحويلات مفيدة للامتحان.`),
  p(`الأولى: فعل مع ظرف يساوي صفة مع in أو at، ثم فعلا مضافا له ing.`),
  e(`She speaks English well.\n\nShe is good at speaking English.`),
  p(`الثانية: الظرف يساوي in ثم صفة ثم way أو manner.`),
  e(`His behaviour was friendly.\n\nHe behaved in a friendly way.`),
  p(`الثالثة: it is مع صفة تساوي ظرفا يبدأ الجملة.`),
  e(`It is strange that she refused the offer.\n\nStrangely, she refused the offer.`),
  p(`الرابعة: be ثم ظرف ثم صفة، تساوي have ثم صفة ثم اسم.`),
  e(`I am seriously ill.\n\nI have a serious illness.`),
  p(`الخامسة: الفاعل مع never أو rarely أو hardly أو no sooner، يساوي هذه الكلمات في بداية الجملة، ثم فعل مساعد، ثم الفاعل.`),
  e(`Mai never went shopping.\n\nNever did Mai go shopping.`)
];

const conclusion = [
  h(`Section 7: Conclusion`),
  m(`نلخص أهم النقاط. ظروف التكرار قبل الفعل وبعد be. ظرف الطريقة غالبا بإضافة ly، وله حالات خاصة. وhard تعني بجد، وhardly تعني بالكاد. وlately تعني مؤخرا، وlatter تعني الأخير. وwell ظرف، وgood صفة. وبعد how نختار الصفة للاسم والظرف للفعل.`),
  s(`أصبحت الفكرة واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const adverbsPart = {
  id: "adverbs",
  maxGroups: 32,
  title: "Adverbs",
  steps: [intro, idea, frequency, others, formation, confusion, notes, conclusion].flat()
};
