import { watchAuth, loginGoogle, registerEmail, loginEmail, logout, authMessage, resetPassword } from "./auth.js";
import { getProfile, saveProfile, resizeImage } from "./profile.js";
import { speak, stopSpeech, setSpeechSettings, listArabicVoices } from "./speech.js";
import { renderProgress, renderPractice } from "./study.js";
import { renderChapter } from "./quiz.js";
import { GUEST_ID, guestData } from "./guest.js";
import { units } from "./curriculum.js";

const $ = (id) => document.getElementById(id);
const views = [...document.querySelectorAll(".view")];
const welcomeText = $("welcome-text").textContent.trim();

let user = null;
let profile = null;
let pendingPhoto = null;
let authMode = "login";

const isReady = () => Boolean(profile && profile.nickname && profile.fullName);

function show(id) {
  stopSpeech();
  views.forEach(view => { view.hidden = view.id !== id; });
  $("nav").hidden = !(user && isReady());
  document.querySelectorAll("[data-go]").forEach(link => {
    link.classList.toggle("active", link.dataset.go === id);
  });
  window.scrollTo(0, 0);
}

function notify(element, text, type = "error") {
  element.textContent = text;
  element.className = `status ${text ? type : ""}`;
}

function paintAvatar(element, photo, nickname) {
  element.textContent = "";
  element.style.backgroundImage = photo ? `url(${photo})` : "";
  if (!photo) element.textContent = (nickname || "?").trim().charAt(0).toUpperCase();
}

function makeBar(percent) {
  const track = document.createElement("div");
  track.className = "bar";
  const fill = document.createElement("div");
  fill.className = "bar-fill";
  fill.style.width = `${percent}%`;
  track.append(fill);
  return track;
}

function renderHome() {
  $("home-name").textContent = profile.nickname;
  paintAvatar($("home-avatar"), profile.photoData, profile.nickname);
  const resume = units.flatMap(u => u.chapters.map(c => ({ ...c, unit: u.name })))
    .find(c => c.id === profile.lastChapter && c.available);
  $("continue-button").hidden = !resume;
  $("continue-button").onclick = () => resume && openChapter(resume);
  const list = $("units");
  list.textContent = "";
  units.forEach(unit => {
    const section = document.createElement("section");
    section.className = "unit";
    const chapters = unit.chapters.filter(c => c.available);
    const doneCount = chapters.filter(c => profile.completed && profile.completed[c.id]).length;
    const head = document.createElement("div");
    head.className = "unit-head";
    const title = document.createElement("h3");
    title.textContent = unit.name;
    const count = document.createElement("span");
    count.className = "note";
    count.textContent = `اكتمل ${doneCount} من ${chapters.length}`;
    head.append(title, count);
    section.append(head, makeBar(chapters.length ? (doneCount / chapters.length) * 100 : 0));
    unit.chapters.forEach((chapter, index) => {
      const done = Boolean(profile.completed && profile.completed[chapter.id]);
      const row = document.createElement("div");
      row.className = done ? "chapter done" : "chapter";
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = done ? "✓" : String(index + 1);
      const info = document.createElement("div");
      info.className = "chapter-info";
      const topic = document.createElement("strong");
      topic.textContent = chapter.topic || chapter.name;
      const name = document.createElement("span");
      name.className = "note";
      name.textContent = chapter.name;
      info.append(topic, name);
      const tools = document.createElement("span");
      tools.className = "row-tools";
      if (chapter.available) {
        const open = document.createElement("button");
        open.className = "primary small";
        open.textContent = "فتح";
        open.addEventListener("click", () => openChapter({ ...chapter, unit: unit.name }));
        tools.append(open);
      } else {
        const state = document.createElement("span");
        state.className = "chip";
        state.textContent = "غير متاح بعد";
        tools.append(state);
      }
      row.append(badge, info, tools);
      section.append(row);
    });
    list.append(section);
  });
}

function openChapter(chapter) {
  profile.lastChapter = chapter.id;
  saveProfile(user.uid, { lastChapter: chapter.id }).catch(() => {});
  renderChapter({
    uid: user.uid,
    student: profile,
    getProgress: () => profile.lessonProgress || {},
    getHighlight: () => settings.help,
    setHighlight,
    onProgress: (partId, index, total) => {
      const saved = (profile.lessonProgress || {})[partId];
      if (saved && saved.total === total && saved.index >= index) return;
      profile.lessonProgress = { ...(profile.lessonProgress || {}), [partId]: { index, total } };
      saveProfile(user.uid, { lessonProgress: { [partId]: { index, total } } }).catch(() => {});
    },
    chapter,
    onPassed: markCompleted,
    back: () => { renderHome(); show("view-home"); }
  });
  show("view-chapter");
}

async function markCompleted(chapterId) {
  profile.completed = { ...(profile.completed || {}), [chapterId]: true };
  await saveProfile(user.uid, { completed: profile.completed });
}

function renderProfileForm(isSetup) {
  $("profile-title").textContent = isSetup ? "أكمل ملفك الشخصي" : "حسابي";
  $("profile-intro").textContent = isSetup
    ? "اكتب اسمك الكامل واسمًا مستعارًا، ويمكنك إضافة صورة أيضًا."
    : "عدّل اسمك أو صورتك.";
  $("full-name").value = profile?.fullName || "";
  $("nickname").value = profile?.nickname || "";
  pendingPhoto = profile?.photoData || null;
  paintAvatar($("profile-avatar"), pendingPhoto, $("nickname").value);
  notify($("profile-status"), "");
  $("account-email").textContent = user.email || "";
  $("account-email-row").hidden = isSetup;
  $("logout-account").hidden = isSetup;
  $("settings").hidden = isSetup;
  $("profile-form").hidden = user.uid === GUEST_ID;
  $("profile-intro").hidden = user.uid === GUEST_ID;
  fillSettings();
}

async function enterApp(currentUser) {
  user = currentUser;
  try {
    profile = await getProfile(user.uid);
  } catch (error) {
    profile = null;
    show("view-auth");
    notify($("auth-status"), "تعذّر تحميل ملفك الشخصي. تحقق من الاتصال بالإنترنت.");
    return;
  }
  applySettings((profile && profile.settings) || {});
  if (isReady()) {
    renderHome();
    show("view-home");
  } else {
    renderProfileForm(true);
    show("view-profile");
  }
}

function leaveApp() {
  user = null;
  profile = null;
  guestData.attempts = [];
  $("auth-form").reset();
  notify($("auth-status"), "");
  applySettings({});
  show("view-welcome");
}

function enterAsGuest() {
  user = { uid: GUEST_ID, email: "" };
  profile = { fullName: "زائر", nickname: "زائر" };
  renderHome();
  show("view-home");
}

watchAuth(async (currentUser) => {
  if (currentUser) {
    await enterApp(currentUser);
  } else {
    leaveApp();
  }
});

$("start-button").addEventListener("click", () => show("view-auth"));
$("speak-welcome").addEventListener("click", (event) => {
  if (!speak(welcomeText, event.currentTarget)) {
    $("welcome-note").textContent = "متصفحك لا يدعم الصوت.";
  }
});

document.querySelectorAll("[data-mode]").forEach(tab => {
  tab.addEventListener("click", () => {
    authMode = tab.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach(t => t.setAttribute("aria-selected", t === tab));
    $("auth-submit").textContent = authMode === "login" ? "دخول" : "إنشاء الحساب";
    $("password").autocomplete = authMode === "login" ? "current-password" : "new-password";
    $("forgot-password").hidden = authMode !== "login";
    notify($("auth-status"), "");
  });
});

$("forgot-password").addEventListener("click", async () => {
  const email = $("email").value.trim();
  if (!email) {
    notify($("auth-status"), "اكتب بريدك الإلكتروني أولًا.");
    return;
  }
  try {
    await resetPassword(email);
    notify($("auth-status"), "إذا كان لهذا البريد حساب فقد أُرسل إليه رابط لإعادة تعيين كلمة المرور. راجع الرسائل غير المرغوبة أيضًا.", "success");
  } catch (error) {
    notify($("auth-status"), authMessage(error));
  }
});

async function runAuth(action) {
  const buttons = document.querySelectorAll("#view-auth button");
  buttons.forEach(b => { b.disabled = true; });
  notify($("auth-status"), "يرجى الانتظار...", "info");
  try {
    await action();
    notify($("auth-status"), "");
  } catch (error) {
    notify($("auth-status"), authMessage(error));
  } finally {
    buttons.forEach(b => { b.disabled = false; });
  }
}

$("auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;
  runAuth(() => (authMode === "login" ? loginEmail(email, password) : registerEmail(email, password)));
});
$("guest-button").addEventListener("click", enterAsGuest);
$("google-button").addEventListener("click", () => runAuth(loginGoogle));

async function chooseImage(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    pendingPhoto = await resizeImage(file);
    paintAvatar($("profile-avatar"), pendingPhoto, $("nickname").value);
    notify($("profile-status"), "الصورة جاهزة. اضغط حفظ لتثبيتها.", "info");
  } catch (error) {
    notify($("profile-status"), "هذا الملف ليس صورة صالحة.");
  }
}
$("photo-gallery").addEventListener("change", chooseImage);
$("photo-camera").addEventListener("change", chooseImage);
$("remove-photo").addEventListener("click", () => {
  pendingPhoto = null;
  paintAvatar($("profile-avatar"), null, $("nickname").value);
});
$("nickname").addEventListener("input", () => {
  if (!pendingPhoto) paintAvatar($("profile-avatar"), null, $("nickname").value);
});

$("profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const nickname = $("nickname").value.trim();
  const fullName = $("full-name").value.trim().replace(/\s+/g, " ");
  if (fullName.split(" ").length < 3) {
    notify($("profile-status"), "اكتب اسمك الكامل: ثلاثة أسماء على الأقل.");
    return;
  }
  if (nickname.length < 2 || nickname.length > 20) {
    notify($("profile-status"), "يجب أن يكون الاسم المستعار من 2 إلى 20 حرفًا.");
    return;
  }
  const wasSetup = !isReady();
  $("profile-save").disabled = true;
  notify($("profile-status"), "جارٍ الحفظ...", "info");
  try {
    await saveProfile(user.uid, { fullName, nickname, photoData: pendingPhoto });
    profile = { ...(profile || {}), fullName, nickname, photoData: pendingPhoto };
    renderHome();
    if (wasSetup) {
      show("view-home");
    } else {
      notify($("profile-status"), "تم الحفظ.", "success");
    }
  } catch (error) {
    notify($("profile-status"), "تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.");
  } finally {
    $("profile-save").disabled = false;
  }
});

document.querySelectorAll("[data-go]").forEach(link => {
  link.addEventListener("click", () => {
    if (link.dataset.go === "view-home") renderHome();
    if (link.dataset.go === "view-profile") renderProfileForm(false);
    if (link.dataset.go === "view-progress") renderProgress(user.uid, profile);
    if (link.dataset.go === "view-practice") renderPractice(user.uid);
    show(link.dataset.go);
  });
});
document.querySelectorAll("[data-logout]").forEach(button => {
  button.addEventListener("click", () => (user.uid === GUEST_ID ? leaveApp() : logout()));
});

const defaultSettings = { arVoice: "", help: false, size: 100, line: 16, rate: 0.95, contrast: false, font: false };
let settings = { ...defaultSettings };

function setHighlight(value) {
  applySettings({ ...settings, help: value });
  if (profile) profile.settings = settings;
  saveProfile(user.uid, { settings }).catch(() => {});
}

function applySettings(saved) {
  settings = { ...defaultSettings, ...saved };
  const root = document.documentElement;
  root.style.setProperty("--text-scale", settings.size / 100);
  root.style.setProperty("--line", settings.line / 10);
  document.body.classList.toggle("contrast", settings.contrast);
  document.body.classList.toggle("easy-font", settings.font);
  if (settings.font && !document.getElementById("easy-font-link")) {
    const link = document.createElement("link");
    link.id = "easy-font-link";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&display=swap";
    document.head.append(link);
  }
  setSpeechSettings({ rate: settings.rate, help: settings.help, arVoice: settings.arVoice });
}

function fillSettings() {
  $("set-help").checked = settings.help;
  $("set-size").value = settings.size;
  $("set-line").value = settings.line;
  $("set-rate").value = settings.rate;
  $("set-contrast").checked = settings.contrast;
  $("set-font").checked = settings.font;
  fillVoices();
}

$("settings").addEventListener("change", async () => {
  applySettings({
    help: $("set-help").checked, size: Number($("set-size").value), line: Number($("set-line").value),
    rate: Number($("set-rate").value), contrast: $("set-contrast").checked, font: $("set-font").checked, arVoice: $("set-voice").value
  });
  profile.settings = settings;
  try {
    await saveProfile(user.uid, { settings });
    notify($("profile-status"), "تم حفظ الإعدادات.", "success");
  } catch (error) {
    notify($("profile-status"), "تعذّر حفظ الإعدادات.");
  }
});
$("settings").addEventListener("input", () => {
  applySettings({
    help: $("set-help").checked, size: Number($("set-size").value), line: Number($("set-line").value),
    rate: Number($("set-rate").value), contrast: $("set-contrast").checked, font: $("set-font").checked, arVoice: $("set-voice").value
  });
});

function fillVoices() {
  if (!("speechSynthesis" in window)) return;
  const select = $("set-voice");
  select.length = 1;
  listArabicVoices().forEach(voice => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    select.append(option);
  });
  select.value = settings.arVoice;
}
if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", fillVoices);
