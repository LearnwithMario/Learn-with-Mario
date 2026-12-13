import { el, reset, button, marioImage, speakerButton } from "./quiz.js";
import { fitBatches, batchText, batchRole, questionSpeech } from "../data/builders.js";

const LETTERS = ["A", "B", "C", "D"];
const SPEAKER_TYPES = ["m", "s", "p"];

function arabicText(tag, className, text) {
  const node = el(tag, `${className} arabic`, text);
  node.dir = "rtl";
  node.lang = "ar";
  return node;
}

function studentAvatar(student) {
  const avatar = el("div", "avatar");
  if (student && student.photoData) avatar.style.backgroundImage = `url(${student.photoData})`;
  else avatar.textContent = ((student && student.nickname) || "?").charAt(0).toUpperCase();
  return avatar;
}

function buildStep(step, student, whenAnswered) {
  if (step.t === "h") {
    const heading = arabicText("h2", "lesson-heading", step.text);
    if (!/[\u0600-\u06FF]/.test(step.text)) {
      heading.dir = "ltr";
      heading.lang = "en";
    }
    return heading;
  }
  if (step.t === "e") {
    const block = el("pre", "example", step.text);
    block.dir = "ltr";
    block.lang = "en";
    return block;
  }
  if (step.t === "p" || step.t === "n") {
    const block = el("div", step.t === "n" ? "paragraph callout" : "paragraph");
    block.append(arabicText("p", "", step.text));
    return block;
  }
  if (step.t === "m" || step.t === "s") {
    const mario = step.t === "m";
    const row = el("div", `bubble-row ${mario ? "from-mario" : "from-student"}`);
    const face = mario ? marioImage("thinking", "Mario") : studentAvatar(student);
    face.classList.add("face");
    const body = el("div", "bubble-body");
    body.append(el("strong", "speaker-name", mario ? "Mario" : (student && student.nickname) || "Student"));
    body.append(arabicText("p", "", step.text));
    row.append(face, body);
    return row;
  }
  const box = el("div", "question-box");
  const text = el("p", "english question", step.text);
  text.dir = "auto";
  const options = el("div", "options");
  const feedback = el("div", "feedback");
  step.options.forEach((option, index) => {
    const choice = button(`${LETTERS[index]}) ${option}`, "option", () => {
      const correct = index === step.answer;
      options.querySelectorAll("button").forEach(b => { b.disabled = true; });
      choice.classList.add(correct ? "right-choice" : "wrong-choice");
      options.children[step.answer].classList.add("right-choice");
      feedback.append(
        marioImage(correct ? "happy" : "angry", correct ? "Mario is happy" : "Mario is disappointed"),
        el("p", `status ${correct ? "success" : "error"}`, correct ? "Correct" : "Not quite"),
        arabicText("p", "", step.why),
        speakerButton(step.why, "ar-EG")
      );
      whenAnswered();
    });
    options.append(choice);
  });
  box.append(
    el("p", "note", "Practice question. It does not count toward your score."),
    text,
    speakerButton(questionSpeech(step.text, step.options), "en-US"),
    options,
    feedback
  );
  return box;
}

function buildGroup(batch, student, answered) {
  if (batch[0].t === "q") return buildStep(batch[0], student, answered);
  const group = el("section", "group");
  group.append(...batch.map(step => buildStep(step, student, answered)));
  const targets = [...group.querySelectorAll(".bubble-body p, .paragraph p, .example, h2")];
  group.prepend(speakerButton(batchText(batch), "ar-EG", batchRole(batch), targets));
  return group;
}

export function startLesson(ctx, part) {
  reset();
  const root = document.getElementById("chapter-body");
  const feed = el("div", "feed");
  const sentinel = el("div", "sentinel");
  const controls = el("div", "actions");
  const toolbar = el("div", "toolbar");
  if (ctx.getHighlight) {
    const toggle = button("", "secondary small", () => {
      ctx.setHighlight(!ctx.getHighlight());
      paintToggle();
    });
    const paintToggle = () => {
      const on = ctx.getHighlight();
      toggle.textContent = `Word highlighting: ${on ? "On" : "Off"}`;
      toggle.setAttribute("aria-pressed", String(on));
      toggle.classList.toggle("active", on);
    };
    paintToggle();
    toolbar.append(toggle);
  }
  root.append(button("Back to Chapter", "link", ctx.reopen), el("h1", "", part.title), toolbar, feed, sentinel, controls);
  const batches = fitBatches(part.steps, part.maxGroups || 40);
  let batchIndex = 0;
  let consumed = 0;
  let blocked = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) reveal();
  }, { rootMargin: "300px" });

  const watch = () => {
    observer.unobserve(sentinel);
    observer.observe(sentinel);
  };

  const finish = () => {
    if (controls.childElementCount) return;
    observer.disconnect();
    sentinel.remove();
    controls.append(
      button("Take the Quiz", "primary", ctx.takeQuiz),
      button("Back to Chapter", "secondary", ctx.reopen)
    );
  };

  const report = () => {
    if (ctx.onProgress) ctx.onProgress(part.id, consumed, part.steps.length);
  };

  const answered = () => {
    blocked = false;
    report();
    if (batchIndex >= batches.length) finish();
    else watch();
  };

  function takeBatch() {
    const batch = batches[batchIndex++];
    consumed += batch.length;
    return batch;
  }

  function reveal() {
    if (blocked || controls.childElementCount) return;
    const batch = takeBatch();
    feed.append(buildGroup(batch, ctx.student, answered));
    if (batch[0].t !== "q") report();
    if (batch[0].t === "q") {
      blocked = true;
      return;
    }
    if (batchIndex >= batches.length) finish();
    else requestAnimationFrame(watch);
  }

  const resumeAt = Math.min(ctx.resumeAt || 0, part.steps.length);
  while (consumed < resumeAt && batchIndex < batches.length) {
    const batch = takeBatch();
    if (batch[0].t !== "q") feed.append(buildGroup(batch, ctx.student, answered));
  }
  if (batchIndex >= batches.length) finish();
  else watch();
}
