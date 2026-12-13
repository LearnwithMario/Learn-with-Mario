const question = (text, options, answer, reasons) => ({ text, options, answer, reasons });

export const presentPerfectQuiz = {
  title: "Present Perfect Simple",
  questions: [
    question(`My father ______ the car already.`, [`has washed`, `have washed`, `wash`, `washing`], 0, [
      `الفاعل my father مفرد، فنستخدم has مع التصريف الثالث.`,
      `have تأتي مع I و you و we و they.`,
      `الفعل الأصلي وحده لا يكون مضارعا تاما.`,
      `washing وحدها لا تكون فعلا مساعدا مع already.`]),
    question(`I ______ never played squash.`, [`has`, `am`, `have`, `was`], 2, [
      `has تأتي مع he و she و it.`,
      `am played لا تكون صيغة مضارع تام.`,
      `الفاعل I، فنستخدم have مع التصريف الثالث played.`,
      `was played لا تكون صيغة مضارع تام.`]),
    question(`The train has not arrived at the station ______.`, [`yet`, `already`, `just`, `ago`], 0, [
      `yet تأتي في النفي والاستفهام، وتعني: حتى الآن.`,
      `already تأتي في المثبت غالبا.`,
      `just تعني توا، وتأتي في المثبت.`,
      `ago تأتي مع الماضي البسيط.`]),
    question(`Ahmed ______ to the club. You can join him there now.`, [`has been`, `had been`, `was going`, `has gone`], 3, [
      `has been تعني ذهب وعاد، وهو لا يتفق مع: يمكنك أن تنضم إليه الآن.`,
      `had been صيغة ماض تام، ولا تناسب الجملة.`,
      `was going تعبير ماض مستمر، ولا يناسب المعنى هنا.`,
      `المعنى أن أحمد ذهب ولم يعد بعد، فنستخدم has gone.`]),
    question(`She has been busy ______ she had her second baby.`, [`for`, `since`, `ago`, `yet`], 1, [
      `for تأتي مع مدة، وليس مع جملة تحدد بداية.`,
      `بعد الفراغ جملة she had her second baby، وهي تحدد وقت البداية، فنستخدم since.`,
      `ago تأتي مع الماضي البسيط.`,
      `yet تأتي في النفي والاستفهام.`]),
    question(`Some CDs ______ by Omar.`, [`have been bought`, `has bought`, `have bought`, `are buying`], 0, [
      `CDs مفعول به، والجملة مبنية للمجهول، فنستخدم have been ثم التصريف الثالث.`,
      `has مع CDs الجمع خطأ، وbought وحدها لا تكون مبنية للمجهول.`,
      `have bought مبنية للمعلوم.`,
      `are buying مضارع مستمر مبني للمعلوم.`]),
    question(`He ______ to America yesterday.`, [`has travelled`, `has been travelling`, `travelled`, `travels`], 2, [
      `المضارع التام لا يأتي مع وقت محدد مثل yesterday.`,
      `has been travelling مضارع تام مستمر، ولا يناسب وقتا محددا.`,
      `yesterday وقت محدد في الماضي، فنستخدم الماضي البسيط.`,
      `travels مضارع بسيط، ولا يناسب yesterday.`]),
    question(`This is the most beautiful place I ______.`, [`saw`, `have ever seen`, `see`, `am seeing`], 1, [
      `saw ماض بسيط، ولا يناسب هذا الأسلوب.`,
      `بعد صيغة التفضيل the most beautiful نستخدم المضارع التام مع ever.`,
      `see مضارع بسيط، ولا يناسب هذا الأسلوب.`,
      `am seeing مضارع مستمر، ولا يناسب هذا الأسلوب.`]),
    question(`Zamzam last went shopping on Monday. = Zamzam ______ shopping since Monday.`, [`does not go`, `did not go`, `had not gone`, `has not gone`], 3, [
      `does not go مضارع بسيط، ولا يناسب since.`,
      `did not go ماض بسيط، ولا يأتي معه since بهذا المعنى.`,
      `had not gone ماض تام، ولا يناسب since هنا.`,
      `last مع الماضي البسيط تساوي has not أو have not مع التصريف الثالث ثم since.`]),
    question(`How long ago ______ you live in Aswan, Omar?`, [`have`, `has`, `did`, `do`], 2, [
      `have تأتي مع المضارع التام، وليس مع How long ago.`,
      `has تأتي مع المضارع التام.`,
      `How long ago تأتي مع الماضي البسيط، فنستخدم did مع الفعل الأصلي live.`,
      `do تأتي في المضارع البسيط، والمعنى هنا ماض.`])
  ]
};
