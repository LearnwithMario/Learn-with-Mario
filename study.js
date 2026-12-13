import { db } from "./firebase.js";
import { doc, setDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { quizzes } from "../data/quizzes.js";
import { units } from "../data/curriculum.js";
import { lessons } from "../data/lessons.js";
import { loadAttempts, reasonsList, el, button, marioImage, speakerButton } from "./quiz.js";
import { questionSpeech, explanationSpeech } from "../data/builders.js";
import { stopSpeech } from "./speech.js";

const LETTERS = ["A", "B", "C", "D"];

function mount(id) {
  stopSpeech();
  const root = document.getElementById(id);
  root.textContent = "";
  return root;
}

function loadError(error, what) {
  return el("p", "status error", `Could not load ${what} (${error.code || "unknown error"}). Check your connection and your Firestore rules.`);
}

function bar(percent) {
  const track = el("div", "bar");
  const fill = el("div", "bar-fill");
  fill.style.width = `${percent}%`;
  track.append(fill);
  return track;
}

function statBox(value, label) {
  const box = el("div", "stat");
  box.append(el("strong", "", String(value)), el("span", "note", label));
  return box;
}

export function lessonPercent(chapterId, profile) {
  const parts = lessons[chapterId] || [];
  if (!parts.length) return 0;
  const saved = profile.lessonProgress || {};
  const total = parts.reduce((sum, part) => {
    const entry = saved[part.id];
    return sum + (entry ? Math.min(100, Math.round((entry.index / entry.total) * 100)) : 0);
  }, 0);
  return Math.round(total / parts.length);
}

export async function renderProgress(uid, profile) {
  const root = mount("progress-body");
  root.append(el("h1", "", "Progress"), el("p", "note", "Loading..."));
  let attempts;
  try {
    attempts = await loadAttempts(uid);
  } catch (error) {
    root.textContent = "";
    root.append(el("h1", "", "Progress"), loadError(error, "your progress"));
    return;
  }
  root.textContent = "";
  root.append(el("h1", "", "Progress"));
  const chapters = units.flatMap(unit => unit.chapters.filter(c => c.available).map(c => ({ ...c, unit: unit.name })));
  const completed = chapters.filter(c => profile.completed && profile.completed[c.id]).length;
  const average = attempts.length ? (attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length).toFixed(1) : "-";
  const best = attempts.length ? Math.max(...attempts.map(a => a.score)) : "-";
  const stats = el("div", "stat-grid");
  stats.append(statBox(`${completed}/${chapters.length}`, "Chapters completed"), statBox(attempts.length, "Quiz attempts"),
    statBox(average, "Average score"), statBox(best, "Best score"));
  root.append(stats, el("h2", "", "Chapters"));
  chapters.forEach(chapter => {
    const mine = attempts.filter(a => a.chapterId === chapter.id);
    const top = mine.length ? Math.max(...mine.map(a => a.score)) : null;
    const percent = lessonPercent(chapter.id, profile);
    const card = el("div", "progress-card");
    card.append(el("strong", "", chapter.topic), el("span", "note", `${chapter.unit}, ${chapter.name}`), bar(percent),
      el("span", "note", `Lesson read: ${percent}%  |  Best quiz score: ${top === null ? "not taken yet" : `${top}/10`}  |  Attempts: ${mine.length}`));
    root.append(card);
  });
  if (!attempts.length) root.append(el("p", "note", "Take a chapter quiz and your scores will show here."));
}

function collectMistakes(attempts) {
  const mistakes = new Map();
  attempts.forEach(attempt => {
    const quiz = quizzes[attempt.chapterId];
    if (!quiz) return;
    attempt.answers.forEach((answer, index) => {
      if (answer === quiz.questions[index].answer) return;
      const key = `${attempt.chapterId}:${index}`;
      mistakes.set(key, { chapterId: attempt.chapterId, index, count: (mistakes.get(key)?.count || 0) + 1 });
    });
  });
  return [...mistakes.values()];
}

function runSession(uid, root, picked, notice) {
  const results = [];
  const ask = (step) => {
    root.textContent = "";
    const item = picked[step];
    const q = quizzes[item.chapterId].questions[item.index];
    const text = el("p", "english question", q.text);
    text.dir = "ltr";
    const feedback = el("div", "feedback");
    const options = el("div", "options");
    q.options.forEach((option, index) => {
      const choice = button(`${LETTERS[index]}) ${option}`, "option", () => {
        const correct = index === q.answer;
        results.push({ chapterId: item.chapterId, index: item.index, correct });
        options.querySelectorAll("button").forEach(b => { b.disabled = true; });
        choice.classList.add(correct ? "right-choice" : "wrong-choice");
        options.children[q.answer].classList.add("right-choice");
        feedback.append(
          marioImage(correct ? "happy" : "angry", correct ? "Mario is happy" : "Mario is disappointed"),
          el("p", `status ${correct ? "success" : "error"}`, correct ? "Correct" : "Not quite"),
          reasonsList(q), speakerButton(explanationSpeech(q), "ar-EG"),
          button(step === picked.length - 1 ? "Finish" : "Next", "primary", () => (step === picked.length - 1 ? finish() : ask(step + 1)))
        );
      });
      options.append(choice);
    });
    if (notice) root.append(el("p", "note", notice));
    root.append(el("p", "note", `Question ${step + 1} of ${picked.length}`), text, speakerButton(questionSpeech(q.text, q.options), "en-US"), options, feedback);
  };
  const finish = () => {
    const score = results.filter(r => r.correct).length;
    root.textContent = "";
    root.append(marioImage(score >= picked.length / 2 ? "happy" : "thinking", "Mario"), el("h1", "", `${score}/${picked.length}`));
    const status = el("p", "status error");
    root.append(status, button("Back to Test Yourself", "primary", () => renderPractice(uid)));
    setDoc(doc(db, "users", uid), { practice: arrayUnion({ score, total: picked.length, results, at: Date.now() }) }, { merge: true })
      .catch(error => { status.textContent = `Could not save this session (${error.code || "unknown error"}).`; });
  };
  ask(0);
}

export async function renderPractice(uid) {
  const root = mount("practice-body");
  root.append(el("h1", "", "Test Yourself"), el("p", "note", "Loading..."));
  let mistakes;
  try {
    mistakes = collectMistakes(await loadAttempts(uid));
  } catch (error) {
    root.textContent = "";
    root.append(el("h1", "", "Test Yourself"), loadError(error, "your quiz answers"));
    return;
  }
  root.textContent = "";
  root.append(el("h1", "", "Test Yourself"));
  if (!mistakes.length) {
    root.append(marioImage("happy", "Mario is happy"), el("p", "", "There are no mistakes to review right now. Take a chapter quiz and any missed questions will appear here."));
    return;
  }
  const input = el("input");
  input.type = "number";
  input.min = 2;
  input.max = 10;
  input.value = Math.min(5, Math.max(2, mistakes.length));
  const label = el("label", "", "Number of questions (2 to 10)");
  label.append(input);
  root.append(el("p", "", `You have ${mistakes.length} question${mistakes.length === 1 ? "" : "s"} to review.`), label,
    button("Start Practice", "primary", () => {
      const wanted = Math.min(10, Math.max(2, Number(input.value) || 2));
      const picked = mistakes
        .map(m => ({ ...m, weight: m.count + Math.random() * 0.99 }))
        .sort((a, b) => b.weight - a.weight)
        .slice(0, wanted);
      const notice = picked.length < wanted ? `Only ${picked.length} question${picked.length === 1 ? " is" : "s are"} available, so this session is shorter.` : "";
      runSession(uid, root, picked, notice);
    }));
}
