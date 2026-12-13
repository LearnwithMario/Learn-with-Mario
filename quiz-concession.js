const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const concessionQuiz = {
  title: "Concession Clauses",
  questions: [
    question(`______ she was ill, she went to school.`, [`Despite`, `However`, `But`, `Although`], 3, [
      `Despite يأتي بعده اسم أو ing، وليس جملة.`,
      `However يأتي بين جملتين مع الترقيم المناسب، وليس في بداية جملة ثانوية بهذا الشكل.`,
      `But لا تبدأ بها الجملة قبل الفاصلة بهذا المعنى.`,
      `بعد الفراغ جملة كاملة هي she was ill، فنستخدم although.`]),
    question(`She is rich; ______, she is unhappy.`, [`although`, `however`, `despite`, `while`], 1, [
      `although تبدأ جملة ثانوية، ولا تأتي بعد فاصلة منقوطة بهذا الشكل.`,
      `جاءت بعد فاصلة منقوطة، وتربط جملتين كاملتين.`,
      `despite يأتي بعده اسم أو ing.`,
      `while تأتي بداية الجملة الثانوية، ولا تأتي بعد فاصلة منقوطة مع فاصلة بعدها.`]),
    question(`We went out ______ the rain.`, [`despite`, `although`, `however`, `while`], 0, [
      `بعد الفراغ اسم هو the rain، وdespite يأتي بعده اسم.`,
      `although يأتي بعده جملة، وليس اسما.`,
      `however يربط جملتين كاملتين.`,
      `while يأتي بعدها جملة، وليس اسما.`]),
    question(`Which sentence is correct?`, [`Although he was tired, but he continued.`, `Despite he was tired, he continued.`, `Although he was tired, he continued.`, `Despite being tired, but he continued.`], 2, [
      `تجمع although مع but، وهذا تناقض مزدوج.`,
      `despite لا يأتي بعده جملة.`,
      `although تأتي مع جملة، ولا نضع معها but.`,
      `تجمع despite مع but، وهذا تناقض مزدوج.`]),
    question(`______, online shopping is convenient. However, buyers should compare prices.`, [`Despite`, `Admittedly`, `Although`, `While`], 1, [
      `Despite لا يأتي بعده فاصلة ثم جملة.`,
      `Admittedly تأتي بمعنى: من المسلم به أن، ثم فاصلة، ثم جملة كاملة. وبعدها نجد however للتناقض.`,
      `Although تحتاج إلى جملة ثانية تكمل المعنى داخل الجملة نفسها.`,
      `While تأتي بالشكل نفسه، وهنا الجملة الأولى منفصلة عن الثانية.`]),
    question(`______ it rains tomorrow, we will go to the beach.`, [`Even though`, `Despite`, `However`, `Even if`], 3, [
      `even though تأتي مع حقيقة موجودة.`,
      `despite يأتي بعده اسم أو ing.`,
      `however لا تبدأ بها جملة ثانوية بهذا المعنى.`,
      `الأمر محتمل وغير مؤكد، فنستخدم even if بمعنى: حتى لو.`]),
    question(`Sama liked the idea. Ahmed ______ rejected it.`, [`however`, `; however,`, `, however,`, `. However,`], 2, [
      `لا توجد فواصل حول however.`,
      `الفاصلة المنقوطة تربط جملتين كاملتين، وهنا Ahmed rejected it ليست جملة منفصلة قبلها.`,
      `however جاءت في منتصف جملة واحدة، فنضع فاصلة قبلها وبعدها.`,
      `النقطة تقسم الجملة الثانية إلى نصفين.`]),
    question(`She passed the exam in spite of ______ she had not studied much.`, [`the fact that`, `being`, `she`, `although`], 0, [
      `بعد in spite of نستخدم اسما أو ing. وإذا أردنا جملة نضع قبلها the fact that.`,
      `being لا يأتي بعدها she had في الجملة نفسها.`,
      `in spite of لا يأتي بعده جملة مباشرة.`,
      `although لا يأتي بعد in spite of.`]),
    question(`Tired ______ she was, she finished the work.`, [`so`, `and`, `as`, `or`], 2, [
      `so لا تناسب هذا التركيب.`,
      `and لا تناسب هذا التركيب.`,
      `التركيب: صفة، ثم as أو though، ثم الفاعل وفعل be.`,
      `or لا تناسب هذا التركيب.`]),
    question(`Which rewriting of "Although the film was long, I enjoyed it" is correct?`, [`Despite the length of the film, I enjoyed it.`, `Despite being long, I enjoyed the film.`, `Despite the film was long, I enjoyed it.`, `Although the length of the film, I enjoyed it.`], 0, [
      `بعد despite نستخدم اسما، وهو the length of the film، والفاعل بعد الفاصلة I، ولا يوجد تعارض.`,
      `being long يتحدث عن the film، لكن الفاعل بعد الفاصلة هو I.`,
      `despite لا يأتي بعده جملة.`,
      `although لا يأتي بعده اسم.`])
  ]
};
