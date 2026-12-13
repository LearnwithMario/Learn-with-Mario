const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const participialQuiz = {
  title: "Participial Phrases",
  questions: [
    question(`______ in the garden, the children found a small cat.`, [`Play`, `Played`, `To play`, `Playing`], 3, [
      `Play هو الفعل في صورته الأولى، ولا تبدأ به العبارة.`,
      `Played تعطي معنى المبني للمجهول، والأطفال هنا يلعبون بأنفسهم.`,
      `To play صيغة المصدر، ولا تستخدم لاختصار جملة تبدأ بـ while.`,
      `الجملة الأصلية هي While the children were playing in the garden. الأطفال هم من يلعبون، والجملة مبنية للمعلوم، فنستخدم ing.`]),
    question(`Choose the correct short form of: Because he was tired, he went to bed early.`, [`Been tired, he went to bed early.`, `Be tired, he went to bed early.`, `Being tired, he went to bed early.`, `Was tired, he went to bed early.`], 2, [
      `Been هي الصيغة الثالثة للفعل، ولا تبدأ بها العبارة وحدها هنا.`,
      `Be هو الفعل في صورته الأولى، ولا يصلح لبداية العبارة.`,
      `الفعل was من to be، وصيغة ing منه هي being. فتصبح الجملة Being tired, he went to bed early.`,
      `Was فعل ماضٍ مصرّف، أما العبارة فتحتاج إلى صيغة participle.`]),
    question(`______ by a famous artist, the painting was sold for a high price.`, [`Painted`, `Paint`, `Painting`, `Having painted`], 0, [
      `اللوحة وقع عليها الفعل، وكلمة by a famous artist دليل على المبني للمجهول، فنستخدم الصيغة الثالثة.`,
      `Paint فعل في صورته الأولى ولا يبدأ به الاختصار.`,
      `Painting تعني أن اللوحة هي التي ترسم، وهذا غير منطقي.`,
      `Having painted صيغة مبنية للمعلوم، واللوحة لم ترسم نفسها.`]),
    question(`The woman ______ a heavy bag is my aunt.`, [`carries`, `carried`, `carrying`, `to carry`], 2, [
      `Carries يجعل في الجملة فعلين رئيسيين دون رابط.`,
      `Carried هنا ماضٍ مصرّف، ويعطي معنى مختلفًا لا تحتمله الجملة.`,
      `الجملة الأصلية هي The woman who is carrying a heavy bag is my aunt. نحذف who is ونترك الفعل بصيغة ing بعد الاسم مباشرة.`,
      `To carry صيغة المصدر، ولا تستخدم لاختصار جملة الوصل هنا.`]),
    question(`______ the answer, Omar asked his teacher for help.`, [`Not knowing`, `Not known`, `Knowing not`, `Doesn't knowing`], 0, [
      `الجملة الأصلية هي Because he didn't know the answer. عمر هو من لا يعرف، والجملة مبنية للمعلوم، فنضع not قبل ing.`,
      `Not known معناها أن الإجابة غير معروفة للناس، وهذا يغير المعنى.`,
      `ترتيب الكلمات خاطئ، لأن not تأتي قبل الفعل.`,
      `Doesn't فعل مصرّف، ولا يجتمع مع ing بهذا الشكل.`]),
    question(`Choose the correct short form of: By using public transport, we can reduce pollution.`, [`Used public transport, we can reduce pollution.`, `Having used public transport, we can reduce pollution.`, `Use public transport, we can reduce pollution.`, `Using public transport, we can reduce pollution.`], 3, [
      `Used صيغة مبنية للمجهول، ونحن هنا الفاعل.`,
      `Having used تدل على فعل انتهى قبل فعل آخر، بينما by using تعني الوسيلة.`,
      `Use فعل في صورته الأولى، ولا يبدأ به الاختصار.`,
      `عند اختصار جملة تبدأ بـ by وفعل ing، نحذف by فقط، فتبقى Using.`]),
    question(`After she had finished her project, Mona submitted it. Choose the correct short form.`, [`Finish her project, Mona submitted it.`, `Having finished her project, Mona submitted it.`, `Finished her project, Mona submitted it.`, `Having been finished her project, Mona submitted it.`], 1, [
      `Finish فعل في صورته الأولى ولا يصلح للاختصار.`,
      `الجملة الأصلية بعد after وفي الماضي التام ومبنية للمعلوم، فنستخدم Having ثم الصيغة الثالثة.`,
      `Finished تعطي معنى المبني للمجهول، وهنا منى هي من أنهت المشروع، ويوجد مفعول به.`,
      `Having been finished صيغة المبني للمجهول، ولا تناسب جملة فيها فاعل يقوم بالفعل.`]),
    question(`Which sentence is correct?`, [`Opening the box, we noticed a strange smell.`, `Opening the box, a strange smell came out.`, `Opened the box, we noticed a strange smell.`, `Having opening the box, we noticed a strange smell.`], 0, [
      `نحن من فتح الصندوق، ونحن من لاحظ الرائحة، فالفاعل واحد، ونستخدم ing.`,
      `الرائحة هي الفاعل بعد الفاصلة، لكنها لا تفتح الصندوق، فالفاعل غير متطابق.`,
      `Opened تعطي معنى المبني للمجهول، ونحن من فتح الصندوق.`,
      `Having opening تركيب غير صحيح، لأن Having يتبعها الصيغة الثالثة وليس ing.`]),
    question(`After the passengers had been checked by the officer, they were allowed to board the plane. Choose the correct short form.`, [`Having checked by the officer, the passengers were allowed to board the plane.`, `Having checking by the officer, the passengers were allowed to board the plane.`, `Having been checked by the officer, the passengers were allowed to board the plane.`, `Been checked by the officer, the passengers were allowed to board the plane.`], 2, [
      `Having checked صيغة مبنية للمعلوم، والركاب لم يفحصوا أحدًا.`,
      `Having checking تركيب غير صحيح، لأن Having لا تأتي مع ing.`,
      `الجملة الأصلية مبنية للمجهول وفي الماضي التام، فنستخدم Having been ثم الصيغة الثالثة.`,
      `Been checked ينقصها Having في البداية.`]),
    question(`Because the workers were not paid on time, they went on strike. Choose the correct short form.`, [`Not paying on time, the workers went on strike.`, `Not paid on time, the workers went on strike.`, `Not having paid on time, the workers went on strike.`, `Paid not on time, the workers went on strike.`], 1, [
      `Not paying تعني أن العمال هم من لم يدفعوا، وهذا عكس المعنى.`,
      `العمال وقع عليهم الفعل، فهم لم يُدفع لهم، أي أن الجملة مبنية للمجهول. فنضع not قبل الصيغة الثالثة.`,
      `Not having paid مبنية للمعلوم أيضًا، فتعني أن العمال لم يدفعوا.`,
      `ترتيب الكلمات خاطئ، لأن not تأتي قبل الصيغة الثالثة.`])
  ]
};
