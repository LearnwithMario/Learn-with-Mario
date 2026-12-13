import asyncio, glob, json, math, os, re, shutil, subprocess, sys

subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--upgrade", "edge-tts", "nest_asyncio"], check=False)

import edge_tts
import nest_asyncio
import numpy as np

try:
    from google.colab import files
except ImportError:
    files = None

VOICES = {
    "mario": {"ar": "ar-EG-ShakirNeural", "en": "en-US-AnaNeural", "pitch": "+0Hz"},
    "student": {"ar": "ar-SA-HamedNeural", "en": "en-US-GuyNeural", "pitch": "+25Hz"},
}
OUTPUT_DIR = "audio"
PARALLEL_TEXTS = 6
PARALLEL_REQUESTS = 8
SAMPLE_RATE = 24000
SILENCE_DB = -50
TARGET_DB = -20
SPEAKER_GAP_MS = 350
SENTENCE_GAP_MS = 300
COMMA_GAP_MS = 140
RUN_GAP_MS = 50
TA_MARBUTA = "sukun"
last_error = [""]
request_gate = None


def load_texts():
    if files is not None:
        print("Choose the unit texts file (for example unit1-texts.json)")
        uploaded = files.upload()
        if not uploaded:
            raise SystemExit("No file was uploaded. Run the cell again and choose the unit texts file.")
        source_name, raw = next(iter(uploaded.items()))
    else:
        source_name = sorted(glob.glob("*texts*.json"))[0]
        with open(source_name, "rb") as handle:
            raw = handle.read()
    data = json.loads(raw.decode("utf-8"))
    unit = re.split(r"[-_ (]?texts", source_name)[0] or "audio"
    return {name: (item if isinstance(item, dict) else {"text": item, "role": "mario"}) for name, item in data.items()}, unit


def clean(text):
    return re.sub(r"[^\w\s.,!?؟،:;'’\"()\-+=/\u0600-\u06FF]", " ", text)


def smooth_conjunctions(text):
    text = re.sub(r"(?<=[A-Za-z])\s+و\s+(?=[A-Za-z])", ", ", text)
    text = re.sub(r"(?<=[A-Za-z])\s+أو\s+(?=[A-Za-z])", " or ", text)
    text = re.sub(r"\s+و(?=[A-Za-z])", ", ", text)
    return text


HARD_WORDS = {
    "ماريو": "مَارِيُو", "أهلا": "أَهْلًا", "يعني": "يَعْنِي", "تعني": "تَعْنِي", "فتعني": "فَتَعْنِي",
    "معناها": "مَعْنَاهَا", "ومعناها": "وَمَعْنَاهَا", "بمعنى": "بِمَعْنَى", "المعنى": "المَعْنَى",
    "الفعل": "الفِعْل", "فعل": "فِعْل", "الأفعال": "الأَفْعَال", "للفعل": "لِلْفِعْل", "فعلا": "فِعْلًا",
    "الفاعل": "الفَاعِل", "فاعل": "فَاعِل", "فاعلا": "فَاعِلًا",
    "مفعول": "مَفْعُول", "المفعول": "المَفْعُول", "مفعولا": "مَفْعُولًا",
    "جملة": "جُمْلَة", "الجملة": "الجُمْلَة", "جملتين": "جُمْلَتَيْن", "الجمل": "الجُمَل",
    "حرف": "حَرْف", "جر": "جَرّ", "الجر": "الجَرّ",
    "اسم": "اِسْم", "الاسم": "الاِسْم", "اسما": "اِسْمًا",
    "الأصلي": "الأَصْلِي", "الأصلية": "الأَصْلِيَّة", "أصلي": "أَصْلِي",
    "المضارع": "المُضَارِع", "الماضي": "المَاضِي", "ماض": "مَاضٍ", "البسيط": "البَسِيط", "بسيط": "بَسِيط",
    "الصيغة": "الصِّيغَة", "صيغة": "صِيغَة", "التصريف": "التَّصْرِيف", "التام": "التَّامّ",
    "للمجهول": "لِلْمَجْهُول", "للمعلوم": "لِلْمَعْلُوم", "المبني": "المَبْنِي", "مبنية": "مَبْنِيَّة",
    "نستخدم": "نَسْتَخْدِم", "نستخدمها": "نَسْتَخْدِمُهَا", "استخدام": "اِسْتِخْدَام",
    "نضع": "نَضَع", "نحذف": "نَحْذِف", "حذف": "حَذْف", "يأتي": "يَأْتِي", "تأتي": "تَأْتِي",
    "بعدها": "بَعْدَهَا", "قبلها": "قَبْلَهَا", "بعده": "بَعْدَهُ", "يسبق": "يَسْبِق",
    "الضمير": "الضَّمِير", "ضمير": "ضَمِير", "الوصل": "الوَصْل", "المشترك": "المُشْتَرَك",
    "الأولى": "الأُولَى", "الثانية": "الثَّانِيَة", "الثالثة": "الثَّالِثَة", "الثاني": "الثَّانِي", "الثالث": "الثَّالِث", "الأول": "الأَوَّل",
    "العاقل": "العَاقِل", "الحالة": "الحَالَة", "الأمر": "الأَمْر",
    "الفكرة": "الفِكْرَة", "فكروا": "فَكِّرُوا", "سأفكر": "سَأُفَكِّر", "مغر": "مُغْرٍ",
    "الإجابة": "الإِجَابَة", "إجابة": "إِجَابَة", "الصحيحة": "الصَّحِيحَة", "صحيحة": "صَحِيحَة", "خاطئة": "خَاطِئَة", "خطأ": "خَطَأ",
    "السؤال": "السُّؤَال", "سؤال": "سُؤَال", "الفراغ": "الفَرَاغ", "الفاصلة": "الفَاصِلَة", "فاصلة": "فَاصِلَة",
    "الشرط": "الشَّرْط", "النتيجة": "النَّتِيجَة", "الدرس": "الدَّرْس", "المكان": "المَكَان", "مكان": "مَكَان",
    "الوقت": "الوَقْت", "المدة": "المُدَّة", "الحدث": "الحَدَث", "حدث": "حَدَث", "يحدث": "يَحْدُث",
    "يقع": "يَقَع", "وقع": "وَقَع", "نختار": "نَخْتَار", "أختار": "أَخْتَار", "جاء": "جَاءَ", "جاءت": "جَاءَتْ",
    "كلمة": "كَلِمَة", "الكلمات": "الكَلِمَات", "تدل": "تَدُلّ", "رغم": "رَغْم", "عبارة": "عِبَارَة",
    "الإنجليزية": "الإِنْجِلِيزِيَّة", "الطالب": "الطَّالِب", "الطلاب": "الطُّلَّاب", "التباين": "التَّبَايُن"
}
PREFIX_MARKS = {"و": "وَ", "ف": "فَ", "ب": "بِ", "ل": "لِ"}


def pronounce_word(word):
    if word in HARD_WORDS:
        return HARD_WORDS[word]
    if word[:1] in PREFIX_MARKS and word[1:] in HARD_WORDS:
        return PREFIX_MARKS[word[:1]] + HARD_WORDS[word[1:]]
    return word


def apply_pronunciation(text):
    def convert(match):
        spoken = pronounce_word(match.group(0))
        following = text[match.end():match.end() + 1]
        if TA_MARBUTA != "off" and spoken.endswith("ة") and not ("\u064B" <= following <= "\u0652"):
            spoken = spoken[:-1] + "ه" if TA_MARBUTA == "ha" else spoken + "\u0652"
        return spoken
    return re.sub(r"[\u0621-\u064A]+", convert, text)


def split_runs(text):
    runs = []
    for part in re.findall(r"[\u0600-\u06FF]+|[A-Za-z]+|[^\u0600-\u06FFA-Za-z]+", text):
        kind = "ar" if re.match(r"[\u0600-\u06FF]", part) else "en" if re.match(r"[A-Za-z]", part) else None
        if kind is None:
            if runs:
                runs[-1][1] += part
        elif runs and runs[-1][0] == kind:
            runs[-1][1] += part
        else:
            runs.append([kind, part])
    return runs


def pause_after(run_text):
    if re.search(r"[.!?؟:؛;\n]\s*$", run_text):
        return SENTENCE_GAP_MS
    if re.search(r"[,،]\s*$", run_text):
        return COMMA_GAP_MS
    return RUN_GAP_MS


def decode(data):
    result = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "s16le", "-ac", "1", "-ar", str(SAMPLE_RATE), "pipe:1"],
        input=data, capture_output=True, check=True)
    return np.frombuffer(result.stdout, dtype=np.int16).astype(np.float32)


def trim(samples):
    loud = np.flatnonzero(np.abs(samples) > 32768 * (10 ** (SILENCE_DB / 20)))
    if loud.size == 0:
        return samples[:0]
    margin = int(SAMPLE_RATE * 0.02)
    return samples[max(0, loud[0] - margin): loud[-1] + margin]


def level(samples):
    rms = math.sqrt(float(np.mean(samples ** 2))) if samples.size else 0
    if rms < 1:
        return samples
    return np.clip(samples * (32768 * 10 ** (TARGET_DB / 20) / rms), -32768, 32767)


def encode(samples):
    result = subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "s16le", "-ar", str(SAMPLE_RATE), "-ac", "1", "-i", "pipe:0", "-b:a", "64k", "-f", "mp3", "pipe:1"],
        input=samples.astype(np.int16).tobytes(), capture_output=True, check=True)
    return result.stdout


def join_pieces(pieces):
    try:
        parts = []
        previous_role, previous_pause = None, 0
        for role, data, pause in pieces:
            samples = level(trim(decode(data)))
            if not samples.size:
                continue
            if parts:
                gap = max(previous_pause, SPEAKER_GAP_MS if role != previous_role else 0)
                parts.append(np.zeros(int(SAMPLE_RATE * gap / 1000), dtype=np.float32))
            parts.append(samples)
            previous_role, previous_pause = role, pause
        return encode(np.concatenate(parts)) if parts else b""
    except Exception as error:
        last_error[0] = f"Silence trimming failed ({error}); plain joining was used."
        return b"".join(data for _, data, _ in pieces)


async def synthesize(text, voice, pitch="+0Hz"):
    for attempt in range(4):
        try:
            async with request_gate:
                data = bytearray()
                async for chunk in edge_tts.Communicate(text, voice, pitch=pitch).stream():
                    if chunk["type"] == "audio":
                        data += chunk["data"]
            if data:
                return bytes(data)
        except Exception as error:
            last_error[0] = f"{type(error).__name__}: {error}"
        await asyncio.sleep(2 * (attempt + 1))
    return b""


async def synthesize_run(role, kind, run):
    setting = VOICES[role]
    data = await synthesize(run, setting["ar" if kind == "ar" else "en"], setting["pitch"])
    if not data and role != "mario":
        backup = VOICES["mario"]
        data = await synthesize(run, backup["ar" if kind == "ar" else "en"], backup["pitch"])
    return data


async def render(item):
    segments = item.get("segments") or [{"role": item.get("role", "mario"), "text": item["text"]}]
    pieces = []
    for segment in segments:
        role = segment["role"]
        text = apply_pronunciation(smooth_conjunctions(clean(segment["text"])))
        runs = [run for run in split_runs(text) if re.search(r"\w", run[1])]
        results = await asyncio.gather(*(synthesize_run(role, kind, run) for kind, run in runs))
        if not all(results):
            return b""
        for (kind, run), data in zip(runs, results):
            if data:
                pieces.append((role, data, pause_after(run)))
    return await asyncio.to_thread(join_pieces, pieces) if pieces else b""


async def build(name, item, gate, counter, total):
    target = f"{OUTPUT_DIR}/{name}.mp3"
    async with gate:
        if not os.path.exists(target):
            data = await render(item)
            if data:
                with open(target, "wb") as handle:
                    handle.write(data)
        counter[0] += 1
        if counter[0] % 10 == 0 or counter[0] == total:
            print(f"{counter[0]} / {total}")


async def main(texts):
    global request_gate
    request_gate = asyncio.Semaphore(PARALLEL_REQUESTS)
    gate = asyncio.Semaphore(PARALLEL_TEXTS)
    counter = [0]
    await asyncio.gather(*(build(name, item, gate, counter, len(texts)) for name, item in texts.items()))


texts, unit = load_texts()
OUTPUT_DIR = f"{unit}-audio"
os.makedirs(OUTPUT_DIR, exist_ok=True)
nest_asyncio.apply()
asyncio.get_event_loop().run_until_complete(main(texts))

missing = [name for name in texts if not os.path.exists(f"{OUTPUT_DIR}/{name}.mp3")]
made = len(texts) - len(missing)
print(f"Created {made} of {len(texts)} audio files")
if missing:
    print(f"{len(missing)} files are missing. Run this cell again with the same texts file to create only the missing ones.")
    print("Last error:", last_error[0] or "none recorded")
elif last_error[0]:
    print("Note:", last_error[0])
if made:
    shutil.make_archive(OUTPUT_DIR, "zip", OUTPUT_DIR)
    if files is not None:
        files.download(f"{OUTPUT_DIR}.zip")
    else:
        print(f"Saved {OUTPUT_DIR}.zip in the current folder")
