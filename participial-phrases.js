import { m, s, p, h, e, q } from "./builders.js";

const part1 = [
  h(`Participial Phrases: عِبَارَاتُ اسْمِ الفَاعِلِ وَاسْمِ المَفْعُولِ`),
  p(`في هذا الدرس نتعلم كيف نختصر جملة طويلة إلى عبارة قصيرة تبدأ بفعل في آخره ing، أو بالصيغة الثالثة للفعل. نتعلم متى نستخدم كل صيغة، وكيف نتجنب الأخطاء الشائعة في الامتحان.`),
  h(`Part 1: What Is a Participial Phrase?`),
  m(`أهلًا وسهلًا. أنا ماريو، وسنتعلم معًا طريقة جميلة لاختصار الجمل. اسم الدرس Participial Phrases.`),
  s(`أهلًا يا ماريو. اسم الدرس يبدو صعبًا. ما معناه؟`),
  m(`الفكرة بسيطة. هي عبارة تبدأ بفعل في آخره ing، أو تبدأ بالصيغة الثالثة للفعل، وتسمى past participle. لهذا يسميها الكتاب عبارات اسم الفاعل وعبارات اسم المفعول. لنبدأ بمثال.`),
  e(`When she looked in the mirror, she didn't like her new blouse.`),
  m(`في هذه الجملة الفاعل واحد في الجزأين، وهو she. وبدلًا من تكراره نختصر الجزء الأول هكذا:`),
  e(`Looking in the mirror, she didn't like her new blouse.`),
  s(`لاحظت أن when اختفت، وأن she اختفت أيضًا، وأن looked أصبحت looking.`),
  m(`ملاحظة دقيقة. حذفنا أداة الربط، وحذفنا الفاعل، وحوّلنا الفعل إلى صيغة ing. وهذا ما سنفعله في كل أمثلة الدرس.`),
  s(`وهل نستخدم ing دائمًا؟`),
  m(`لا. الأمر يعتمد على نوع الجملة الأولى. إذا كانت مبنيةً لِلْمَعْلُومِ، أي أن الفاعل هو من يقوم بالفعل، نستخدم ing. أما إذا كانت مبنيةً لِلْمَجْهُولِ، أي أن الفاعل يقع عليه الفعل، فنستخدم الصيغة الثالثة. هذا مثال على الحالة الثانية:`),
  e(`After the thief was arrested by the police, he was taken to prison.\nArrested by the police, the thief was taken to prison.`),
  m(`حذفنا After، وحذفنا he، وبقي الفعل arrested. ولاحظوا أن الاسم the thief ظهر في الجملة الرئيسية، لأن الفاعل لم يعد مذكورًا في العبارة الأولى.`)
];

const part2 = [
  h(`Part 2: Present Participial Phrases`),
  s(`إذن متى نستخدم ing بالتحديد؟`),
  m(`نستخدمها مع الجمل المبنية للمعلوم في ست حالات. الحالة الأولى مع while أو as.`),
  e(`While I was walking in the street, I lost my keys.\nWalking in the street, I lost my keys.`),
  m(`الحالة الثانية مع when.`),
  e(`When I opened the door of the room, I realised that Ahmed was asleep.\nOpening the door of the room, I realised that Ahmed was asleep.`),
  m(`الحالة الثالثة مع after أو as soon as أو once.`),
  e(`As soon as Sama arrives home, she takes a rest.\nArriving home, Sama takes a rest.`),
  m(`الحالة الرابعة مع because.`),
  e(`Because I was very ill, I didn't go to school.\nBeing very ill, I didn't go to school.`),
  s(`لماذا أصبحت was هنا being؟`),
  m(`لأن was من الفعل to be، وصيغة ing من هذا الفعل هي being.`),
  m(`الحالة الخامسة تبدأ بـ by متبوعة بفعل ing، أو بـ by the use of متبوعة باسم. وفي هذه الحالة نحذف by فقط، أو نحوّل الاسم إلى فعل ing.`),
  e(`By wearing a lot of clothes, I kept warm in the cold weather.\nWearing a lot of clothes, I kept warm in the cold weather.\n\nBy the use of a map, we found the way.\nUsing a map, we found the way.`),
  m(`الحالة السادسة مع who أو which أو that. نحذف الضمير ونحوّل الفعل إلى ing.`),
  e(`The man who is wearing a black jacket is my uncle.\nThe man wearing a black jacket is my uncle.\n\nThe factory which produces a lot of pollution must be closed.\nThe factory producing a lot of pollution must be closed.`),
  m(`في هذه الحالة تأتي العبارة بعد الاسم الذي تصفه مباشرة. حان وقت أول سؤال.`),
  h(`Interactive Question 1`),
  m(`أكملوا الجملة التالية.`),
  q(`______ the news, my father smiled happily.`, [`Hear`, `Heard`, `Hearing`, `To hear`], 2,
    `الطالب: أختار C، لأن الأب هو الذي سمع الخبر، فنستخدم ing.\n\nماريو: إجابة صحيحة. الجملة الأصلية هي As my father heard the news, he smiled happily. الأب هو الفاعل وهو الذي يسمع، فنستخدم Hearing. أما الخيار B فيعطي معنى المبني للمجهول، وهذا لا يناسب هنا.`)
];

const part3 = [
  h(`Part 3: Negative Form and One Subject Only`),
  s(`وماذا لو كانت الجملة الأولى منفية؟`),
  m(`نضع not قبل فعل ing مباشرة.`),
  e(`Because I didn't arrive in time, I had to apologize to the manager.\nNot arriving in time, I had to apologize to the manager.`),
  s(`عندي سؤال. هل يمكن أن أكتب هذه الجملة؟`),
  e(`Walking in the street, my keys fell down.`),
  m(`سؤال ممتاز، وهذا خطأ شائع. من الذي كان يمشي في الشارع؟ المفاتيح لا تمشي. هناك قاعدة مهمة: لا بد أن يكون الفاعل واحدًا في الجملتين. الصحيح هو:`),
  e(`Walking in the street, I lost my keys.`),
  m(`ولنأخذ مثالًا آخر من الكتاب:`),
  e(`As mum was waiting for us to arrive, she fell asleep in the chair.\nWaiting for us to arrive, mum fell asleep in the chair.`),
  m(`الاسم mum هو من كان ينتظر، وهو من نام. ولاحظوا أننا كتبنا mum بدلًا من she بعد الفاصلة، ليكون الفاعل واضحًا.`)
];

const part4 = [
  h(`Part 4: Past Participial Phrases`),
  s(`وكيف نتعامل مع الجمل المبنية للمجهول؟`),
  m(`نبدأ العبارة بالصيغة الثالثة للفعل، ولدينا ثلاث حالات. الأولى مع when أو as.`),
  e(`When my car was repaired by the mechanic, it worked better.\nRepaired by the mechanic, my car worked better.`),
  m(`الثانية مع after أو as soon as أو once.`),
  e(`After lunch was prepared by the cook, it was served to the guests.\nPrepared by the cook, lunch was served to the guests.`),
  m(`الثالثة مع because.`),
  e(`Because Nada is supported by her family, she feels confident.\nSupported by her family, Nada feels confident.`),
  s(`ماذا حدث للفعل المساعد، مثل was وis؟`),
  m(`حذفناه مع أداة الربط والفاعل. وبقيت الصيغة الثالثة فقط. وفي النفي نضع not قبلها.`),
  e(`Because he was not punished for his mistakes, he repeated them.\nNot punished for his mistakes, he repeated them.`),
  m(`وهنا أيضًا لا بد أن يكون الاسم بعد الفاصلة هو نفسه الذي وقع عليه الفعل.`),
  e(`When food is cooked well, it is both healthy and delicious.\nCooked well, food is both healthy and delicious.`),
  s(`أحيانًا لا أعرف هل أختار ing أم الصيغة الثالثة.`),
  m(`هناك سؤال بسيط يحل المشكلة: هل الاسم بعد الفاصلة يقوم بالفعل أم يقع عليه الفعل؟ Sama تصل بنفسها، فنقول Arriving. أما my car فلا تصلح نفسها، بل يصلحها الميكانيكي، فنقول Repaired.`),
  h(`Interactive Question 2`),
  m(`أكملوا الجملة.`),
  q(`______ by the teacher, the students felt proud.`, [`Praising`, `Praised`, `To praise`, `Having praised`], 1,
    `الطالب: أختار A، لأن ing هي الأكثر استخدامًا.\n\nماريو: لا بأس، هذا تفكير شائع. لكن لنسأل: من الذي مدح الآخر؟ المعلم هو من مدح الطلاب، أي أن الطلاب وقع عليهم الفعل. وكلمة by the teacher دليل على المبني للمجهول. فالإجابة الصحيحة هي B، وهي Praised. أما Praising فتعني أن الطلاب هم من يمدحون غيرهم.\n\nالطالب: فهمت. السؤال هو من يفعل ومن يقع عليه الفعل.`)
];

const part5 = [
  h(`Part 5: Perfect Participial Phrases`),
  s(`هناك قسم أخير في الكتاب يبدأ بـ Having. ما هو؟`),
  m(`نستخدمه عندما يحدث الفعل الأول وينتهي قبل الفعل الثاني، في الماضي. تأتي بعد أدوات مثل after وas soon as وonce وwhen وthe moment. وفي المبني للمعلوم نستخدم Having ثم الصيغة الثالثة للفعل.`),
  e(`After I had done my homework, I went to bed.\nHaving done my homework, I went to bed.\n\nAs soon as Ayman finished the report, he took a rest.\nHaving finished the report, Ayman took a rest.`),
  s(`ولماذا لا نكتفي بـ ing؟ لماذا نضيف Having؟`),
  m(`لأن Having تؤكد أن الفعل الأول انتهى تمامًا قبل بدء الفعل الثاني. أنهى أيمن التقرير أولًا، ثم استراح.`),
  s(`وماذا عن المبني للمجهول؟`),
  m(`نستخدم Having been ثم الصيغة الثالثة للفعل.`),
  e(`After my flat had been decorated, it looked fantastic.\nHaving been decorated, my flat looked fantastic.`),
  m(`ولا بد أن يكون الاسم بعد الفاصلة هو نفسه الذي وقع عليه الفعل.`),
  e(`After the car had been checked by the mechanic, it used less petrol.\nHaving been checked by the mechanic, the car used less petrol.`),
  s(`إذن Having done للمعلوم، وHaving been done للمجهول.`),
  m(`تمامًا. لنجرب الآن.`),
  h(`Interactive Question 3`),
  m(`اقرأوا الجملة الأصلية في السؤال، ثم اختاروا الصيغة المختصرة الصحيحة.`),
  q(`After the room had been cleaned by the workers, it looked brand new.`, [
    `Cleaning by the workers, the room looked brand new.`,
    `Having cleaned by the workers, the room looked brand new.`,
    `Having been cleaned by the workers, the room looked brand new.`,
    `Been cleaned by the workers, the room looked brand new.`
  ], 2, `الطالب: أظن أن الإجابة C. الغرفة وقع عليها الفعل، والتنظيف حدث قبل أن تبدو جديدة.\n\nماريو: إجابة صحيحة. الجملة الأصلية مبنية للمجهول وفي الماضي التام، فنحتاج Having been ثم الصيغة الثالثة. الخيار B هو الأكثر إغراءً، لكنه يعني أن الغرفة نفسها هي التي نظفت، وهذا غير منطقي. أما A فتصلح لمبني للمعلوم، وD ينقصه Having.`)
];

const part6 = [
  h(`Part 6: Smart Learning Tips`),
  s(`هل هناك طرق سريعة لحل أسئلة الامتحان؟`),
  m(`نعم، هذه أهم النصائح:\n\nأولًا، إذا رأينا الجملة تبدأ بفعل ثم فاصلة، فغالبًا نحن أمام Participial Phrase. ننظر إلى الاسم الذي بعد الفاصلة.\n\nثانيًا، إذا كان هذا الاسم يقوم بالفعل، نختار ing. وإذا كان يقع عليه الفعل، نختار الصيغة الثالثة.\n\nثالثًا، إذا كان الفعل الأول قد انتهى قبل الثاني، نختار Having، أو Having been في المبني للمجهول.\n\nرابعًا، وجود by ثم من قام بالفعل دليل قوي على المبني للمجهول.\n\nخامسًا، في النفي نضع not قبل الفعل مباشرة، مثل Not arriving وNot punished.`),
  s(`هذه قواعد سهلة التذكر.`),
  m(`رائع. تذكروا أن الفاعل يجب أن يكون واحدًا في الجملتين، وأن نوع الجملة يحدد الصيغة. الآن جاء وقت الاختبار.`)
];

export const participialPhrasesPart = {
  id: "participial-phrases",
  maxGroups: 30,
  title: "Participial Phrases",
  steps: [part1, part2, part3, part4, part5, part6].flat()
};
