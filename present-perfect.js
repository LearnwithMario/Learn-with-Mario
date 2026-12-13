import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Present Perfect Simple`),
  h(`المضارع التام البسيط`),
  p(`في هذا الدرس سنتعلم تكوين المضارع التام البسيط في المبني للمعلوم والمبني للمجهول، ومتى نستخدمه. وسنتعرف على الكلمات المهمة معه مثل just و already و yet و for و since، ثم نفرق بينه وبين الماضي البسيط، وننتهي ببعض الأساليب الإضافية المفيدة في الامتحان.`)
];

const form = [
  h(`Section 1: The Form`),
  m(`أهلا بكم. أنا مَارِيُو. اليوم نتعلم المضارع التام البسيط. نبدأ بتكوينه. مع I و you و we و they نستخدم have ثم التصريف الثالث للفعل. ومع he و she و it نستخدم has ثم التصريف الثالث.`),
  e(`I have watched a film.\n\nOmar has bought some CDs.`),
  s(`وكيف نكونه في المبني للمجهول؟`),
  m(`نضع المفعول به أولا، ثم have أو has، ثم been، ثم التصريف الثالث.`),
  e(`A film has been watched by me.\n\nSome CDs have been bought by Omar.`)
];

const uses = [
  h(`Section 2: Uses`),
  m(`الاستخدام الأول: التعبير عن أحداث أو مواقف بدأت في الماضي ولم تنته حتى الآن.`),
  e(`I have studied English since 2013.\n\nShe has worked in this school for years.`),
  p(`معناها: بدأت الدراسة في 2013، وما زلت أدرس حتى الآن.`),
  m(`الاستخدام الثاني: التعبير عن أحداث وقعت في الماضي دون ذكر وقت حدوثها، ويشمل ثلاثة أمور. الأول: الخبرات والتجارب السابقة.`),
  e(`I have never played squash.`),
  p(`والثاني: ما أنجزه الفاعل حتى الآن.`),
  e(`My daughter has learned to speak English.`),
  p(`معناها: ابنتي تتكلم الإنجليزية الآن.`),
  p(`والثالث: أحداث منتظرة أو متوقعة.`),
  e(`The train has not arrived at the station yet.`),
  m(`الاستخدام الثالث: أحداث في الماضي لها أثر في الحاضر.`),
  e(`I have eaten a lot of food, so I feel very full.`),
  m(`الاستخدام الرابع: أحداث قابلة للتكرار مع زمن لم ينته بعد، مثل this week و this month و this morning و today و tonight و in the last year.`),
  e(`I have drunk two cups of coffee today.`),
  p(`معناها: يمكنني أن أشرب أكثر اليوم.`),
  m(`الاستخدام الخامس: بعد الروابط الزمنية نستطيع استخدام المضارع التام للتعبير عن المستقبل بنفس الغرض.`),
  e(`After my father has left home, I will ask my mother to give me more money.`),
  p(`ويمكن أن نقول أيضا: After my father leaves home.`),
  m(`الاستخدام السادس: الفرق بين been to و gone to. have been to تعني ذهب وعاد. وhave gone to تعني ذهب ولم يعد بعد.`),
  e(`I have been to Paris three times.\n\nAhmed has gone to the club. You can join him there now.`),
  m(`لنجرب السؤال الأول:`),
  q(`She ______ in this school for years.`, [`works`, `has worked`, `worked`, `is working`], 1,
    `الطالب: أختار B، لأن for years تدل على مدة ممتدة إلى الآن.\n\nماريو: إجابة صحيحة. والخيار C مغر، لكنه ماض بسيط يدل على حدث انتهى، وهنا الفترة مستمرة.`)
];

const timeWords = [
  h(`Section 3: Time Words`),
  s(`ما الكلمات التي تظهر مع المضارع التام؟`),
  m(`just بمعنى توا، وalready بمعنى بالفعل، وrecently و lately بمعنى مؤخرا، وyet بمعنى حتى الآن، وتأتي في النفي والاستفهام.`),
  e(`I have done the shopping already.\n\nI have already done the shopping.\n\nThe manager has just left the office.\n\nWe have visited some friends recently.\n\nAhmed has not done his homework yet.`),
  s(`وما الفرق بين for و since؟`),
  m(`for بعدها المدة التي استغرقها الحدث، مثل a moment و three minutes و six months و ten years و a long time و ages و a decade.`),
  e(`I have had this mobile for ten years.\n\nHe has been here for six months.`),
  p(`أما since فبعدها وقت بداية الحدث، مثل Monday و summer و last month و yesterday و 2013 و her birth و his departure و then.`),
  e(`I have lived in this flat since 2015.\n\nRodayna has lived in this town since her birth.`),
  s(`هل أقول I have lived here since five years؟`),
  m(`لا. خمس سنوات مدة، فنقول for five years.`),
  s(`وماذا لو جاءت بعد since جملة؟`),
  m(`نستخدم غالبا الماضي البسيط، وأحيانا المضارع التام.`),
  e(`I have not eaten anything since I left home this morning.`),
  p(`وإذا كان فاعل الجملة بعد since هو نفسه فاعل الجملة الأولى، يمكن استخدام ing.`),
  e(`She has been very busy since she had her second baby.\n\nShe has been very busy since having her second baby.`),
  p(`وأحيانا تأتي since بمعنى because.`),
  e(`He is tired since he has been working all day.`),
  s(`وكيف نسأل؟`),
  m(`للسؤال عن وقت البداية: Since when ثم have أو has.`),
  e(`Since when have you lived in Aswan, Omar?`),
  p(`وللسؤال عن المدة: For how long أو How long.`),
  e(`For how long have you lived in Aswan, Omar?\n\nHow long have you lived in Aswan for, Omar?`),
  p(`وكلها تعني أن عمر ما زال يعيش في أسوان. أما How long ago مع الماضي البسيط فتعني أنه لم يعد يعيش هناك.`),
  e(`How long ago did you live in Aswan, Omar?`),
  m(`السؤال الثاني:`),
  q(`I have not seen him ______ he left for Cairo.`, [`since`, `for`, `when`, `ago`], 0,
    `الطالب: أختار B، لأن الجملة تتحدث عن مدة لم أره فيها.\n\nماريو: هذا خلط شائع. بعد الفراغ جاءت جملة he left for Cairo، وهي تدل على نقطة بداية. لذلك نستخدم since. الإجابة الصحيحة هي A. أما for فتأتي مع مدة مثل two weeks.`)
];

const versusPast = [
  h(`Section 4: Present Perfect and Past Simple`),
  s(`ومتى أستخدم الماضي البسيط بدلا من المضارع التام؟`),
  m(`نقارن بين ست حالات.`),
  p(`الأولى: المضارع التام يهتم بنتيجة الحدث. والماضي البسيط يهتم بالحدث نفسه.`),
  e(`They have lost their money.`),
  p(`معناها: هم مفلسون الآن.`),
  e(`They lost their money.`),
  p(`الثانية: المضارع التام لحدث قريب جدا. والماضي لحدث في وقت محدد.`),
  e(`He has just arrived.\n\nHe arrived two hours ago.`),
  p(`الثالثة: المضارع التام لحدث قد يتغير. والماضي لحدث يستحيل تغييره.`),
  e(`I have not met Mohammed Salah.`),
  p(`معناها: ما زال حيا، وقد نتقابل.`),
  e(`I did not meet Naguib Mahfouz.`),
  p(`معناها: لأنه توفي.`),
  p(`الرابعة: المضارع التام لفترة لم تنته. والماضي لفترة انتهت.`),
  e(`It has not rained this morning.`),
  p(`معناها: الصباح لم ينته بعد.`),
  e(`It did not rain this morning.`),
  p(`معناها: انتهى الصباح.`),
  p(`الخامسة: المضارع التام لحدث أو عادة مستمرة. والماضي لحدث انتهى.`),
  e(`He has always been fit.`),
  p(`معناها: ما زال بحالته.`),
  e(`He was always fit.`),
  p(`معناها: كان كذلك، ولكن لم يعد.`),
  p(`السادسة: المضارع التام لحدث في وقت غير محدد. والماضي لحدث في وقت محدد.`),
  e(`He has travelled to America.\n\nHe travelled to America yesterday.`)
];

const extra = [
  h(`Section 5: Extra Notes`),
  m(`نتعلم أساليب إضافية. الأول: أول تجربة.`),
  e(`Ahmed has never visited Paris before.\n\nThis is the first time Ahmed has visited Paris.\n\nThis is the first time for Ahmed to visit Paris.`),
  m(`الثاني: تجربة مميزة. نستخدم صيغة التفضيل ثم ever.`),
  e(`This is the cleverest student I have ever seen.\n\nThat is the most delicious food we have ever eaten.`),
  p(`أو نستخدم never مع such أو like أو as ... as أو صيغة المقارنة مع than.`),
  e(`I have never seen such a clever student.\n\nI have never seen a clever student like this one.\n\nI have never seen a student as clever as this one.\n\nI have never seen a student cleverer than this one.`),
  m(`الثالث: آخر تجربة. هناك أكثر من أسلوب لقول المعنى نفسه.`),
  e(`Zamzam has not gone shopping since Monday.\n\nZamzam last went shopping on Monday.\n\nThe last time Zamzam went shopping was on Monday.\n\nAhmed has not met his grandmother since he was in Assiut.\n\nAhmed last met his grandmother when he was in Assiut.`),
  m(`الرابع: بداية الحدث والمدة.`),
  e(`Mohammed has lived in Aswan for 21 years.\n\nMohammed has lived in Aswan since 1999.\n\nMohammed started to live in Aswan 21 years ago.\n\nIt is 21 years since Mohammed started to live in Aswan.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`Ahmed last met his grandmother when he was in Assiut. = Ahmed ______ his grandmother since he was in Assiut.`, [`does not meet`, `has not met`, `did not meet`, `had not met`], 1,
    `الطالب: سأفكر. التركيب: last مع الماضي البسيط يساوي has not أو have not مع التصريف الثالث، ثم since. إذن الإجابة B.\n\nماريو: إجابة صحيحة ومرتبة. والخيار C مغر لأنه نفي بالماضي، لكن since يحتاج إلى المضارع التام قبله.`)
];

const conclusion = [
  h(`Section 6: Conclusion`),
  m(`نلخص. have أو has مع التصريف الثالث. نستخدمه للأحداث المستمرة، والخبرات، والنتائج الحالية. وfor مع المدة، وsince مع وقت البداية. ونستخدم الماضي البسيط مع الوقت المحدد المنتهي. ولا تنسوا been to و gone to.`),
  s(`أشعر أن الفكرة أصبحت واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const presentPerfectPart = {
  id: "present-perfect",
  maxGroups: 32,
  title: "Present Perfect Simple",
  steps: [intro, form, uses, timeWords, versusPast, extra, conclusion].flat()
};
