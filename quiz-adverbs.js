const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const adverbsQuiz = {
  title: "Adverbs",
  questions: [
    question(`She ______ goes to school by bus.`, [`is always`, `always is`, `always`, `does always`], 2, [
      `is always تأتي مع be، وهنا لا يوجد be.`,
      `always is لا تأتي مع الفعل الرئيسي.`,
      `ظرف التكرار يأتي قبل الفعل الرئيسي goes.`,
      `does always ترتيب خاطئ، وهو غير مستخدم هنا.`]),
    question(`The children are playing ______.`, [`outdoors`, `outdoor`, `an outdoor`, `outdoored`], 0, [
      `outdoors ظرف مكان، ويأتي بعد الفعل playing.`,
      `outdoor صفة، وتأتي قبل الاسم.`,
      `an outdoor صفة مع حرف تنكير، ولا يوجد بعدها اسم.`,
      `outdoored شكل غير موجود.`]),
    question(`She speaks English very ______.`, [`good`, `goodly`, `best`, `well`], 3, [
      `good صفة، ولا تصف الفعل.`,
      `goodly ليس ظرف good.`,
      `best صيغة التفضيل، ولا تناسب very.`,
      `بعد الفعل speaks نحتاج ظرف طريقة، وwell هو ظرف good.`]),
    question(`I have eaten ______ anything today. I am hungry.`, [`hard`, `hardly`, `hardy`, `lately`], 1, [
      `hard ظرف بمعنى: بجد، ولا يناسب المعنى هنا.`,
      `hardly تعني: بالكاد، وتأتي مع anything.`,
      `hardy كلمة مختلفة المعنى.`,
      `lately تعني: مؤخرا، ولا تناسب مع anything.`]),
    question(`We ______ play football, but sometimes we play table tennis.`, [`mostly`, `most`, `the most`, `almost`], 0, [
      `mostly ظرف بمعنى: عادة، أو أساسا، وهذا المعنى المطلوب.`,
      `most لا تستخدم قبل الفعل بهذا المعنى.`,
      `the most تستخدم مع صيغة التفضيل.`,
      `almost تعني: تقريبا، ولا تناسب المعنى.`]),
    question(`I have not seen Mona ______. Is she well?`, [`late`, `later`, `lately`, `latter`], 2, [
      `late تعني: متأخرا.`,
      `later تعني: فيما بعد.`,
      `lately ظرف بمعنى: مؤخرا، ويناسب المضارع التام.`,
      `latter اسم بمعنى: الأخير.`]),
    question(`The film was ______ boring.`, [`terrible`, `terribly`, `terribley`, `terribleally`], 1, [
      `terrible صفة، وبعدها صفة أخرى.`,
      `الصفة terrible تنتهي بـ le، فنحذف e ونضيف y، ويصبح الظرف terribly، وهو ظرف درجة هنا.`,
      `terribley تهجئة خاطئة.`,
      `terribleally تهجئة خاطئة.`]),
    question(`How ______ does he behave?`, [`good`, `goodly`, `best`, `well`], 3, [
      `good صفة، وتأتي بعد how لوصف اسم.`,
      `goodly ليس ظرف good.`,
      `best صيغة التفضيل.`,
      `بعد how نستخدم ظرفا لوصف الفعل behave، وwell هو الظرف.`]),
    question(`It is strange that she refused the offer. = ______, she refused the offer.`, [`Strange`, `Strangeful`, `Strangely`, `In strange`], 2, [
      `Strange صفة.`,
      `Strangeful شكل غير موجود.`,
      `it is strange تتحول إلى ظرف الجملة Strangely في البداية.`,
      `In strange لا تكوّن ظرفا.`]),
    question(`I am seriously ill. = I have a ______ illness.`, [`serious`, `seriously`, `seriousness`, `seriousity`], 0, [
      `بعد a وقبل illness نحتاج صفة، وهي serious.`,
      `seriously ظرف، ولا يصف الاسم.`,
      `seriousness اسم.`,
      `seriousity شكل غير موجود.`])
  ]
};
