"""Generate recorded Egyptian Arabic (boy & girl) and English word audio with Microsoft Edge neural voices.
Needs internet and `pip install edge-tts`.
Run: npm run audio  (or: python scripts/generate-audio.py --force)

Outputs:
  public/audio/ar/boy/<id>.mp3   -> Egyptian Arabic male voice (ar-EG-ShakirNeural)
  public/audio/ar/girl/<id>.mp3  -> Egyptian Arabic female voice (ar-EG-SalmaNeural)
  public/audio/en/<id>.mp3       -> English voice (en-US-JennyNeural)
"""
import asyncio
import re
import sys
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICES = {
    ("ar", "boy"): "ar-EG-ShakirNeural",
    ("ar", "girl"): "ar-EG-SalmaNeural",
    ("en", None): "en-US-JennyNeural",
}

ROW_RE = re.compile(
    r"\[\s*'(\w+)'\s*,\s*'[^']*'\s*,\s*'([^']*)'\s*,\s*'([^']*)'(?:\s*,\s*\{([^}]*)\})?\s*\]"
)
EXTRA_RE = re.compile(r"(\w+)\s*:\s*'([^']*)'")


def parse_words():
    src = (ROOT / "src/lib/words.ts").read_text(encoding="utf-8")
    items = []
    for wid, ar, en, extras_str in ROW_RE.findall(src):
        extras = dict(EXTRA_RE.findall(extras_str or ""))
        boy_ar = extras.get("speakAr") or ar
        girl_ar = extras.get("speakArGirl") or extras.get("arGirl") or boy_ar
        items.append((wid, boy_ar, girl_ar, en))
    return items


async def generate_one(lang: str, gender: str | None, wid: str, text: str, force: bool):
    out_dir = ROOT / "public/audio" / lang / (gender or "")
    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / f"{wid}.mp3"
    if out.exists() and not force:
        return
    voice = VOICES[(lang, gender)]
    await edge_tts.Communicate(text, voice, rate="-8%").save(str(out))


async def main():
    force = "--force" in sys.argv
    items = parse_words()
    if not items:
        raise SystemExit("No words found in src/lib/words.ts")

    tasks = []
    for wid, boy_ar, girl_ar, en in items:
        tasks.append(("ar", "boy", wid, boy_ar))
        tasks.append(("ar", "girl", wid, girl_ar))
        tasks.append(("en", None, wid, en))

    sem = asyncio.Semaphore(4)

    async def run(lang, gender, wid, text):
        async with sem:
            for attempt in range(3):
                try:
                    return await generate_one(lang, gender, wid, text, force)
                except Exception as exc:
                    if attempt == 2:
                        print("FAILED", lang, gender, wid, exc)

    await asyncio.gather(*[run(*t) for t in tasks])
    print(f"Done: {len(tasks)} audio files ({len(items)} words x Egyptian boy/girl + English)")


if __name__ == "__main__":
    asyncio.run(main())
