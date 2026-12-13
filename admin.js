import { db } from "./firebase.js";
import { watchAuth, loginGoogle, logout, authMessage } from "./auth.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { lessonPercent } from "./study.js";
import { units } from "../data/curriculum.js";

const $ = (id) => document.getElementById(id);
const chapters = units.flatMap(unit => unit.chapters.filter(c => c.available));
const fullName = (student) => student.fullName || `${student.nickname || "Unknown"} (no full name yet)`;

function say(text, type = "info") {
  $("status").textContent = text;
  $("status").className = `status ${type}`;
}

function row(student) {
  const attempts = student.attempts || [];
  const done = chapters.filter(c => student.completed && student.completed[c.id]).length;
  const read = Math.round(chapters.reduce((sum, c) => sum + lessonPercent(c.id, student), 0) / chapters.length);
  const average = attempts.length ? `${(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length).toFixed(1)}/10` : "-";
  const line = document.createElement("tr");
  [fullName(student), `${done}/${chapters.length}`, `${read}%`, attempts.length, average].forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    cell.dir = "auto";
    line.append(cell);
  });
  return line;
}

watchAuth(async (user) => {
  $("sign-in").hidden = Boolean(user);
  $("sign-out").hidden = !user;
  $("table").hidden = true;
  $("rows").textContent = "";
  if (!user) {
    say("Sign in with the teacher account.");
    return;
  }
  say("Loading...");
  try {
    const snapshot = await getDocs(collection(db, "users"));
    const students = snapshot.docs.map(item => item.data()).sort((a, b) => fullName(a).localeCompare(fullName(b), "ar"));
    $("rows").append(...students.map(row));
    $("table").hidden = false;
    say(`${students.length} registered`, "success");
  } catch (error) {
    say(error.code === "permission-denied" ? "This page is for the teacher only." : `Could not load students (${error.code || "unknown error"}).`, "error");
  }
});

$("sign-in").addEventListener("click", () => loginGoogle().catch(error => say(authMessage(error), "error")));
$("sign-out").addEventListener("click", () => logout());
