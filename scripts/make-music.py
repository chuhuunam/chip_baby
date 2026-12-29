#!/usr/bin/env python3
"""
Renders the background music: an original soft music-box lullaby (C major pentatonic), ~69 s, seamless loop.
Composed and synthesised by this script, so it carries no third-party copyright (CC0 / public domain).
  python3 scripts/make-music.py   ->  public/audio/bgm.mp3   (needs numpy and ffmpeg)
"""
import subprocess, pathlib, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 32000
BPM = 84
BEAT = 60 / BPM
BARS = 24                      # 24 bars of 4/4 = ~68 s
LEN = BARS * 4 * BEAT
N = int(LEN * SR)
mix = np.zeros(N + SR * 4)     # extra tail, folded back to the start for a seamless loop

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def bell(m, dur, vol):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    s = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-3 * t) + .12 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-6 * t))
    env = np.minimum(1, t / .004) * np.exp(-2.6 * t)
    return vol * s * env
def put(at_beat, m, dur=2.4, vol=.2):
    i = int(at_beat * BEAT * SR); w = bell(m, dur, vol); mix[i:i + len(w)] += w

# Chord loop (root MIDI): C - Am - F - G, two bars each pass; arpeggio on the beat grid
roots = [48, 45, 53, 55]
chords = {48: [0, 4, 7], 45: [0, 3, 7], 53: [0, 4, 7], 55: [0, 4, 7]}
rng = np.random.default_rng(7)
penta = [72, 74, 76, 79, 81, 84]
melody_cells = [[0, 2, 3, 2], [3, 4, 3, 2], [2, 3, 2, 0], [1, 2, 0, 0], [4, 3, 2, 3], [5, 4, 3, 2], [3, 2, 1, 2], [0, 1, 0, 0]]
for bar in range(BARS):
    r = roots[(bar // 2) % 4]; b0 = bar * 4
    put(b0, r - 12, 3.5, .22)                                   # soft bass
    for k, step in enumerate([0, 1, 2, 1, 0, 1, 2, 1]):         # eighth-note arpeggio
        put(b0 + k * .5, r + 12 + chords[r][step], 1.6, .075)
    if bar % 8 >= 2:                                            # melody enters after 2 bars of each 8
        cell = melody_cells[(bar + (bar // 8)) % len(melody_cells)]
        for k, idx in enumerate(cell):
            if rng.random() < .85: put(b0 + k, penta[idx] - (12 if r == 45 and idx > 3 else 0), 2.0, .16)

mix[:SR * 4] += mix[N:N + SR * 4]       # fold tail into the start => seamless loop
y = mix[:N]
# gentle echo for warmth
d = int(.33 * SR); echo = np.zeros_like(y); echo[d:] = y[:-d] * .28; y = y + echo
y = np.tanh(y * 1.4) * .6
y /= max(1e-6, np.abs(y).max()) / .7
pcm = (y * 32767).astype(np.int16)
tmp = ROOT / "scripts" / "bgm.wav"
with wave.open(str(tmp), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
out = ROOT / "public" / "audio" / "bgm.mp3"; out.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-b:a", "64k", str(out)], check=True)
tmp.unlink(); print("wrote", out, f"{LEN:.0f}s")
