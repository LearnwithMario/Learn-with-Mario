const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const prepositionsQuiz = {
  title: "Prepositional Phrases of Place and Time",
  questions: [
    question(`The lesson starts ______ nine o'clock.`, [`in`, `on`, `at`, `during`], 2, [
      `in للشهور والفصول والسنوات وأجزاء اليوم العامة.`,
      `on للأيام والتواريخ.`,
      `الجملة تتحدث عن الساعة، ونستخدم at مع الوقت الدقيق.`,
      `during تأتي مع فترة أو حدث، وليس مع ساعة محددة.`]),
    question(`There is some juice ______ the fridge.`, [`in`, `on`, `at`, `during`], 0, [
      `fridge مكان مغلق، ونستخدم in مع المكان المغلق.`,
      `on للسطح، والعصير داخل الثلاجة.`,
      `at للنقطة المحددة.`,
      `during حرف زمان، ولا يدل على المكان.`]),
    question(`My birthday is ______ 8 March.`, [`in`, `at`, `on`, `by`], 2, [
      `in تأتي مع الشهر وحده مثل in March، وليس مع تاريخ كامل.`,
      `at للحظة دقيقة.`,
      `8 March تاريخ محدد، ونستخدم on مع التواريخ.`,
      `by تعني بحلول، وليست حرفا للتاريخ هنا.`]),
    question(`The museum was closed ______ two weeks for repairs.`, [`for`, `during`, `since`, `until`], 0, [
      `for تأتي مع طول المدة، مثل two weeks.`,
      `during تأتي مع فترة أو حدث، وليس مع رقم يبين المدة.`,
      `since تأتي مع نقطة بداية في الماضي.`,
      `until تأتي مع نقطة زمنية ينتهي عندها الأمر.`]),
    question(`Please finish the report ______ noon tomorrow.`, [`until`, `during`, `since`, `by`], 3, [
      `until تعني أن الأمر يستمر حتى هذا الوقت، ولا تناسب فعل finish.`,
      `during تأتي مع فترة أو حدث.`,
      `since تأتي مع نقطة بداية في الماضي.`,
      `by تعني في موعد لا يتجاوز هذا الوقت، وهذا المطلوب في التقرير.`]),
    question(`The village is ______ Cairo and Alexandria.`, [`among`, `between`, `in`, `at`], 1, [
      `among لثلاثة أو أكثر، أو وسط جماعة.`,
      `القاهرة والإسكندرية مكانان اثنان، فنستخدم between.`,
      `in لا تناسب هذا المعنى مع اسمين.`,
      `at لا تناسب هذا المعنى.`]),
    question(`We arrived ______ Egypt late at night.`, [`in`, `at`, `on`, `to`], 0, [
      `Egypt دولة، ومع arrive نستخدم in عند المدن والدول.`,
      `arrive at مع نقطة أو مبنى أو حدث.`,
      `arrive on لا تستخدم هنا.`,
      `arrive لا يأتي بعدها to.`]),
    question(`She is ______ a taxi, but her brother is ______ the bus.`, [`on / in`, `in / in`, `in / on`, `on / on`], 2, [
      `الترتيب معكوس.`,
      `bus تأخذ on وليس in.`,
      `taxi مركبة صغيرة مغلقة، فنقول in. وbus مركبة كبيرة نمشي داخلها، فنقول on.`,
      `taxi تأخذ in وليس on.`]),
    question(`She visited her grandmother ______ last summer.`, [`in`, `on`, `at`, `no preposition`], 3, [
      `in last summer خطأ.`,
      `on last summer خطأ.`,
      `at last summer خطأ.`,
      `لا نضع حرف جر قبل كلمة last، فنقول: last summer.`]),
    question(`After a long argument, ______ the end he agreed.`, [`at`, `on`, `by`, `in`], 3, [
      `at the end تعني نهاية الشيء الفعلية، مثل نهاية الشارع.`,
      `on the end لا تناسب هذا التعبير.`,
      `by the end لا تعطي معنى: في النهاية بعد كل شيء.`,
      `in the end تعني في النهاية بعد كل شيء، وهذا المعنى المطلوب بعد الجدال الطويل.`])
  ]
};
