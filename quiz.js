import { GUEST_ID, guestData } from "./guest.js";
import { db } from "./firebase.js";
import { doc, getDoc, setDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { quizzes } from "./quizzes.js";
import { speak, stopSpeech } from "./speech.js";
import { questionSpeech, reviewSpeech } from "./builders.js";
import { lessons } from "./lessons.js";
import { startLesson } from "./lesson.js";

const root = document.getElementById("chapter-body");
const PASS_SCORE = 7;
const LETTERS = ["A", "B", "C", "D"];

const passMessage = "أحسنتم! نتيجة رائعة، والفكرة واضحة. هيا نكمل بالحماس نفسه.";
const retryMessage = "لا بأس، فهذا جزء من التعلم. لنراجع الدرس معا ثم نجرب مرة أخرى، وستتحسن النتيجة بإذن الله.";

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function reset() {
  stopSpeech();
  root.textContent = "";
  window.scrollTo(0, 0);
}

export function marioImage(name, alt) {
  const image = el("img", "mario-small");
  image.src = `${name}.png`;
  image.alt = alt;
  return image;
}

export function button(label, className, handler) {
  const node = el("button", className, label);
  node.type = "button";
  node.addEventListener("click", handler);
  return node;
}

export function speakerButton(text, lang, role, targets) {
  const node = button("استمع", "speaker small", () => {
    if (!speak(text, node, lang, role, targets)) node.textContent = "الصوت غير مدعوم";
  });
  return node;
}

export async function loadAttempts(uid) {
  if (uid === GUEST_ID) return [...guestData.attempts].sort((a, b) => b.at - a.at);
  const snapshot = await getDoc(doc(db, "users", uid));
  const attempts = snapshot.exists() ? snapshot.data().attempts || [] : [];
  return [...attempts].sort((a, b) => b.at - a.at);
}

function formatDate(attempt) {
  return attempt.at ? new Date(attempt.at).toLocaleDateString() : "";
}

function calculateScore(quiz, answers) {
  return quiz.questions.filter((q, index) => answers[index] === q.answer).length;
}

export function reasonsList(q) {
  const details = el("ul", "reasons");
  q.options.forEach((option, optionIndex) => {
    const line = el("li");
    const mark = optionIndex === q.answer ? "✅" : "❌";
    line.append(el("strong", "english", `${LETTERS[optionIndex]}) ${option} ${mark}`));
    const reason = el("span", "arabic", q.reasons[optionIndex]);
    reason.dir = "rtl";
    reason.lang = "ar";
    line.append(reason);
    details.append(line);
  });
  return details;
}

function buildReview(quiz, answers) {
  const list = el("div", "review");
  quiz.questions.forEach((q, index) => {
    const correct = answers[index] === q.answer;
    const item = el("article", `review-item ${correct ? "right" : "wrong"}`);
    item.append(el("h3", "", `السؤال ${index + 1}: ${correct ? "إجابة صحيحة" : "إجابة خاطئة"}`));
    const text = el("p", "english", q.text);
    text.dir = "ltr";
    item.append(text);
    item.append(el("p", "", `إجابتك: ${LETTERS[answers[index]]}) ${q.options[answers[index]]}`));
    if (!correct) item.append(el("p", "", `الإجابة الصحيحة: ${LETTERS[q.answer]}) ${q.options[q.answer]}`));
    item.append(reasonsList(q));
    item.append(speakerButton(reviewSpeech(q), "ar-EG"));
    list.append(item);
  });
  return list;
}

function showResult(ctx, quiz, answers) {
  const score = calculateScore(quiz, answers);
  const passed = score >= PASS_SCORE;
  reset();
  root.append(
    marioImage(passed ? "happy" : "angry", passed ? "ماريو سعيد" : "ماريو حزين"),
    el("h1", "", `${score}/${quiz.questions.length}`)
  );
  const message = el("p", "arabic big", passed ? passMessage : retryMessage);
  message.dir = "rtl";
  message.lang = "ar";
  root.append(message, speakerButton(passed ? passMessage : retryMessage, "ar-EG"));
  const status = el("p", "status error");
  root.append(status);
  const actions = el("div", "actions");
  actions.append(
    button("إعادة الاختبار", "primary", () => startQuiz(ctx)),
    button("العودة إلى الفصل", "secondary", () => renderChapter(ctx))
  );
  root.append(actions, el("h2", "", "المراجعة"), buildReview(quiz, answers));
  return status;
}

function submitQuiz(ctx, quiz, answers) {
  const score = calculateScore(quiz, answers);
  const attempt = { chapterId: ctx.chapter.id, score, total: quiz.questions.length, answers: [...answers], at: Date.now() };
  const status = showResult(ctx, quiz, answers);
  const failed = error => {
    status.textContent = `تعذّر حفظ محاولتك (${error.code || "خطأ غير معروف"}). تحقق من الاتصال.`;
  };
  if (ctx.uid === GUEST_ID) guestData.attempts.push(attempt);
  else setDoc(doc(db, "users", ctx.uid), { attempts: arrayUnion(attempt) }, { merge: true }).catch(failed);
  if (score >= PASS_SCORE) ctx.onPassed(ctx.chapter.id).catch(failed);
}

function startQuiz(ctx) {
  const quiz = quizzes[ctx.chapter.id];
  const answers = [];
  const total = quiz.questions.length;

  const ask = (index) => {
    reset();
    const q = quiz.questions[index];
    const bar = el("progress");
    bar.max = total;
    bar.value = index + 1;
    root.append(el("p", "note", `السؤال ${index + 1} من ${total}`), bar);
    const text = el("p", "english question", q.text);
    text.dir = "ltr";
    root.append(text, speakerButton(questionSpeech(q.text, q.options), "en-US"));
    const next = button(index === total - 1 ? "إنهاء الاختبار" : "التالي", "primary", () => {
      if (index === total - 1) submitQuiz(ctx, quiz, answers);
      else ask(index + 1);
    });
    next.disabled = answers[index] === undefined;
    const options = el("div", "options");
    q.options.forEach((option, optionIndex) => {
      const choice = button(`${LETTERS[optionIndex]}) ${option}`, "option", () => {
        answers[index] = optionIndex;
        options.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
        choice.classList.add("selected");
        next.disabled = false;
      });
      if (answers[index] === optionIndex) choice.classList.add("selected");
      options.append(choice);
    });
    const controls = el("div", "actions");
    if (index > 0) controls.append(button("السابق", "secondary", () => ask(index - 1)));
    controls.append(next);
    root.append(options, controls);
  };
  ask(0);
}

function lessonButtons(ctx) {
  const full = { ...ctx, reopen: () => renderChapter(ctx), takeQuiz: () => startQuiz(ctx) };
  const saved = ctx.getProgress ? ctx.getProgress() : {};
  return (lessons[ctx.chapter.id] || []).map(part => {
    const progress = saved[part.id];
    const percent = progress ? Math.round((progress.index / progress.total) * 100) : 0;
    const resumeAt = percent > 0 && percent < 100 ? progress.index : 0;
    const label = percent >= 100 ? `الدرس: ${ctx.chapter.topic} (اكتمل، اقرأه مرة أخرى)`
      : resumeAt ? `تابع الدرس: ${ctx.chapter.topic} (${percent}%)` : `الدرس: ${ctx.chapter.topic}`;
    return button(label, "secondary lesson-link", () => startLesson({ ...full, resumeAt }, part));
  });
}

export async function renderChapter(ctx) {
  reset();
  const quiz = quizzes[ctx.chapter.id];
  const history = el("div", "history");
  history.append(el("p", "note", "جارٍ تحميل المحاولات..."));
  root.append(
    button("العودة إلى الرئيسية", "link", ctx.back),
    marioImage("thinking", "ماريو يفكر"),
    el("h1", "", `${ctx.chapter.unit}، ${ctx.chapter.name}`),
    el("p", "", ctx.chapter.topic),
    el("p", "", `الاختبار من ${quiz.questions.length} أسئلة. يكتمل الفصل بالحصول على ${PASS_SCORE} درجات أو أكثر.`),
    ...lessonButtons(ctx),
    button("ابدأ الاختبار", "primary", () => startQuiz(ctx)),
    el("h2", "", "سجل الاختبارات"),
    history
  );
  try {
    const attempts = await loadAttempts(ctx.uid);
    history.textContent = "";
    if (!attempts.length) history.append(el("p", "note", "لا توجد محاولات بعد. ستظهر درجاتك هنا."));
    attempts.forEach(attempt => {
      const row = el("div", `attempt ${attempt.score >= PASS_SCORE ? "right" : "wrong"}`);
      row.append(el("span", "", `${attempt.score}/${attempt.total}  ${formatDate(attempt)}`));
      row.append(button("مراجعة", "secondary small", () => {
        reset();
        root.append(
          button("العودة إلى الفصل", "link", () => renderChapter(ctx)),
          el("h1", "", `${attempt.score}/${attempt.total}`),
          buildReview(quiz, attempt.answers)
        );
      }));
      history.append(row);
    });
  } catch (error) {
    history.textContent = "";
    history.append(el("p", "status error", `تعذّر تحميل محاولاتك (${error.code || "خطأ غير معروف"}).`));
  }
}
