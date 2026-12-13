const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const frontingQuiz = {
  title: "Fronting",
  questions: [
    question(`______ poor storage, bread goes bad quickly.`, [`Because of`, `Because`, `Although`, `So`], 0, [
      `بعد الفراغ اسم هو poor storage، وbecause of يأتي بعده اسم أو ing.`,
      `because يأتي بعده جملة كاملة.`,
      `although تدل على تناقض، والمعنى هنا سبب ونتيجة.`,
      `so لا تقدم عبارة السبب في بداية الجملة بهذا الشكل.`]),
    question(`Never ______ such a beautiful place.`, [`I have seen`, `I seen`, `have I seen`, `I saw`], 2, [
      `الفاعل لم يقلب بعد never.`,
      `التصريف الثالث seen يحتاج have قبل الفاعل.`,
      `جاءت never في بداية الجملة، فنقلب الفعل المساعد قبل الفاعل: have I seen.`,
      `الفعل الماضي لم يقلب مع never.`]),
    question(`______ some dry countries, Egypt grows many crops.`, [`Despite`, `Unlike`, `Because`, `Although`], 1, [
      `despite تدل على أمر غير متوقع، وليس التباين.`,
      `unlike يأتي بعدها عبارة اسمية للتباين، وهذا المطلوب.`,
      `because يأتي بعدها جملة تدل على سبب.`,
      `although يأتي بعدها جملة كاملة، وليس اسما.`]),
    question(`______ carefully, the fruit will stay fresh for a week.`, [`Storing`, `To store`, `Store`, `Stored`], 3, [
      `Storing يجعل الفاكهة هي التي تخزن شيئا.`,
      `To store تعبر عن الغرض، ولا تناسب المعنى هنا.`,
      `الفعل الأصلي لا يبدأ به التقديم بهذا الشكل.`,
      `الفاكهة تخزن، فنحتاج اسم المفعول Stored.`]),
    question(`Not only ______ late, but he also forgot his books.`, [`he was`, `did he`, `was he`, `is he`], 2, [
      `الفاعل لم يقلب.`,
      `did لا تناسب هنا، فالجملة فيها be.`,
      `جاءت not only في بداية الجملة، فنقلب الفعل المساعد قبل الفاعل: was he.`,
      `is حاضر، وباقي الجملة فيه forgot ماض.`]),
    question(`Only after the meeting ______ the news.`, [`did we hear`, `we heard`, `we did hear`, `heard we`], 0, [
      `جاءت only after the meeting في بداية الجملة، فنقلب بعدها: did we hear.`,
      `الفاعل لم يقلب.`,
      `الفاعل جاء قبل الفعل المساعد.`,
      `القلب هنا يحتاج فعلا مساعدا، وليس الفعل الرئيسي.`]),
    question(`Hardly had she arrived ______ it started to rain.`, [`than`, `that`, `when`, `as`], 2, [
      `than تأتي مع no sooner.`,
      `that لا تناسب هذا التركيب.`,
      `مع hardly أو scarcely نستخدم when أو before.`,
      `as لا تناسب هذا التركيب.`]),
    question(`So expensive ______ that nobody could buy it.`, [`was the car`, `the car was`, `did the car`, `the car did`], 0, [
      `جاءت so expensive في بداية الجملة، فنقلب: الفعل، ثم الفاعل.`,
      `الفاعل لم يقلب.`,
      `did لا تناسب فعل be.`,
      `الجملة تحتاج فعل be وليس did.`]),
    question(`Only careful planning ______ waste.`, [`can it reduce`, `does it reduce`, `did it reduce`, `can reduce`], 3, [
      `القلب لا يحدث هنا.`,
      `does it reduce فيه قلب وضمير زائد.`,
      `did it reduce فيه قلب وضمير زائد.`,
      `only هنا تصف الفاعل careful planning نفسه، فلا يحدث قلب.`]),
    question(`______ comes the bus. Hurry up!`, [`Here it`, `Here`, `It here`, `Does here`], 1, [
      `Here it comes تستخدم مع الضمير في الترتيب الطبيعي، وجملتنا تبدأ بالفراغ ثم comes.`,
      `هنا الفاعل الاسم the bus، فنقول: Here comes the bus.`,
      `It here لا تكون بداية صحيحة.`,
      `Does here لا تناسب هذا التركيب.`])
  ]
};
