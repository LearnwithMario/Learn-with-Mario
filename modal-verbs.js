import { m, s, p, h, e, q } from "./builders.js";

const intro = [
  h(`Modal Verbs`),
  h(`الأفعال الناقصة`),
  p(`في هذا الدرس سنتعلم الأفعال الناقصة: should, may, might, can, could, must, have to, need. سنعرف كيف نعبر بها عن النصيحة، والاحتمال، والقدرة، والإذن، والضرورة، ونتعرف على الفروق المهمة بينها في الامتحان.`)
];

const welcome = [
  h(`Section 1: Welcome`),
  m(`أهلا بكم. أنا مَارِيُو. الأفعال الناقصة تضيف إلى الجملة معنى مثل النصيحة، أو الاحتمال، أو القدرة، أو الإذن، أو الضرورة. ويأتي بعد معظمها الفعل الأصلي مباشرة.`),
  s(`وهل نضيف s مع he و she؟`),
  m(`لا. الفعل الناقص لا يتغير مع الفاعل. لنبدأ بـ should.`)
];

const should = [
  h(`Section 2: Should`),
  m(`نستخدم should لإعطاء النصيحة.`),
  e(`You should take a break between work hours.`),
  p(`وهذه الجملة تعني نفس المعنى:`),
  e(`I advise you to take a break between work hours.\n\nIt is advisable that you take a break between work hours.`),
  p(`وللنفي نضع not:`),
  e(`You should not eat much rice.\n\nI advise you not to eat much rice.\n\nIt is inadvisable that you eat much rice.`),
  s(`هل توجد تراكيب أخرى للنصيحة؟`),
  m(`نعم. هذه الثلاثة تؤدي المعنى نفسه:`),
  e(`should, ought to, had better`),
  e(`You should do a sport to keep fit.\n\nYou ought to do a sport to keep fit.\n\nYou had better do a sport to keep fit.`),
  p(`وفي النفي:`),
  e(`shouldn't, ought not to, had better not`),
  e(`You shouldn't eat junk food.\n\nYou ought not to eat junk food.\n\nYou had better not eat junk food.`),
  s(`وماذا عن 'd better؟ هل تختصر would better؟`),
  m(`لا. الاختصار هنا يعود إلى had، وليس would.`),
  e(`You'd better take a rest.`),
  p(`وهي تساوي: You had better take a rest. والنفي هو had better not، وليس hadn't better.`),
  e(`You'd better not waste your time.`),
  m(`السؤال الأول:`),
  q(`You ______ junk food. It is bad for your health.`, [`should eat`, `shouldn't eat`, `should to eat`, `shouldn't to eat`], 1,
    `الطالب: أختار B. لأن الجملة تقول إن الأكل ضار، فنحتاج نصيحة منفية، ولا نضع to بعد should.\n\nماريو: إجابة صحيحة. والخيار A نصيحة معاكسة للمعنى، والخياران C وD فيهما to، وهي لا تأتي بعد should.`)
];

const shouldHave = [
  h(`Section 3: Should Have`),
  s(`وماذا لو أردت أن أندم على شيء حدث في الماضي؟`),
  m(`نستخدم should have مع التصريف الثالث. للتعبير عن اللوم أو الندم على شيء لم يحدث وكان ينبغي أن يحدث.`),
  e(`I should have saved my money.\n\nI ought to have saved my money.\n\nI could have saved my money.`),
  p(`المعنى: لم أدخر مالي، وأنا نادم الآن.`),
  s(`والنفي؟`),
  m(`shouldn't have مع التصريف الثالث. للتعبير عن شيء حدث وكان ينبغي ألا يحدث.`),
  e(`I shouldn't have wasted my money.\n\nI oughtn't to have wasted my money.`),
  p(`المعنى: أضعت مالي، وأنا نادم الآن.`)
];

const mayMight = [
  h(`Section 4: May and Might`),
  m(`نستخدم may و might للتعبير عن احتمال حدوث شيء في الحاضر أو المستقبل.`),
  e(`We might meet at Omar's wedding party.\n\nWe will possibly meet at Omar's wedding party.\n\nIt is possible that we will meet at Omar's wedding party.\n\nSama may help her mother with the housework.\n\nSama will probably help her mother with the housework.\n\nIt is probable that Sama will help her mother with the housework.`),
  s(`ما الفرق بين may و might؟`),
  m(`متقاربان جدا. may للحدث الأكثر احتمالا، وmight للحدث الأضعف احتمالا.`),
  e(`I may go shopping.\n\nIt is more likely that I will go shopping.\n\nI might go shopping.\n\nIt is unlikely that I will go shopping.`),
  s(`وللماضي؟`),
  m(`نستخدم هذه الثلاثة مع have والتصريف الثالث للتعبير عن احتمال ضعيف لشيء حدث في الماضي:`),
  e(`may have, might have, could have`),
  e(`I do not know where Leen was. She may have gone shopping.`),
  p(`وفي المثبت فقط تأتي could have بهذا المعنى. وفي النفي نفرق بين التعبيرين:`),
  e(`Hesham mightn't have remembered the time of the meeting.`),
  p(`المعنى: من الممكن أنه لم يتذكر.`),
  e(`Hesham couldn't have remembered the time of the meeting.`),
  p(`المعنى: من المستحيل أنه تذكر.`),
  s(`هل لـ could have معان أخرى؟`),
  m(`نعم. الأول: استنتاج ضعيف عن الماضي، مثل:`),
  e(`Nada could have gone to bed. I am not sure.`),
  p(`وهي تساوي: Nada may have gone to bed. والثاني: أن الفاعل كان يستطيع فعل شيء لكنه لم يفعله.`),
  e(`Mr Hossam could have travelled by train, but he preferred to take the bus.`),
  m(`ولهذين الفعلين استخدامات أخرى. للطلب:`),
  e(`May I make a comment, Sir?\n\nMight I go out for a minute, please?`),
  p(`وللإذن:`),
  e(`You may leave early, Fady.\n\nSara may have a half-hour break.`),
  p(`وللاقتراح، وفي هذه الحالة might فقط:`),
  e(`You might prefer to have a look at our menu.`),
  p(`وللنفي نستخدم may not أو might not:`),
  e(`Headache may not be the reason why he did not go out with his friends.\n\nHeadache might not be the reason why he did not go out with his friends.`)
];

const can = [
  h(`Section 5: Can, Could, Be Able To`),
  m(`للتعبير عن القدرة في الحاضر نستخدم can، أو am, is, are able to.`),
  e(`Ahmed can speak English.\n\nSalah is able to make a difference in tomorrow's match.`),
  p(`وفي النفي: can't, cannot، أو am not, isn't, aren't able to، أو am, is, are unable to.`),
  e(`Ahmed can't speak French.\n\nSalah isn't able to play tomorrow's match.\n\nSalah is unable to play tomorrow's match.`),
  m(`وللماضي نستخدم could، أو was, were able to.`),
  e(`Amir could fix his bike.\n\nAmir was able to fix his bike.`),
  p(`وفي النفي: couldn't، أو wasn't, weren't able to، أو was, were unable to.`),
  e(`Amir couldn't fix his bike.\n\nAmir wasn't able to fix his bike.\n\nAmir was unable to fix his bike.`),
  s(`وللمستقبل؟`),
  m(`لا نستخدم can وحدها للمستقبل. نستخدم will be able to، وفي النفي won't be able to.`),
  e(`Yara will be able to pass the exam.\n\nYara won't be able to pass the exam.`),
  m(`ونستخدم can للإذن، وللنفي can't.`),
  e(`You can leave early, Fady.\n\nYou can't leave early, Fady.`),
  p(`المعنى: لا يسمح لك بالانصراف مبكرا. وللطلب:`),
  e(`Can you help me understand this lesson, mum?\n\nCould you help me understand this lesson, mum?`),
  p(`وللاقتراح:`),
  e(`You can ask your teacher for help.\n\nYou could ask your teacher for help.`),
  m(`السؤال الثاني:`),
  q(`Amir ______ fix his bike yesterday, so he walked to school.`, [`can't`, `couldn't`, `won't be able to`, `isn't able to`], 1,
    `الطالب: أختار A، لأن الجملة فيها نفي للقدرة.\n\nماريو: النفي صحيح، لكن الزمن ماض لأن الجملة فيها yesterday. can't للحاضر. الإجابة الصحيحة هي B. والخياران C وD لا يناسبان الماضي.`)
];

const must = [
  h(`Section 6: Must and Mustn't`),
  m(`must للضرورة. وهذه صيغها:`),
  e(`We must help our parents.\n\nYou mustn't be late for work.\n\nMust you wear this red shirt?\n\nWhen must I hand in the report?`),
  p(`نستخدمها للالتزام الشخصي مع I و we:`),
  e(`We must buy a present for Ali's birthday.\n\nI must call my parents to say that I am going to be late.`),
  p(`وللدعوة القوية لشخص مقرب:`),
  e(`You must visit me at the weekend!\n\nYou all must come and have lunch with us.`),
  p(`وللنصيحة القوية لشخص مقرب:`),
  e(`You must stop smoking!\n\nYou must brush your teeth before you go to bed.`),
  p(`وللتعبير عن أن من المهم فعل شيء:`),
  e(`I must study hard before my exam.\n\nTarek must be quick or he will be late.`),
  p(`وهي تعبر عن الحاضر والمستقبل:`),
  e(`I must buy a present for my mother today.\n\nI must buy a present for my mother tomorrow.`),
  s(`وللماضي؟`),
  m(`لا يوجد ماض لـ must، فنستخدم had to.`),
  e(`I had to buy a present for my mother yesterday.`),
  m(`أما mustn't فتعني: يجب ألا، أو ممنوع. نستخدمها للالتزام الشخصي بعدم فعل شيء:`),
  e(`I mustn't forget to post that letter.`),
  p(`وللمنع أو التحريم أو عدم السماح:`),
  e(`You mustn't park here. It is not allowed.\n\nYou mustn't touch the objects in the museum.`),
  p(`وللنصيحة القوية:`),
  e(`You mustn't smoke!`),
  p(`وللتعبير عن أنه من المهم عدم فعل شيء:`),
  e(`I mustn't leave my keys inside the office again.`)
];

const haveTo = [
  h(`Section 7: Have To, Has To, Have Got To`),
  m(`have to و has to تعبران أيضا عن الضرورة. مع he و she و it نستخدم has to.`),
  e(`Sama has to pay the bills on time.`),
  p(`وفي النفي والسؤال نستخدم does:`),
  e(`Ahmed doesn't have to get up early at weekends.\n\nDoes Rodayna have to study history at school?\n\nWhen does Leen have to finish the report?`),
  p(`ولا نقول: hasn't to، ولا: Has Rodayna.`),
  s(`ومع I و we و you و they؟`),
  m(`نستخدم have to، وفي النفي والسؤال نستخدم do.`),
  e(`I have to pass the driving test to get a licence.\n\nThey don't have to leave now.\n\nDo we have to arrive at school before seven?\n\nWhy do you have to work late every day?`),
  s(`ما الفرق بين have to و must؟`),
  m(`have to للالتزام الخارجي، أي أن الفاعل ليس له اختيار آخر، ويشمل اللوائح والقوانين.`),
  e(`I have to wear the school uniform.\n\nI have no choice.\n\nAs employees, we have to be at our desks before nine.`),
  p(`وهي تعبر عن الحاضر والمستقبل:`),
  e(`I have to take my driving test today.\n\nI have to take my driving test tomorrow.`),
  s(`وللماضي؟`),
  m(`الماضي هو had to.`),
  e(`Rokaya had to return home early.\n\nAshraf didn't have to attend yesterday's meeting.\n\nDid Reem have to do any more exercises?\n\nWhere did Ayman have to park his car?`),
  p(`ولا نقول: hadn't to، ولا: Had Reem.`),
  m(`وفي الإنجليزية البريطانية نستخدم have got to، أو has got to، بدلا من have to، أو has to.`),
  e(`He has got to attend today's lecture.\n\nShe hasn't got to take any medicines.\n\nHas he got to take extra courses?\n\nWe have got to water the trees soon.\n\nThey haven't got to work at weekends.\n\nHave we got to finish the project today?`),
  p(`وللنفي نقول: haven't got to، وليس don't have got to.`),
  e(`You haven't got to leave now.`),
  p(`ولا يوجد ماض لها، فنستخدم had to.`),
  e(`Esraa had to do the shopping.`)
];

const need = [
  h(`Section 8: Need and Needn't`),
  m(`need to للتعبير عن الضرورة في الحاضر والمستقبل. مع he و she و it نستخدم needs to.`),
  e(`Amr needs to work hard at school to pass the exams.\n\nNada doesn't need to do the shopping.\n\nDoes Omar need to carry all these books to school?\n\nWhy do you need to buy all these groceries?`),
  p(`ومع I و we و you و they نستخدم need to.`),
  e(`We need to prepare a big lunch for our guests.\n\nThey don't need to pay any more money.\n\nDo I need to go to the office every day?\n\nWhen do you need to travel to Aswan?`),
  s(`وما معنى needn't؟`),
  m(`needn't بمعنى: ليس من الضروري. يأتي بعدها الفعل الأصلي، دون to.`),
  e(`Nada needn't do the shopping. Her mother will do it.`),
  p(`وهي تساوي:`),
  e(`Nada doesn't need to do the shopping.\n\nNada doesn't have to do the shopping.`),
  s(`وماذا عن needn't have؟`),
  m(`needn't have مع التصريف الثالث. تعبر عن أن الفاعل فعل شيئا في الماضي، رغم أنه لم يكن ضروريا، ولم يكن يعلم ذلك.`),
  e(`I needn't have bought a newspaper. My grandfather had already bought it.\n\nMy uncle needn't have bought me chocolate. I have a box in the fridge.`),
  p(`أما إذا لم يفعل الفاعل الشيء لأنه غير ضروري، فنستخدم:`),
  e(`didn't need to, didn't have to`),
  e(`It was sunny and warm, so I didn't need to wear my jacket.`)
];

const notes = [
  h(`Section 9: Important Notes`),
  m(`عدة ملاحظات مهمة. أولا: للتعبير عن الضرورة في المستقبل نستخدم هذه الأفعال:`),
  e(`must, have to, has to, need to`),
  p(`أو نستخدم will have to، وwill need to.`),
  e(`I must look after my baby sister tomorrow.\n\nAya has to do her best at tomorrow's interview to get the job.\n\nAya will have to do her best at tomorrow's interview to get the job.`),
  m(`ثانيا: must و have to تعبران عن الضرورة، ويمكن استخدام أحدهما مكان الآخر، لكن المعنى يختلف.`),
  e(`You must arrive at work on time.`),
  p(`هنا المتحدث لديه سلطة الإلزام، وقد يكون المدير.`),
  e(`You have to arrive at work on time.`),
  p(`هنا المتحدث يتكلم عن قانون العمل، وليس عن سلطته.`),
  m(`ثالثا: نستخدم have to للالتزام بالقانون في موقف محدد.`),
  e(`You have to wear a helmet if you are going to ride your motorbike.`),
  p(`ونستخدم must في القوانين والتعليمات المكتوبة.`),
  e(`Everyone must turn off mobile phones during duty hours.`),
  m(`رابعا: الفرق بين mustn't و don't have to.`),
  e(`You mustn't park here.`),
  p(`وهي تعني: You aren't allowed to park here.`),
  e(`You don't have to park here.`),
  p(`وهي تعني: لك الاختيار، يمكنك أن تركن هنا أو لا.`),
  m(`السؤال الثالث. فكروا جيدا:`),
  q(`You ______ park here. There is a car park behind the building, but you can leave your car here if you like.`, [`mustn't`, `don't have to`, `can't`, `shouldn't`], 1,
    `الطالب: سأفكر. الجملة تقول إن الركن هنا مسموح إذا أردنا. إذن لا يوجد منع. mustn't وcan't تدلان على المنع، فلا تناسبان. اخترت B، لأن معناها: لست مضطرا، وهذا يناسب وجود خيار آخر.\n\nماريو: إجابة صحيحة ومرتبة. والخيار A هو الأكثر إغراء، لكنه يعني: ممنوع. أما الخيار D فهو نصيحة بعدم الركن، ولا يعبر عن عدم الضرورة.`)
];

const conclusion = [
  h(`Section 10: Conclusion`),
  m(`نلخص أهم النقاط. should للنصيحة، وshould have للندم على الماضي. may أقوى احتمالا من might. can للقدرة في الحاضر، وcould للماضي، وwill be able to للمستقبل. must للضرورة الشخصية، وmustn't للمنع. have to للضرورة الخارجية، وماضيها had to. وneedn't بمعنى: ليس من الضروري. ولا تنسوا الفرق بين mustn't و don't have to.`),
  s(`أصبحت الفكرة واضحة.`),
  m(`رائع. لنجرب الاختبار النهائي.`)
];

export const modalVerbsPart = {
  id: "modal-verbs",
  maxGroups: 32,
  title: "Modal Verbs",
  steps: [intro, welcome, should, shouldHave, mayMight, can, must, haveTo, need, notes, conclusion].flat()
};
