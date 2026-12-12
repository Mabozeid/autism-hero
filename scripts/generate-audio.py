"""Generate the recorded word audio (public/audio/{ar,en}/<id>.mp3) with Microsoft Edge neural voices.
Needs internet and `pip install edge-tts`. Edit the word list in src/lib/words.ts, then run: npm run audio
Voices: Arabic ar-EG-SalmaNeural (Egyptian), English en-US-JennyNeural. Change them below if you prefer."""
import asyncio, re, sys
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICES = {"ar": "ar-EG-SalmaNeural", "en": "en-US-JennyNeural"}
src = (ROOT / "src/lib/words.ts").read_text(encoding="utf-8")
rows = re.findall(r"\['(\w+)', '[^']*', '([^']*)', '([^']*)'\]", src)

async def one(lang, wid, text):
    out = ROOT / "public/audio" / lang / f"{wid}.mp3"
    if out.exists() and "--force" not in sys.argv:
        return
    await edge_tts.Communicate(text, VOICES[lang], rate="-10%").save(str(out))

async def main():
    sem = asyncio.Semaphore(4)
    async def run(*a):
        async with sem:
            for i in range(3):
                try:
                    return await one(*a)
                except Exception as e:
                    if i == 2: print("FAILED", a, e)
    await asyncio.gather(*[run(l, w, t) for w, ar, en in rows for l, t in (("ar", ar), ("en", en))])
    print("done", len(rows) * 2, "files")

asyncio.run(main())
