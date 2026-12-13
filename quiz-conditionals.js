const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const conditionalsQuiz = {
  title: "Conditional Structures",
  questions: [
    question(`If it ______ tomorrow, we will cancel the picnic.`, [`rained`, `rains`, `will rain`, `had rained`], 1, [
      `الماضي البسيط يناسب جملة النتيجة التي فيها would، وليس will.`,
      `هذه الحالة الأولى، وجملة النتيجة فيها will. لذلك نستخدم المضارع البسيط بعد if.`,
      `will لا تأتي بعد if مباشرة.`,
      `الماضي التام يناسب الحالة الثالثة، وجملة النتيجة هنا فيها will.`]),
    question(`If I ______ a million pounds, I would travel around the world.`, [`had`, `have`, `will have`, `would have`], 0, [
      `جملة النتيجة فيها would، فهي الحالة الثانية، ونضع بعد if ماضيا بسيطا.`,
      `المضارع البسيط يناسب will وليس would.`,
      `will لا تأتي بعد if.`,
      `would لا تستخدم بعد if في هذه الحالة، فهي لجملة النتيجة فقط.`]),
    question(`If I had known about the party, I ______ you.`, [`would invite`, `will invite`, `would have invited`, `had invited`], 2, [
      `would invite للحالة الثانية، والكلام هنا عن الماضي.`,
      `will invite للحالة الأولى، والجملة ليست عن مستقبل ممكن.`,
      `فعل الشرط had known، أي الحالة الثالثة. وجوابها would have مع التصريف الثالث.`,
      `had invited لا تصلح جوابا، فالجواب يحتاج would أو could أو might.`]),
    question(`Let us go to the beach if the weather ______ nice tomorrow.`, [`was`, `is`, `were`, `had been`], 1, [
      `الماضي البسيط للحالة الثانية، وLet us لا تناسبها هنا.`,
      `جملة النتيجة تبدأ بـ Let us، وهذه علامة على المضارع البسيط بعد if.`,
      `were تستخدم في التخيل، والكلام هنا عن مستقبل ممكن.`,
      `had been للحالة الثالثة، والكلام عن الغد.`]),
    question(`As long as you ______ hard, you will succeed.`, [`worked`, `will work`, `had worked`, `work`], 3, [
      `الماضي البسيط يناسب would في جملة النتيجة.`,
      `will لا تأتي بعد as long as.`,
      `الماضي التام يناسب would have، وجملة النتيجة هنا فيها will.`,
      `as long as بمعنى if، وتعامل مثلها في الحالة الأولى، فنستخدم بعدها المضارع البسيط.`]),
    question(`If Mona had a camera, she ______ pictures of the trip.`, [`will take`, `would have taken`, `would take`, `took`], 2, [
      `will take للحالة الأولى.`,
      `would have taken للحالة الثالثة. وهو خيار مغر لأن had تشبه had في الحالة الثالثة، لكن هنا بعدها اسم.`,
      `had هنا فعل أصلي بمعنى: تَمْلِكُ، وبعده اسم هو camera. إذن هي الحالة الثانية، والجواب would مع الفعل الأصلي.`,
      `took لا تصلح جوابا، فالجواب يحتاج would.`]),
    question(`Which sentence means: I will stay at home because it may rain?`, [`I will stay at home in case it rains.`, `I will stay at home if it rains.`, `I will stay at home unless it rains.`, `I will stay at home if it does not rain.`], 0, [
      `in case تعني: لأن الأمر قد يحدث. فالمعنى: سأبقى في البيت لأنها قد تمطر.`,
      `if it rains تعني أني أبقى فقط إذا أمطرت فعلا.`,
      `unless it rains تعني: إلا إذا أمطرت، فأبقى في البيت إذا لم تمطر.`,
      `المعنى هنا أني أبقى إذا لم تمطر، وهذا عكس المطلوب.`]),
    question(`______ you to phone me, I would come at once.`, [`Had`, `Should`, `Were`, `If`], 2, [
      `Had تستخدم مع التصريف الثالث في الحالة الثالثة.`,
      `Should تستخدم في الحالة الأولى، وتأتي مع will.`,
      `جملة النتيجة فيها would مع فعل أصلي، فهي الحالة الثانية. وقلبها يكون بـ Were مع الفاعل، ثم to مع الفعل الأصلي.`,
      `الجملة مقلوبة، ووجود if مع هذا التركيب لا يصح.`]),
    question(`Unless she practises every day, she will not improve. = ______ practising every day, she will not improve.`, [`Without`, `With`, `By`, `In case of`], 0, [
      `unless مع المضارع البسيط تأتي بمعنى without، وبعدها اسم أو فعل فيه ing.`,
      `With تعطي معنى مختلفا، والمعنى هنا نفي.`,
      `By تعني: عن طريق، فتعطي معنى مختلفا.`,
      `in case of بمعنى if، ولا تؤدي معنى unless.`]),
    question(`If it ______ for your help, I would have failed the exam.`, [`is not`, `were not`, `was not`, `had not been`], 3, [
      `is not مضارع، وهذا يناسب الحالة الأولى.`,
      `were not تناسب الحالة الثانية، وجوابها would مع فعل أصلي.`,
      `was not تصريف ماضٍ بسيط، ولا يأتي بعد it في هذا التركيب.`,
      `جملة النتيجة فيها would have failed، أي الحالة الثالثة. والتركيب هو: If it had not been for.`])
  ]
};
