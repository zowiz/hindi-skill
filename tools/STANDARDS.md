# Finishing standards (Infographic Hindi)

Every video from this plugin ends the same way unless the user asks for something else.

## Voice and timing
- Never edit or re-time the voice. The picture follows the voice.
- **Voiceover file given:** `python -I tools/words.py voice.mp3 work/words.json hi` (default `hi` for Hindi/Hinglish; pass `en`, `auto`, etc. if needed). If the user also gave the script, correct misheard words in `work/words.json` against it (keep the times).
- **Script only (built-in TTS — no external app/website links):** `python tools/tts.py script.txt voice.mp3 --words work/words.json` makes a free Microsoft Edge Hindi neural voice (default `hi-IN-MadhurNeural` male; use `--voice hi-IN-SwaraNeural` for female, `--rate -5%` for slower). It writes the exact word timings, so Whisper isn't needed. Read `voice_spoken.txt` and fix anything TTS would misread (abbreviations, units, URLs), then re-run. Send the mp3 to the user straight away.
- Total frames = round(duration x 30). Everything runs at 30 fps.

## Sound: voice first
- Write the music + SFX cue sheet in `audio/audio.py` (it already has a worked example; keep the synths, rewrite the cues for the new story). It writes `music.wav` and `sfx.wav`.
- Convert the voice first: `ffmpeg -y -i voice.mp3 -ar 48000 -ac 2 audio/voice48.wav`, then inside `audio/`: `python audio.py` and `python mix.py voice48.wav music.wav sfx.wav`.
- `mix.py` sets the music bed at -16 dB under the voice with a dip at 1-4 kHz, ducks it about 5 dB more while the voice talks, keeps SFX at -11 dB with peaks below the voice, and finishes at -14 LUFS with a -1 dBFS limiter. Check the printed levels. If the user says the voice is hard to hear, lower `MUSIC` (0.12) and `DUCK` (-7).
- Lock the picture timing before the sound. Any timing change means re-running audio.py and mix.py.

## Captions
- **9:16 Shorts / Reels:** burn in word-highlight captions only if requested: `python tools/captions.py work/words.json work/captions.ass`, then add `-vf "subtitles=work/captions.ass"` to the final ffmpeg encode (run ffmpeg from the project folder so the relative path works).
- **16:9 long-form:** no burned captions. Make `out/subtitles_hi.srt` with `python -I tools/srt.py work/words.json out/subtitles_hi.srt` for YouTube's CC upload.
- **infographic style:** no burned captions in either format. Animated infographic headlines carry the key words; add captions only when requested.

## Thumbnails: always two
- Make two curiosity thumbnails, A and B, and recommend one. 1080x1920 for Shorts, 1280x720 (or 1920x1080) for long-form.
- Background: a clean off-white infographic frame with a flat vector illustration, a key statistic or a mystery object and generous empty space for text.
- Text: 2-4 huge words in Hindi or punchy Hinglish that open a curiosity gap and don't repeat the title (e.g. `"YEH DAVA / THI?!"` or `"असली वजह / ये थी?!"`). Use near-black text with emerald-green emphasis. Keep text in the top quarter on Shorts and everything important above the bottom 20 % (the Shorts UI covers it).
- Infographic Hindi renders both thumbnails as Remotion `<Still>`s.

## Post text
- Finish with copy-ready Hindi/Hinglish **title + description/caption + hashtags** in chat and in `out/post_text.txt`. No emojis. Long-form also gets chapters (timestamps) in the description.

## Rendering on a home PC
- Render in the foreground and keep the PC awake: a sleeping PC freezes the render. On Windows, tell the user to set Sleep to "Never" while rendering, or ask for keep-awake if the app offers it.
- Send a stills contact sheet before the long render (`python tools/sheet.py <stills_dir> <sheet.jpg>`), then QA the final video with a contact sheet of about 12 frames.
- Keep the previous version as `*_v1.mp4` when re-rendering.

## Content rules
- Stories, characters and shots are original. Never recreate another creator's video, characters or branding.
- No real living people as cartoon characters, no brand logos or mascots.
- If the video presents something as true, check the key facts with a web search and tell the user about anything that's off.
