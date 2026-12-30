#!/usr/bin/env python3
"""
Generate the app's voice mp3 files with Piper (free, offline).

  pip install piper-tts
  npm run voice:lines          # writes scripts/lines.json (every sentence the app speaks)
  python3 scripts/make-voice.py

Output: public/audio/vi/<id>.mp3 and public/audio/en/<id>.mp3, where <id> is the FNV-1a hash of the
sentence (same function as voiceId() in src/lib/voice.ts). Existing files are skipped, so you can re-run
after adding new sentences. Needs ffmpeg on PATH.

Voices (download once, ~60 MB each, from huggingface.co/rhasspy/piper-voices):
  vi_VN-vais1000-medium   Vietnamese
  en_US-amy-medium        English
Before publishing the app, read each voice's MODEL_CARD / dataset licence and make sure it fits your use.
Change VOICES below to try other voices (list: python3 -m piper.download_voices).
"""
import json, os, subprocess, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICES = {"vi": "vi_VN-vais1000-medium", "en": "en_US-amy-medium"}
VOICE_DIR = ROOT / "scripts" / "voices"
SLOW = "1.15"
# Vietnamese one-syllable words spoken alone come out clipped and unclear (the model renders them in ~0.2 s).
# We never synthesize them alone: they are spoken inside a short natural phrase (measured clearer with speech recognition).
NUM_VI = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai", "mười ba", "mười bốn",
          "mười lăm", "mười sáu", "mười bảy", "mười tám", "mười chín", "hai mươi"]
ANIMALS = ["chó", "mèo", "gà", "vịt", "bò", "lợn", "voi", "sư tử", "ếch", "cá"]
FEELINGS = ["vui", "buồn", "giận", "sợ", "buồn ngủ", "ngạc nhiên"]
SHAPES = ["tròn", "vuông", "tam giác", "chữ nhật", "ngôi sao", "trái tim"]
ADJ = {"to": "Cái này to", "nhỏ": "Cái này nhỏ", "dài": "Cái này dài", "ngắn": "Cái này ngắn", "nhiều": "Bên này nhiều", "ít": "Bên này ít"}


def spoken_vi(text: str) -> str:
    """What the voice actually says for a Vietnamese on-screen text (the file name still uses the on-screen text)."""
    if text in NUM_VI: return f"Đây là số {text}."
    if text in ANIMALS: return f"Đây là con {text}."
    if text in FEELINGS: return f"Bé đang cảm thấy {text}."
    if text in SHAPES: return f"Đây là hình {text}." if text != "ngôi sao" and text != "trái tim" else f"Đây là {text}."
    if text in ADJ: return ADJ[text] + "."
    return text


def fnv(text: str) -> str:
    h = 0x811C9DC5
    for b in text.strip().encode("utf-8"):
        h = ((h ^ b) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def ensure_voice(name: str) -> pathlib.Path:
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    model = VOICE_DIR / f"{name}.onnx"
    if not model.exists():
        subprocess.run([sys.executable, "-m", "piper.download_voices", name, "--download-dir", str(VOICE_DIR)], check=True)
    return model


def synth(model: pathlib.Path, text: str, mp3: pathlib.Path):
    slow = SLOW
    if "vi_VN" in model.name:
        phrase = spoken_vi(text)
        if phrase != text: slow = "1.3"
        text = phrase
    wav = mp3.with_suffix(".wav")
    if os.environ.get("VOICE_ENGINE") == "test":  # pipeline check without a voice model
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "sine=frequency=440:duration=0.3", str(wav)], check=True)
    else:
        subprocess.run([sys.executable, "-m", "piper", "-m", str(model), "-f", str(wav), "--length-scale", slow], input=text.encode("utf-8"), check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-ar", "22050", "-b:a", "56k", str(mp3)], check=True)
    wav.unlink()


def main():
    lines = json.loads((ROOT / "scripts" / "lines.json").read_text(encoding="utf-8"))
    for lang, name in VOICES.items():
        model = VOICE_DIR / f"{name}.onnx" if os.environ.get("VOICE_ENGINE") == "test" else ensure_voice(name)
        out = ROOT / "public" / "audio" / lang
        out.mkdir(parents=True, exist_ok=True)
        todo = {fnv(l[lang]): l[lang] for l in lines}
        done = 0
        for i, text in todo.items():
            mp3 = out / f"{i}.mp3"
            if mp3.exists():
                continue
            synth(model, text, mp3)
            done += 1
            print(f"[{lang}] {text}")
        print(f"{lang}: {done} new, {len(todo)} total")


if __name__ == "__main__":
    main()
