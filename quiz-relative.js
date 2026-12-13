const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const relativeQuiz = {
  title: "Relative Clauses",
  questions: [
    question(`The girl ______ won the race is my cousin.`, [`whom`, `whose`, `who`, `which`], 2, [
      `whom للمفعول به، وبعدها يأتي فاعل وليس فعل.`,
      `whose للملكية، وبعدها اسم مملوك.`,
      `الفراغ يعوض فاعلا عاقلا، وبعده الفعل won. لذلك نستخدم who.`,
      `which لغير العاقل، وgirl عاقل.`]),
    question(`This is the school ______ I studied.`, [`where`, `who`, `whom`, `whose`], 0, [
      `school اسم مكان، وبعد الفراغ جاء الفاعل I ثم الفعل studied. وهذان هما شرطا where.`,
      `who للعاقل.`,
      `whom للعاقل أيضا.`,
      `whose للملكية، ولا يوجد اسم مملوك بعدها.`]),
    question(`He is the man ______ car was stolen.`, [`who`, `whom`, `which`, `whose`], 3, [
      `who تحل محل فاعل، وبعدها يجب أن يأتي فعل.`,
      `whom تحل محل مفعول به، وبعدها يجب أن يأتي فاعل.`,
      `which لغير العاقل، وman عاقل.`,
      `whose تعوض صفة الملكية his، وبعدها اسم مملوك هو car.`]),
    question(`This is the best film ______ I have ever seen.`, [`what`, `that`, `whom`, `whose`], 1, [
      `what تعني: الشيء الذي، ولا يأتي قبلها اسم.`,
      `بعد صفة التفضيل best نستخدم that مع غير العاقل.`,
      `whom للعاقل، وfilm غير عاقل.`,
      `whose للملكية، ولا يوجد اسم مملوك بعدها.`]),
    question(`______ annoys him is that his friend always comes late.`, [`What`, `Which`, `That`, `Who`], 0, [
      `what تعني: الشيء الذي، ولا يأتي قبلها اسم. والجملة تبدأ بها، فتعني: الذي يزعجه.`,
      `which تحتاج إلى اسم قبلها، ولا يوجد هنا.`,
      `that لا تبدأ بها الجملة بهذا المعنى.`,
      `who للعاقل، والمقصود هنا شيء.`]),
    question(`The driver ______ we were talking had an accident.`, [`about who`, `whom about`, `about whom`, `about that`], 2, [
      `who لا يسبقها حرف جر.`,
      `الترتيب خاطئ، فحرف الجر يسبق whom ولا يأتي بعدها.`,
      `حرف الجر يمكن أن يسبق whom، فنقول about whom.`,
      `that لا يسبقها حرف جر.`]),
    question(`Ramadan is a special month ______ we fast.`, [`which`, `when`, `whom`, `whose`], 1, [
      `which لا تصلح هنا إلا مع حرف جر مثل in which.`,
      `month اسم زمن، وبعد الفراغ فاعل ثم فعل. لذلك نستخدم when.`,
      `whom للعاقل.`,
      `whose للملكية، ولا يوجد اسم مملوك بعدها.`]),
    question(`The man ______ he works is German.`, [`for that`, `for who`, `whom for`, `for whom`], 3, [
      `that لا يسبقها حرف جر.`,
      `who لا يسبقها حرف جر.`,
      `ترتيب whom for مخالف للقاعدة.`,
      `حرف الجر يمكن أن يسبق whom، ولا يسبق who أو that.`]),
    question(`She won the first prize, ______ made her family proud.`, [`that`, `who`, `which`, `what`], 2, [
      `that لا تأتي بعد فاصلة.`,
      `who للعاقل، وهنا الضمير يعود على جملة كاملة.`,
      `الضمير يعود على الجملة كلها: فوزها بالجائزة جعل عائلتها فخورة. في هذه الحالة نستخدم which بعد فاصلة.`,
      `what تعني: الشيء الذي، ولا تستخدم لربط جملة بعد فاصلة هنا.`]),
    question(`The letter ______ by my teacher was very encouraging.`, [`written`, `wrote`, `writing`, `to write`], 0, [
      `الأصل: The letter which was written by my teacher. نحذف which مع was، ونبقي التصريف الثالث written.`,
      `wrote تصريف ماضٍ، وهو ليس بمعنى المبني للمجهول.`,
      `writing يعطي معنى المبني للمعلوم، والرسالة لا تكتب.`,
      `to write لا يناسب هذا الاختصار.`])
  ]
};
