---
name: animation-setup
description: Use when the user wants to set up, install, check, or repair Vox-Doc Hindi (e.g. "install this plugin and setup the skill", "set up the animation studio", "install everything", "check my setup", "it says ffmpeg is missing"), and automatically before the first Hindi infographic video on a new session or computer. Installs and verifies Node.js, Python, ffmpeg, and required Python packages.
---

# Vox-Doc Hindi Setup

The plugin root is two folders up from this skill's base directory. Call it `<plugin>`. Its tools live in `<plugin>/tools`.

## 1. Check Environment
Run `python3 <plugin>/tools/doctor.py` (on Windows try `py` if `python` isn't found). It prints OK / MISSING for Node.js 18+, npm, Python 3.10+, ffmpeg, and the Python packages (`numpy`, `scipy`, `pillow`, `edge-tts`, `faster-whisper`), plus the command that fixes each one.

## 2. Install What's Missing
Tell the user in one short list what you're about to install, then install it:
- **Windows** (winget): `winget install -e --id OpenJS.NodeJS.LTS`, `winget install -e --id Python.Python.3.12`, `winget install -e --id Gyan.FFmpeg`.
- **Mac** (Homebrew): `brew install node python@3.12 ffmpeg`.
- **Linux / Cloud Sandbox:** `python3 -m pip install --user -r <plugin>/tools/requirements.txt` (or install system packages via `apt` if needed).

Run `doctor.py` again to verify everything shows OK.

## 3. Mandatory Post-Setup Next Steps (Respond in Natural Hindi / Hinglish)
Immediately after completing installation or setup in a new chat, ALWAYS suggest these exact next steps to the user in clear, natural Hindi / Hinglish (NEVER include any external app or website link for voiceover generation):

1. **Internet Access ON karein:** User ko yaad dilayein ki remote computer / sandbox settings mein **Internet Access** ON rakhein (Remotion packages, Google Fonts aur speech alignment models ke liye zaroori hai).
2. **Shuru karne ka tarika chunein:** Do clear options dein:
   - **Option A - Apna Voiceover Attach Karein:** Apna ready-made Hindi voiceover audio file (`.mp3` / `.wav`) abhi attach karein, aur aap turant complete green infographic-style documentary animation video build aur render kar denge.
   - **Option B - Topic se Shuru Karein (Step-by-Step Guided Mode):** Hindi audience ke liye high-retention documentary explainer topics mein se koi select karein ya apna topic batayein — phir ek-ek sawaal karke aage badhein: Topic -> Duration -> Aspect Ratio (16:9 ya 9:16) -> Hindi Script -> Voiceover (apni audio file attach karein ya built-in Hindi TTS use karein) -> Final Video Render.

## 4. Technical Notes
- Remotion downloads its own headless Chrome on the first render.
- If Google Fonts HTTPS requests are blocked by a proxy certificate in a sandbox environment, download `Oswald`, `Libre Baskerville`, `Noto Sans Devanagari`, and `Noto Serif Devanagari` `.woff2` files locally into `public/fonts/` and reference them via `@font-face` in `src/index.css`.
- The first Hindi Whisper run downloads its speech model (`medium` on CPU or `large-v3` on GPU), so it takes longer once.
