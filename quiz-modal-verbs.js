const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const modalVerbsQuiz = {
  title: "Modal Verbs",
  questions: [
    question(`You ______ eat so much sugar. It is bad for your teeth.`, [`should`, `shouldn't`, `should have`, `ought`], 1, [
      `should تعطي نصيحة معاكسة للمعنى.`,
      `الجملة تقول إن السكر ضار، فنحتاج نصيحة منفية: You shouldn't eat.`,
      `should have يأتي بعده التصريف الثالث، وهو للماضي.`,
      `ought يحتاج to بعده، ولا يصلح وحده مع الفعل الأصلي.`]),
    question(`Ahmed can ______ English very well.`, [`speaks`, `to speak`, `speaking`, `speak`], 3, [
      `الفعل الناقص لا يتغير، فلا نضيف s.`,
      `to لا تأتي بعد can.`,
      `ing لا تأتي بعد can.`,
      `بعد can نضع الفعل الأصلي مباشرة.`]),
    question(`She ______ pay the bills on time.`, [`have to`, `must to`, `has to`, `having to`], 2, [
      `have to تأتي مع I و you و we و they.`,
      `to لا تأتي بعد must.`,
      `الفاعل she، ونستخدم has to مع he و she و it.`,
      `having to لا تكوّن جملة كاملة هنا.`]),
    question(`I ______ saved my money. Now I have nothing.`, [`should have`, `should`, `ought`, `must`], 0, [
      `الجملة تعبر عن الندم على شيء لم يحدث، فنستخدم should have مع التصريف الثالث.`,
      `should وحدها تحتاج فعلا أصليا بعدها، وليست للندم على الماضي.`,
      `ought يحتاج to have مع التصريف الثالث.`,
      `must لا تأتي مع التصريف الثالث بهذا الشكل.`]),
    question(`Mr Hossam ______ travelled by train, but he preferred to take the bus.`, [`can have`, `must have`, `could have`, `may have`], 2, [
      `can لا تأتي مع have والتصريف الثالث بهذا المعنى.`,
      `must have تدل على استنتاج قوي بأنه سافر بالقطار، وهذا يناقض الجملة.`,
      `could have مع التصريف الثالث تعبر عن أن الفاعل كان يستطيع فعل شيء لكنه لم يفعله.`,
      `may have تدل على احتمال حدوث السفر، والجملة تقول إنه ركب الحافلة.`]),
    question(`I ______ buy a present for my mother yesterday.`, [`had to`, `must`, `have to`, `has to`], 0, [
      `الجملة فيها yesterday، ولا يوجد ماض لـ must، فنستخدم had to.`,
      `must ليس لها ماض.`,
      `have to للحاضر.`,
      `has to للحاضر.`]),
    question(`Nada ______ do the shopping. Her mother will do it.`, [`mustn't`, `shouldn't have`, `can't`, `needn't`], 3, [
      `mustn't تعني: ممنوع.`,
      `shouldn't have يأتي بعده التصريف الثالث، وهو للماضي.`,
      `can't تعني: لا تستطيع، وهذا لا يناسب المعنى.`,
      `needn't بمعنى: ليس من الضروري، وبعدها الفعل الأصلي، والمعنى يناسب أن أمها ستقوم بالمهمة.`]),
    question(`You ______ leave now. You can stay if you want.`, [`mustn't`, `haven't got to`, `don't have got to`, `hadn't got to`], 1, [
      `mustn't تعني: ممنوع، وهذا يناقض: يمكنك البقاء.`,
      `النفي في تركيب have got to يكون haven't got to.`,
      `don't have got to تركيب خاطئ.`,
      `have got to ليس لها صيغة ماض.`]),
    question(`I ______ bought a newspaper. My grandfather had already bought it.`, [`needn't have`, `mustn't have`, `needn't`, `don't need to`], 0, [
      `needn't have مع التصريف الثالث تدل على أن الفاعل فعل شيئا في الماضي لم يكن ضروريا.`,
      `mustn't have لا تعبر عن فعل غير ضروري.`,
      `needn't وحدها تعبر عن الحاضر أو المستقبل، وليس عن فعل حدث في الماضي.`,
      `don't need to للحاضر.`]),
    question(`It is unlikely that I will go shopping. = I ______ go shopping.`, [`may`, `must`, `might`, `can`], 2, [
      `may تدل على احتمال أكبر.`,
      `must تعبر عن الضرورة.`,
      `might تدل على احتمال ضعيف، فمعناها: من غير المحتمل.`,
      `can تعبر عن القدرة.`])
  ]
};
