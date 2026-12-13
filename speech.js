let activeButton = null;
let cleanup = null;
let audio = null;
let playId = 0;
const settings = { rate: 0.95, help: false, arVoice: "" };

export function setSpeechSettings(values) {
  Object.assign(settings, values);
}

function pickVoice(lang) {
  const voices = speechSynthesis.getVoices();
  if (lang.startsWith("ar") && settings.arVoice) {
    const chosen = voices.find(v => v.name === settings.arVoice);
    if (chosen) return chosen;
  }
  const score = (v) => (v.lang.replace("_", "-") === lang ? 4 : 0)
    + (/natural/i.test(v.name) ? 2 : 0) + (/online|google/i.test(v.name) ? 1 : 0);
  return voices
    .filter(v => v.lang.toLowerCase().startsWith(lang.slice(0, 2)))
    .sort((a, b) => score(b) - score(a))[0];
}

export function listArabicVoices() {
  return "speechSynthesis" in window
    ? speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith("ar"))
    : [];
}

async function textKey(text) {
  const bytes = new TextEncoder().encode(text.trim());
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
}

function wrapWords(container) {
  const original = container.textContent;
  const words = [];
  container.textContent = "";
  let position = 0;
  original.split(/(\s+)/).forEach(part => {
    if (!part) return;
    if (/^\s+$/.test(part)) container.append(part);
    else {
      const span = document.createElement("span");
      span.textContent = part;
      container.append(span);
      words.push({ span, start: position, end: position + part.length });
    }
    position += part.length;
  });
  return { words, restore: () => { container.textContent = original; } };
}

export function stopSpeech() {
  playId++;
  if (audio) { audio.pause(); audio = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (cleanup) cleanup();
  cleanup = null;
  if (activeButton) activeButton.classList.remove("playing");
  activeButton = null;
}

function createHighlighter(button, text, targets) {
  if (settings.help && targets && targets.length) {
    const wrapped = targets.map(wrapWords);
    const spans = wrapped.flatMap(item => item.words.map(word => word.span));
    cleanup = () => wrapped.forEach(item => item.restore());
    return (charIndex) => {
      spans.forEach(span => span.classList.remove("speaking-word"));
      const position = Math.floor((charIndex / Math.max(text.length, 1)) * spans.length);
      const current = spans[Math.min(spans.length - 1, Math.max(0, position))];
      if (current) current.classList.add("speaking-word");
    };
  }
  const target = button && button.previousElementSibling;
  if (!settings.help || !target || target.textContent.trim() !== text.trim()) return null;
  const { words, restore } = wrapWords(target);
  cleanup = restore;
  return (charIndex) => {
    words.forEach(w => w.span.classList.remove("speaking-word"));
    const current = words.find(w => charIndex >= w.start && charIndex < w.end);
    if (current) current.span.classList.add("speaking-word");
  };
}

function speakWithBrowser(text, lang, id, mark, role) {
  if (!("speechSynthesis" in window)) {
    if (id === playId) stopSpeech();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(lang);
  utterance.lang = voice ? voice.lang : lang;
  if (voice) utterance.voice = voice;
  utterance.pitch = role === "student" ? 1.5 : 1.25;
  utterance.rate = settings.rate;
  if (mark) utterance.onboundary = (event) => mark(event.charIndex);
  utterance.onend = utterance.onerror = () => {
    if (id === playId) stopSpeech();
  };
  speechSynthesis.speak(utterance);
}

export function speak(text, button, lang = "ar-EG", role = "mario", targets = null) {
  const wasActive = button && button === activeButton;
  stopSpeech();
  if (wasActive) return true;
  const id = playId;
  activeButton = button;
  if (button) button.classList.add("playing");
  const mark = createHighlighter(button, text, targets);
  let fellBack = false;
  const fallBack = () => {
    if (fellBack || id !== playId) return;
    fellBack = true;
    speakWithBrowser(text, lang, id, mark, role);
  };
  textKey(text).then(key => {
    if (id !== playId) return;
    const clip = new Audio(`audio/${key}.mp3`);
    clip.playbackRate = settings.rate;
    clip.onerror = fallBack;
    clip.onended = () => { if (id === playId) stopSpeech(); };
    if (mark) {
      clip.ontimeupdate = () => {
        if (clip.duration) mark(Math.floor((clip.currentTime / clip.duration) * text.length));
      };
    }
    audio = clip;
    clip.play().catch(fallBack);
  }).catch(fallBack);
  return true;
}
