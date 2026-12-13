import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Concession Clauses`),
  h(`عبارات التناقض والاستدراك: التعبير عما هو غير متوقع`),
  p(`في هذا الدرس سنتعلم كيف نذكر فكرة مخالفة ثم نعرض فكرتنا بعدها، باستخدام although و despite و however وغيرها. سنعرف الفرق بين الروابط التي يأتي بعدها جملة، والتي يأتي بعدها اسم أو ing. ثم نتعلم عبارات رسمية للكتابة، وقواعد الترقيم، وبعض الملاحظات المتقدمة.`)
];

const idea = [
  h(`Section 1: What Is a Concession Clause?`),
  m(`أهلا بكم. أنا مَارِيُو. اليوم نتعلم كيف نعترف برأي مخالف قبل أن نعرض رأينا. وهذا أسلوب مهم في الكتابة الأكاديمية والصحفية.`),
  s(`أهلا يا ماريو. ماذا نسمي الرأي المخالف هذا؟`),
  m(`نسميه الحجة المضادة، وهي الفكرة التي تعارض وجهة نظرنا. وجمل الإقرار بالرأي الآخر هي تراكيب نستخدمها لتقديم هذه الفكرة بطريقة مهذبة قبل عرض فكرتنا.`),
  s(`وما أشهر الكلمات المستخدمة؟`),
  m(`although و though و even though و despite و in spite of و nevertheless. وكذلك however، وتدل على نتيجة غير متوقعة.`),
  e(`Although he studied hard, he failed the exam.`),
  p(`معناها: رغم أنه ذاكر بجد، فإنه رسب في الامتحان.`),
  e(`Despite being tired, she continued working.`),
  p(`معناها: رغم أنها كانت متعبة، استمرت في العمل.`)
];

const linkers = [
  h(`Section 2: Linkers Between Two Sentences`),
  m(`المجموعة الأولى: روابط يأتي بعدها جملة كاملة، وتستخدم في الوسط بين جملتين. وبعضها يبدأ جملة جديدة. هذه الروابط هي: but بمعنى لكن، وyet بمعنى ومع ذلك، وhowever بمعنى ومع ذلك، وnevertheless بمعنى ومع هذا، وnonetheless بمعنى ومع ذلك، وstill بمعنى رغم ذلك.`),
  e(`She is rich, but she is unhappy.\n\nShe is rich; however, she is unhappy.\n\nShe is rich. However, she is unhappy.\n\nThe post contained false information; nevertheless, millions of users shared it.\n\nThe post contained false information. Nevertheless, millions of users shared it.`),
  s(`هل هذه تأتي في بداية الجملة؟`),
  m(`لا. هذه الروابط تأتي في وسط الكلام بين جملتين، أو تبدأ جملة ثانية منفصلة. وبعدها جملة كاملة.`)
];

const although = [
  h(`Section 3: Although and Its Group`),
  m(`المجموعة الثانية: although و though و even though بمعنى رغم أن. وeven if بمعنى حتى لو. وwhile و whereas بمعنى في حين أن. هذه الروابط يأتي بعدها جملة، وهي جملة ثانوية، ويمكن أن تأتي في البداية أو في الوسط.`),
  e(`Although she is rich, she is unhappy.\n\nShe is unhappy although she is rich.\n\nEven if he is wrong, he will not apologize.\n\nHe will not apologize even if he is wrong.\n\nWhereas he is fit, I am overweight.\n\nI am overweight whereas he is fit.`),
  s(`ما الفرق بين even though و even if؟`),
  m(`even though تأتي مع حقيقة موجودة، فمعناها: رغم أن. وeven if تأتي مع احتمال، فمعناها: حتى لو.`),
  m(`لنجرب السؤال الأول:`),
  q(`______ it was raining, we played outside.`, [`Although`, `Despite`, `However`, `But`], 0,
    `الطالب: أختار A، لأن بعد الفراغ جملة كاملة هي it was raining.\n\nماريو: إجابة صحيحة. والخيار B مغر، لكن despite يأتي بعده اسم أو ing، وليس جملة.`)
];

const despite = [
  h(`Section 4: Despite and Its Group`),
  m(`المجموعة الثالثة: despite و in spite of و regardless of و notwithstanding. وهي حروف جر، فيأتي بعدها اسم أو فعل مضاف له ing، وليس جملة.`),
  e(`Despite being rich, she is unhappy.\n\nShe is unhappy despite being rich.\n\nNotwithstanding his mistakes, he will not apologize.\n\nHe will not apologize notwithstanding his mistakes.`),
  s(`وماذا لو وضعت جملة بعد despite؟`),
  m(`هذا خطأ شائع. نقارن:`),
  p(`Although the post was popular, it was inaccurate. هذه صحيحة.\n\nDespite the post was popular, it was inaccurate. هذه خاطئة، لأن despite لا يأتي بعدها جملة.\n\nDespite the popularity of the post, it was inaccurate. هذه صحيحة.\n\nAlthough the popularity of the post, it was inaccurate. هذه خاطئة، لأن although لا يأتي بعدها اسم.`),
  s(`وهل يمكن أن أستخدم despite مع but؟`),
  m(`لا. يجب أن نتجنب التناقض المزدوج. لا نجمع although مع but، ولا despite مع but.`),
  p(`Although the post was viral, it was false. صحيحة.\n\nAlthough the post was viral, but it was false. خاطئة.\n\nDespite being viral, the post was false. صحيحة.\n\nDespite being viral, but the post was false. خاطئة.`)
];

const rewrite = [
  h(`Section 5: The Rewrite Note`),
  s(`هل أستطيع تحويل although إلى despite دائما؟`),
  m(`ليس دائما. نستخدم despite مع ing بدلا من although فقط إذا كانت الجملة الثانية تبدأ بنفس الفاعل المحذوف من الجملة الأولى.`),
  e(`Although the post was popular, it was inaccurate.\n\nDespite being popular, the post was inaccurate.`),
  p(`هنا الفاعل واحد هو the post. وهذا صحيح.`),
  e(`Although the post was popular, I know it was inaccurate.\n\nDespite being popular, I know the post was inaccurate.`),
  p(`هذه خاطئة، لأن being popular يتحدث عن the post، لكن الفاعل بعد الفاصلة هو I.`),
  m(`السؤال الثاني:`),
  q(`Although she was tired, she kept working. = Despite ______ tired, she kept working.`, [`be`, `being`, `to be`, `been`], 1,
    `الطالب: أختار A، لأن بعد despite يأتي الفعل الأصلي.\n\nماريو: هذا خلط شائع. despite حرف جر، وبعد حرف الجر نستخدم ing. الإجابة الصحيحة هي B، being. والخيار A غير صحيح لأن الفعل الأصلي وحده لا يأتي بعد despite.`)
];

const expressions = [
  h(`Section 6: Useful Concession Expressions`),
  m(`هناك أربعة تعبيرات مفيدة جدا في الكتابة. الأول: while. وهي هنا بمعنى رغم أن أو بينما. ولا تدل على الزمن، بل تبين التباين بين فكرتين.`),
  e(`While social media can be useful for communication, it can also create pressure on young people.`),
  m(`الثاني: While it is true that. وهي بمعنى: رغم أن ... صحيح. ويأتي بعدها جملة. وهي أكثر رسمية وتأثيرا.`),
  e(`While it is true that social media can be useful for communication, it can also create pressure on young people.`),
  m(`الثالث: Admittedly. وهي بمعنى: من المسلم به أن، أو: صحيح أن. نستخدمها للإقرار بأن فكرة ما صحيحة، ثم نضيف فكرة مخالفة. ويأتي بعدها جملة كاملة، ثم نستخدم however أو but للتناقض.`),
  e(`Admittedly, online shopping is convenient. However, buyers should compare prices and delivery costs.`),
  m(`الرابع: It may be argued that. وهي بمعنى: يمكن القول إن. تستخدم في الكتابة الرسمية لعرض رأي أو وجهة نظر، دون التأكيد أنها حقيقة مؤكدة.`),
  e(`It may be argued that social media has changed the way young people learn about historical events.`)
];

const punctuation = [
  h(`Section 7: Punctuation`),
  s(`وماذا عن الفواصل؟`),
  m(`القاعدة الأولى: نضع فاصلة بعد الجملة الافتتاحية، أي عندما يكون الرابط في البداية. ولا نضع فاصلة إذا كان الرابط في الوسط.`),
  e(`Although the post looked convincing, it was fake.\n\nThe post was fake although many people believed it.`),
  m(`القاعدة الثانية: قبل however يمكن أن نضع نقطة أو فاصلة منقوطة، وبعدها فاصلة.`),
  e(`The image became popular. However, historians criticized it.\n\nThe image became popular; however, historians criticized it.`),
  p(`ولا نستخدم فاصلة عادية وحدها قبل however إذا كانت تربط جملتين كاملتين. أما إذا جاءت however في منتصف جملة واحدة، فنضع فاصلة قبلها وبعدها.`),
  e(`Sama liked the idea. Ahmed, however, rejected it.`)
];

const advanced = [
  h(`Section 8: Advanced Notes`),
  s(`سمعت أن هناك ملاحظات متقدمة.`),
  m(`نعم. الأولى: هل بعد الفراغ فاعل أم فعل؟ قد تكون كلمة ing فاعلا أو مفعولا به، وليست فعلا. لذلك ننظر إلى ما بعد الفراغ.`),
  e(`Despite eating a lot of food, Rodayna still feels hungry.`),
  p(`هنا eating a lot of food عبارة اسمية وليست جملة، فنستخدم Despite.`),
  e(`However, eating a lot of food comforts me. It makes me gain weight.`),
  p(`هنا eating a lot of food comforts me جملة كاملة، فاعلها eating a lot of food وفعلها comforts. لذلك نستخدم However.`),
  m(`الثانية: الحذف. يمكن حذف الفاعل والفعل بعد الرابط مباشرة إذا كان المعنى واضحا، وكانت الجملة الثانية تبدأ بنفس الفاعل.`),
  e(`Although this car is very old, it is expensive.\n\nAlthough very old, this car is expensive.\n\nAlthough I was in a hurry, I waited for her.\n\nAlthough in a hurry, I waited for her.`),
  m(`الثالثة: التقديم والتأخير، وهو أسلوب رسمي.`),
  e(`Although he was exhausted, he helped us.\n\nExhausted as he was, he helped us.`),
  p(`أو:`),
  e(`However exhausted he was, he helped us.`),
  p(`التركيب الأول: صفة أو اسم، ثم though أو as، ثم الفاعل وفعل be. والثاني: however ثم صفة أو ظرف، ثم الفاعل والفعل.`),
  m(`الرابعة: the fact that. إذا أردنا استخدام جملة بعد despite أو in spite of أو regardless of، نضع قبلها the fact that.`),
  e(`Despite being busy, she always finds time to help me.\n\nDespite the fact that she is busy, she always finds time to help me.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`______ eating fast food is cheap, it is unhealthy.`, [`Despite`, `Although`, `However`, `But`], 1,
    `الطالب: سأفكر. بعد الفراغ نجد eating fast food is cheap. هذه جملة كاملة: eating fast food هو الفاعل، وis هو الفعل. إذن الرابط يجب أن يأتي بعده جملة. وبعد الفاصلة جملة أخرى. أختار B.\n\nماريو: إجابة صحيحة ومرتبة. والخيار A هو الأكثر إغراء، لأن الجملة تبدأ بـ eating. لكن despite يحتاج إلى عبارة اسمية وليست جملة. وهنا يوجد فعل is بعد eating fast food.`)
];

const conclusion = [
  h(`Section 9: Conclusion`),
  m(`نلخص أهم النقاط. although وأخواتها يأتي بعدها جملة. despite وأخواتها يأتي بعدها اسم أو ing. however و nevertheless تأتي بين جملتين مع الترقيم المناسب. ولا نجمع although أو despite مع but. وننتبه إلى أن الفاعل يجب أن يكون واحدا عند التحويل إلى despite مع ing.`),
  s(`أشعر أن الفكرة أصبحت واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const concessionPart = {
  id: "concession-clauses",
  maxGroups: 32,
  title: "Concession Clauses",
  steps: [intro, idea, linkers, although, despite, rewrite, expressions, punctuation, advanced, conclusion].flat()
};
