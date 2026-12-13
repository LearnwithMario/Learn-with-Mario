export const m = (text) => ({ t: "m", text });
export const s = (text) => ({ t: "s", text });
export const p = (text) => ({ t: "p", text });
export const n = (text) => ({ t: "n", text });
export const h = (text) => ({ t: "h", text });
export const e = (text) => ({ t: "e", text });
export const q = (text, options, answer, why) => ({ t: "q", text, options, answer, why });
export const speechText = (text) => text
  .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2190-\u21FF\uFE0F]/gu, "")
  .replace(/[ \t]+/g, " ")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

function buildBatches(steps, limit) {
  const batches = [];
  let current = [];
  let size = 0;
  const flush = () => {
    if (current.length) batches.push(current);
    current = [];
    size = 0;
  };
  steps.forEach(step => {
    if (step.t === "q") {
      flush();
      batches.push([step]);
      return;
    }
    current.push(step);
    size += step.text.length;
    if (size >= limit) flush();
  });
  flush();
  return batches;
}

export function fitBatches(steps, maxGroups) {
  let limit = 250;
  let batches = buildBatches(steps, limit);
  while (batches.filter(batch => batch[0].t !== "q").length > maxGroups && limit < 20000) {
    limit += 50;
    batches = buildBatches(steps, limit);
  }
  return batches;
}

export const batchText = (batch) => batch.map(step => speechText(step.text)).join("\n\n");

export const batchRole = () => "mario";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export const questionSpeech = (text, options) =>
  `${text.replace(/_+/g, "blank")}\n\n${options.map((option, index) => `${OPTION_LETTERS[index]}. ${option}`).join("\n\n")}`;

export const explanationSpeech = (question) =>
  `الإجابة الصحيحة هي ${OPTION_LETTERS[question.answer]}.\n\n${question.reasons.map((reason, index) => `الخيار ${OPTION_LETTERS[index]}: ${reason}`).join("\n\n")}`;

export const reviewSpeech = (question) => `${questionSpeech(question.text, question.options)}\n\n${explanationSpeech(question)}`;
