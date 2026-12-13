const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const gerundsQuiz = {
  title: "Gerunds and Infinitives",
  questions: [
    question(`He avoided ______ the truth to his father.`, [`tell`, `to tell`, `telling`, `told`], 2, [
      `الفعل الأصلي وحده لا يأتي بعد avoid.`,
      `to مع الفعل الأصلي لا تأتي بعد avoid.`,
      `avoid من الأفعال التي يأتي بعدها ing.`,
      `الفعل الماضي لا يأتي بعد avoid.`]),
    question(`She hopes ______ a doctor when she grows up.`, [`being`, `to be`, `be`, `been`], 1, [
      `ing لا تأتي بعد hope.`,
      `hope من الأفعال التي يأتي بعدها to مع الفعل الأصلي.`,
      `الفعل الأصلي وحده لا يأتي بعد hope.`,
      `التصريف الثالث لا يأتي بعد hope في هذا المعنى.`]),
    question(`She went to the library early in order ______ a good seat.`, [`getting`, `get`, `got`, `to get`], 3, [
      `in order لا يأتي بعدها ing.`,
      `in order تحتاج to قبل الفعل الأصلي.`,
      `الفعل الماضي لا يأتي في هذا التركيب.`,
      `in order to تأتي بمعنى: من أجل، وبعدها الفعل الأصلي. لذلك نختار to get.`]),
    question(`I would love ______ to the concert with you tonight.`, [`go`, `going`, `to go`, `went`], 2, [
      `الفعل الأصلي وحده لا يكفي بعد would love، ونحتاج to.`,
      `ing لا تأتي بعد would love. وهذا من الاستثناءات المهمة.`,
      `بعد would love نستخدم to مع الفعل الأصلي فقط.`,
      `الفعل الماضي لا يأتي بعد would love.`]),
    question(`He was so tired that he stopped ______ a rest.`, [`to take`, `taking`, `take`, `took`], 0, [
      `المعنى: توقف لكي يأخذ قسطا من الراحة. فنستخدم stop مع to والفعل الأصلي.`,
      `stopped taking a rest تعني: توقف عن أخذ الراحة، وهذا يخالف المعنى.`,
      `الفعل الأصلي وحده لا يأتي بعد stopped.`,
      `الفعل الماضي لا يأتي بعد stopped.`]),
    question(`My teacher advised us ______ the lesson before the exam.`, [`review`, `reviewing`, `to review`, `reviewed`], 2, [
      `الفعل الأصلي وحده لا يأتي بعد المفعول به مع advise.`,
      `ing تأتي بعد advise فقط عند عدم وجود مفعول به.`,
      `advise من الأفعال التي يأتي بعدها مفعول به ثم to مع الفعل الأصلي. والمفعول به هنا us.`,
      `الفعل الماضي لا يأتي في هذا التركيب.`]),
    question(`It is a waste of time ______ to him. He never listens.`, [`talking`, `to talking`, `talk`, `talked`], 0, [
      `التعبير It is a waste of time يأتي بعده ing.`,
      `to talking تركيب خاطئ بعد هذا التعبير.`,
      `الفعل الأصلي وحده لا يأتي بعده.`,
      `الفعل الماضي لا يأتي بعده.`]),
    question(`Rodayna is looking forward ______ her grandparents in Aswan.`, [`to see`, `seeing`, `see`, `to seeing`], 3, [
      `to هنا ليست علامة مصدر، فلا يأتي بعدها الفعل الأصلي.`,
      `to ناقصة، والتعبير الصحيح look forward to.`,
      `الفعل الأصلي وحده لا يأتي بعد look forward.`,
      `التعبير look forward to جزء منه to حرف جر، وبعده ing.`]),
    question(`I heard Mariam ______ the whole song.`, [`singing`, `sing`, `sang`, `to sing`], 1, [
      `singing تدل على جزء من الأغنية فقط، وهذا يخالف كلمة whole.`,
      `مع hear نستخدم الفعل الأصلي بعد المفعول به عندما نقصد الحدث كاملا. وجملتنا فيها whole song.`,
      `الفعل الماضي لا يأتي بعد المفعول به مع hear.`,
      `to لا تأتي بعد hear والمفعول به.`]),
    question(`I regret ______ you that the flight has been cancelled.`, [`to tell`, `telling`, `tell`, `told`], 0, [
      `regret مع to والفعل الأصلي تعني: يؤسفني أن أقول، ونستخدمها عند الإعلان عن خبر سيئ، كما في الجملة.`,
      `regret telling تعني: أندم على أنني قلت، وهذا لا يناسب إعلان خبر الآن.`,
      `الفعل الأصلي وحده لا يأتي بعد regret.`,
      `الفعل الماضي لا يأتي بعد regret.`])
  ]
};
