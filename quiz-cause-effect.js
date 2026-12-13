const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const causeEffectQuiz = {
  title: "Cause and Effect Structures",
  questions: [
    question(`______ the heat, crops failed.`, [`Due to`, `Because`, `So`, `Therefore`], 0, [
      `بعد الفراغ اسم هو the heat، وdue to يأتي بعده اسم.`,
      `because يأتي بعده جملة كاملة.`,
      `so يأتي بعد فاصلة ليربط جملتين، ولا يبدأ بها هذا التركيب.`,
      `therefore تبدأ جملة جديدة ويأتي بعدها فاصلة.`]),
    question(`We stayed at home ______ it was raining.`, [`because of`, `due to`, `thanks to`, `because`], 3, [
      `because of يأتي بعده اسم.`,
      `due to يأتي بعده اسم.`,
      `thanks to يأتي بعده اسم، ومعناها: بفضل، فهي للسياق الإيجابي.`,
      `بعد الفراغ جملة كاملة هي it was raining، وbecause يأتي بعده فاعل وفعل.`]),
    question(`Ice is melting fast, ______ sea levels are rising.`, [`because`, `so`, `due to`, `owing to`], 1, [
      `because تعبر عن السبب، فيعكس المعنى.`,
      `جملة الفراغ تعبر عن النتيجة، وso تأتي بعد فاصلة لتعبر عن النتيجة.`,
      `due to يأتي بعده اسم.`,
      `owing to يأتي بعده اسم.`]),
    question(`Temperatures are rising. ______ action is urgent.`, [`Therefore,`, `Because,`, `Therefore`, `Due to,`], 0, [
      `therefore تبدأ جملة جديدة، ونضع بعدها فاصلة.`,
      `because لا تبدأ بها جملة النتيجة بهذا الشكل.`,
      `therefore هنا بدون فاصلة بعدها، وهذا خطأ شائع.`,
      `due to يأتي بعده اسم، وليس جملة.`]),
    question(`Crops failed ______ extreme heat.`, [`as a result`, `therefore`, `as a result of`, `so`], 2, [
      `as a result وحدها تبدأ جملة جديدة وبعدها فاصلة.`,
      `therefore تبدأ جملة جديدة.`,
      `بعد الفراغ اسم هو extreme heat، وas a result of يأتي بعده اسم.`,
      `so يربط جملتين كاملتين.`]),
    question(`Poor sleep ______ tiredness.`, [`because`, `leads to`, `so`, `since`], 1, [
      `because يحتاج إلى جملة كاملة بعده.`,
      `leads to فعل رئيسي، وبعده اسم هو tiredness.`,
      `so يربط جملتين كاملتين.`,
      `since يأتي بعدها جملة كاملة.`]),
    question(`Which sentence uses thanks to correctly?`, [`Thanks to the storm, the village was destroyed.`, `Thanks to the water was hot, I enjoyed the bath.`, `Thanks to I was tired, I slept early.`, `Thanks to your help, I passed the exam.`], 3, [
      `تدمير القرية نتيجة سيئة، وthanks to تعني: بفضل.`,
      `بعد thanks to جاءت جملة كاملة.`,
      `بعد thanks to جاءت جملة كاملة أيضا.`,
      `thanks to تعبر عن سبب إيجابي، ويأتي بعدها اسم، وهو your help.`]),
    question(`______ temperatures rise, storms become stronger.`, [`Because of`, `Due to`, `As`, `Owing to`], 2, [
      `because of يأتي بعده اسم.`,
      `due to يأتي بعده اسم.`,
      `بعد الفراغ جملة كاملة هي temperatures rise، وas يأتي بعدها فاعل وفعل.`,
      `owing to يأتي بعده اسم.`]),
    question(`Which sentence is correct?`, [`Ice is melting. As a result, sea levels are rising.`, `Ice is melting. As a result sea levels are rising.`, `Ice is melting, as a result sea levels are rising.`, `Ice is melting. As a result of sea levels are rising.`], 0, [
      `as a result تبدأ جملة جديدة، ونضع بعدها فاصلة.`,
      `بدون فاصلة بعد as a result.`,
      `as a result بدأت جملة جديدة، لكن الجملة السابقة لم تنته بنقطة.`,
      `as a result of يحتاج اسما بعده، وليس جملة.`]),
    question(`We must act now ______ future generations can inherit a safe planet.`, [`so as`, `therefore`, `so that`, `because of`], 2, [
      `so as يأتي بعدها to والفعل الأصلي، وليس جملة.`,
      `therefore للنتيجة وتبدأ جملة جديدة.`,
      `الجملة تعبر عن الغرض، أي نتحرك الآن من أجل أن ترث الأجيال القادمة كوكبا آمنا. وso that للغرض.`,
      `because of يأتي بعده اسم، ويعبر عن السبب.`])
  ]
};
