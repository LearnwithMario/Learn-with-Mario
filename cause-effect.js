import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Cause and Effect Structures`),
  h(`التعبير عن السبب والنتيجة`),
  p(`في هذا الدرس سنتعلم ست طرق للتعبير عن السبب والنتيجة في الكتابة الإنجليزية. سنعرف ما الذي يأتي بعد كل رابط، وأين نضعه في الجملة، وكيف نتجنب الأخطاء الشائعة في الامتحان.`)
];

const idea = [
  h(`Section 1: Cause and Effect`),
  m(`أهلا بكم. أنا مَارِيُو. السبب هو ما يجعل الشيء يحدث، والنتيجة هي ما يحدث بعد ذلك. عندما نقول: كان الطقس سيئا، فتأخرت الرحلة، فالطقس السيئ هو السبب، وتأخر الرحلة هو النتيجة.`),
  s(`وهل كل الروابط تستخدم بالطريقة نفسها؟`),
  m(`لا. بعضها يأتي بعده اسم، وبعضها يأتي بعده جملة كاملة، وبعضها يبدأ جملة جديدة. وهذا هو سبب أكثر الأخطاء. سنأخذها واحدة واحدة.`)
];

const becauseOf = [
  h(`Section 2: Because of, Due to, Owing to, Thanks to`),
  m(`المجموعة الأولى هي:`),
  e(`because of, due to, owing to, thanks to`),
  p(`الثلاثة الأولى بمعنى: بسبب. وthanks to بمعنى: بفضل. ويأتي بعدها اسم، أو عبارة اسمية، أو فعل مضاف له ing.`),
  e(`Due to the heat, crops failed.\n\nBecause of rising temperatures, ice is melting.\n\nOwing to changing rainfall patterns, crop production is falling.\n\nThanks to your support, I overcame my problems.`),
  p(`ويمكن أن تأتي في بداية الجملة أو في وسطها:`),
  e(`Because of heavy traffic, I was late for school.\n\nI was late for school because of heavy traffic.`),
  s(`وماذا لو وضعت بعدها جملة كاملة؟`),
  m(`هذا خطأ شائع. لا يأتي بعد هذه الروابط فاعل وفعل.`),
  p(`الجملة الخاطئة: Due to the heat was extreme, crops failed.\n\nالجملة الصحيحة: Due to extreme heat, crops failed.`),
  s(`ولماذا لا أستخدم thanks to مع أي سبب؟`),
  m(`لأن معناها: بفضل، فنستخدمها في السياق الإيجابي فقط. وإذا كانت النتيجة سيئة، فنختار because of أو due to، كما في هذا المثال:`),
  e(`Because of bad luck, our team lost the match.`),
  m(`السؤال الأول:`),
  q(`______ the heavy traffic, I was late for school.`, [`Because`, `Because of`, `So`, `Therefore`], 1,
    `الطالب: أختار B. بعد الفراغ اسم هو the heavy traffic، وليس جملة.\n\nماريو: إجابة صحيحة. والخيار A مغر، لكن because يأتي بعده فاعل وفعل.`)
];

const because = [
  h(`Section 3: Because, Since, As`),
  m(`المجموعة الثانية:`),
  e(`because, since, as`),
  p(`معناها: لأن. ويأتي بعدها جملة كاملة، أي فاعل وفعل.`),
  e(`Because the ice melts, seas rise.\n\nSince habitats shift, many species struggle to adapt.\n\nAs temperatures rise, extreme weather becomes more severe.`),
  p(`وتأتي في البداية أو في الوسط:`),
  e(`Because it was raining, we stayed at home.\n\nWe stayed at home because it was raining.`),
  s(`هل أستطيع أن أقول Because of temperatures rise؟`),
  m(`لا. هذا خلط بين المجموعتين. بعد because of نضع اسما، وبعد because نضع جملة.`),
  p(`الجملة الخاطئة: Because of temperatures rise, storms become stronger.\n\nالجملة الصحيحة: Because temperatures rise, storms become stronger.`),
  s(`وأحيانا أرى since بمعنى آخر.`),
  m(`نعم. تأتي since أيضا بمعنى: منذ. وعندها يمكن أن يأتي بعدها اسم، أو فعل مضاف له ing، أو جملة.`),
  e(`He has not called me since Ramadan started.\n\nHe has not called me since Ramadan.`)
];

const result = [
  h(`Section 4: As a Result, As a Consequence`),
  m(`المجموعة الثالثة:`),
  e(`as a result, as a consequence`),
  p(`بمعنى: نتيجة لذلك. نكتب جملة السبب، ثم نبدأ جملة جديدة بالرابط، ثم نضع فاصلة، ثم جملة النتيجة.`),
  e(`Ice sheets are melting. As a result, sea levels are rising.\n\nFossil fuels release carbon dioxide. As a consequence, heat is trapped in the atmosphere.`),
  s(`هل الفاصلة بعد الرابط ضرورية؟`),
  m(`نعم، وهذا خطأ شائع.`),
  p(`الجملة الخاطئة: Ice is melting fast. As a result sea levels are rising.\n\nالجملة الصحيحة: Ice is melting fast. As a result, sea levels are rising.`),
  p(`وفي اللغة غير الرسمية قد يأتي الرابط في نهاية الجملة:`),
  e(`Ice is melting fast. Sea levels are rising as a result.`),
  s(`وهل يوجد شكل آخر؟`),
  m(`نعم، عندما يأتي بعدها of:`),
  e(`as a result of, as a consequence of`),
  p(`ومعناها: نتيجة لـ. ويأتي بعدها اسم أو فعل مضاف له ing.`),
  e(`Crops failed as a result of extreme heat.\n\nSea levels are rising as a consequence of melting ice.`),
  p(`ويمكن أن تأتي في البداية أو في الوسط:`),
  e(`As a result of the ice melting fast, sea levels are rising.\n\nSea levels are rising as a result of the ice melting fast.`)
];

const therefore = [
  h(`Section 5: Therefore, Consequently`),
  m(`المجموعة الرابعة:`),
  e(`therefore, consequently`),
  p(`بمعنى: لذلك، ومن ثم. نستخدمهما بالطريقة نفسها: جملة السبب، ثم جملة جديدة تبدأ بالرابط، ثم فاصلة.`),
  e(`Temperatures are rising. Therefore, action is urgent.\n\nFloods destroy harvests. Consequently, food security is threatened.\n\nIt rained heavily. Therefore, the match was cancelled.`),
  p(`وهذه الجملة تساوي: The match was cancelled because it rained heavily.`),
  s(`وهل ننسى الفاصلة هنا أيضا؟`),
  m(`لا، لا تنسوها.`),
  p(`الجملة الخاطئة: Ice is melting fast. Therefore sea levels are rising.\n\nالجملة الصحيحة: Ice is melting fast. Therefore, sea levels are rising.`),
  p(`وهناك تعبير مشابه: that's why، بمعنى: لهذا السبب. لكنه لا يأتي بعده فاصلة.`),
  e(`Ice melts. That's why sea levels are rising.`)
];

const so = [
  h(`Section 6: So`),
  m(`المجموعة الخامسة هي so. تأتي في وسط الجملة بعد فاصلة مباشرة.`),
  e(`Temperatures are rising, so ice is melting faster.\n\nRainfall patterns are changing, so crop production is falling.`),
  s(`هل يمكن أن نبدأ جملة بـ so؟`),
  m(`في اللغة الحديثة يمكن ذلك، بمعنى: therefore. لكنه أقل رسمية.`),
  e(`The ice is melting fast. So, sea levels are rising.`),
  s(`ما الفرق بين so و so that؟`),
  m(`so للنتيجة. أما so that فللغرض.`),
  e(`Ice is melting fast, so sea levels are rising.`),
  p(`هذه نتيجة.`),
  e(`We must act now so that future generations can inherit a safe planet.`),
  p(`هذا غرض. ونضع فاصلة قبل so عندما تربط جملتين كاملتين.`),
  m(`السؤال الثاني:`),
  q(`Temperatures are rising, ______ ice is melting faster.`, [`because`, `so`, `therefore`, `as a result of`], 1,
    `الطالب: أختار C، لأن therefore تعني: لذلك.\n\nماريو: هذا خلط شائع. therefore تبدأ جملة جديدة بعد نقطة، وليس بعد فاصلة. الإجابة الصحيحة هي B. والخيار A يعكس السبب والنتيجة، والخيار D يحتاج اسما بعده.`)
];

const verbs = [
  h(`Section 7: Lead to, Result in, Cause`),
  m(`المجموعة السادسة:`),
  e(`leads to, results in, causes`),
  p(`تأتي فعلا رئيسيا في وسط الجملة. وبعد lead to و result in نضع اسما، أو فعلا مضافا له ing، وليس جملة كاملة.`),
  e(`Rising temperature leads to melting ice.\n\nOcean warming results in coral bleaching.\n\nExtreme heat causes crop failure.\n\nPoor sleep leads to tiredness.\n\nPoor sleep causes tiredness.`),
  s(`ما الخطأ الشائع هنا؟`),
  m(`وضع جملة كاملة بعد lead to.`),
  p(`الجملة الخاطئة: Rising temperatures lead to ice melts.\n\nالجملة الصحيحة: Rising temperatures lead to melting ice.`),
  m(`السؤال الثالث. فكروا جيدا. أي جملة صحيحة؟`),
  q(`Which sentence is correct?`, [
    `Due to the roads were icy, the bus was late.`,
    `Because of the icy roads, the bus was late.`,
    `The roads were icy, therefore the bus was late.`,
    `Because of the roads were icy, the bus was late.`
  ], 1, `الطالب: سأفكر. الخيار A فيه due to ثم جملة كاملة، وهذا خطأ. والخيار D فيه because of ثم جملة كاملة، وهذا خطأ أيضا. والخيار C فيه therefore بعد فاصلة، لكنها تبدأ جملة جديدة. إذن الإجابة B، لأن بعد because of اسما هو the icy roads.\n\nماريو: إجابة صحيحة ومرتبة.`)
];

const conclusion = [
  h(`Section 8: Conclusion`),
  m(`نلخص. بعد because of, due to, owing to, thanks to نضع اسما. وبعد because, since, as نضع جملة. وas a result, therefore, consequently تبدأ جملة جديدة بعدها فاصلة. وso تأتي بعد فاصلة. وlead to, result in, cause تأتي فعلا في وسط الجملة.`),
  s(`أصبحت الفكرة واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const causeEffectPart = {
  id: "cause-effect",
  maxGroups: 32,
  title: "Cause and Effect Structures",
  steps: [intro, idea, becauseOf, because, result, therefore, so, verbs, conclusion].flat()
};
