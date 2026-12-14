---
name: vox-style-animation
description: Vox-Doc Hindi (Vox-Style Documentary Animation for Hindi Audience). Use when the user wants a "Vox style animation", "Vox-Doc", "Vox-style Hindi explainer", "paper collage", "cut-out explainer", or "Hindi documentary explainer" from a voiceover, a script, or a topic/idea. Guides the user step-by-step in Hindi/Hinglish (Topic -> Duration -> Aspect Ratio -> Hindi Script -> Voiceover -> Render) and builds a Remotion video on textured paper with cut-out art, tape, film grain, hand-drawn arrows and circles, highlighter marks, slamming headlines timed to every word, music, SFX, two thumbnails, and Hindi/Hinglish post text in 9:16 or 16:9.
---

# Vox-Doc Hindi (Vox-Style Documentary Animation)

The visual look stays 100% authentic **Vox style**: warm textured paper, cut-out pictures with a white border and drop shadow, masking tape, graph-paper panels, film grain, a slow camera drift, big slamming bold headlines (`Oswald` + `Noto Sans Devanagari`) that slam in on their word with a yellow `#FFD400` highlighter swipe, hand-drawn red arrows and circles that draw themselves on, small editorial serif/typewriter tags (`Libre Baskerville` + `Noto Serif Devanagari`), and maps. No burned-in captions: the headlines carry the words.

The audience, storytelling, script, voiceover, on-screen headlines, thumbnails, and YouTube post text are tailored specifically for a **Hindi / Indian documentary audience** (natural, conversational Hindi / Hinglish — crisp, curious, zero robotic textbook phrasing).

The plugin root is two folders up from this skill's base directory. Call it `<plugin>`. The kit is `<plugin>/skills/vox-style-animation/kit` (read-only). The finishing rules are in `<plugin>/tools/STANDARDS.md`: **read it before step 2**.

Always present the guided workflow, questions, and prompts in clear, natural **Hindi / Hinglish** (matching the user's preferred script — Roman Hinglish or Devanagari Hindi).

## 0. Post-Setup & Guided Step-by-Step Intake (Ask One Question at a Time)

### When Setup Just Finished (or User Starts Without a Voiceover)
1. **Settings Check:** User ko yaad dilayein ki remote computer / sandbox settings mein **Internet Access ON** rakhein taaki packages, fonts aur rendering tools smoothly kaam karein.
2. **Choose Starting Mode:** Do clear options dein:
   - **Apna ready-made Hindi voiceover attach karein** (`.mp3` / `.wav`) — aur seedha complete Vox-style documentary animation video build aur render karein (sirf 16:9 ya 9:16 poochein agar bataya na gaya ho, ya turant render bolne par 9:16 default rakhein).
   - **Kisi documentary topic se shuru karein** (neeche diya gaya step-by-step guided flow).

### Guided Flow (Yeh sawaal EK-EK KARKE poochein — har sawaal ke baad user ke reply ka intezaar karein)

- **Step 0A — Question 1: Documentary Topic (Hindi Audience ke liye)**
  - 8 se 10 compelling, high-retention Vox-style documentary explainer topics suggest karein jo Hindi / Indian aur global-curiosity audience ko turant hook karein (jaise surprising "Kyun...?" ya "Kaise...?" stories: Indian history, science, economy, geopolitics, infrastructure, space/ISRO, business, aur everyday design mysteries — e.g. UPI ne duniya ko kaise badla, airplane ki khidkiyan gol kyun hoti hain, Indian railways ka gauge mystery, Himalayan roads baar-baar kyun toot'ti hain, ISRO itne kam budget mein missions kaise karta hai, etc.) AUR user ko invite karein ki woh inmein se koi topic chunein ya apna khud ka topic batayein.
  - Ruk jayein aur user ke topic choice ka intezaar karein.

- **Step 0B — Question 2: Video Duration**
  - Poochein ki video kitni lambi honi chahiye aur options clear list karein:
    - **60 seconds (1 minute)** *(Browser sessions ke liye recommended)*
    - **2 minutes**
    - **3 minutes**
    - **Custom duration (maximum 10 minutes tak)** (jaise 5 min, 7 min, max 10 min)
  - **Mandatory Warning Note (Question 2 ke saath hamesha include karein):**
    > Note: Ek **60-second video ko render hone mein lagbhag 10 se 15 minute** lagte hain. Browser session mein zyada lambi duration ki videos banana recommended nahi hai, kyunki unmein kaafi zyada time lagta hai aur render time-out ya fail ho sakta hai.
  - Ruk jayein aur user ke duration choice ka intezaar karein.

- **Step 0C — Question 3: Aspect Ratio / Format**
  - Poochein ki kaunsa format chahiye:
    - **16:9 (Horizontal / Landscape)** — YouTube long-form documentaries ke liye best
    - **9:16 (Vertical / Portrait)** — YouTube Shorts aur Instagram Reels ke liye best
  - Ruk jayein aur user ke aspect ratio choice ka intezaar karein.

- **Step 0D — Hindi Vox-Style Script Creation**
  - Chune gaye **topic**, **duration** (~135–155 Hindi words per minute), aur **aspect ratio** ke hisab se ek sharp, high-retention **Vox-style Hindi documentary script** likhein.
  - **Language & Tone:** Natural, conversational Hindi (Devanagari script mein taaki TTS aur Whisper alignment bilkul accurate ho) — aam bolchal ke English words (jaise "design", "pressure", "system", "budget", "data") ko naturally Hindi flow mein use karein (bilkul top Hindi Vox-style explainers ki tarah, bina bhaari ya robotic shuddh Hindi ke).
  - **Vox Narrative Structure:** Hook paradox (pehle 3–5 second mein curiosity) -> date aur place ke saath context -> core tension ya mystery -> asli scientific/historical/economic reason ka reveal -> usse kya badla -> ek sharp, yaadgar closing line.
  - Poori ready-to-record script user ko clearly present karein.

- **Step 0E — Voiceover Step (NO External App or Website Links)**
  - **STRICT RULE:** Voiceover generate karne ke liye **kabhi bhi kisi external website, third-party app, ya referral link ka naam ya URL mat dein**.
  - Script present karne ke turant baad user ko sirf yeh do clean options dein:
    1. **Apni khud ki voiceover audio file attach karein:** User apna khud ka record kiya hua ya ready-made `.mp3` / `.wav` voiceover isi chat mein upload/attach kar sakte hain, aur aap turant video production shuru kar denge.
    2. **Yahin built-in Hindi TTS se voiceover generate karein:** Built-in `tools/tts.py` (default `hi-IN-MadhurNeural` male voice ya `hi-IN-SwaraNeural` female voice) se script ka Hindi voiceover yahin automatically generate karke seedha rendering par badh jayein.
  - Ruk jayein aur user ke reply ka intezaar karein (ya to audio file attach karein ya built-in Hindi TTS confirm karein).

- **Step 0F — Automatic Video Production**
  - Jaise hi user apni voiceover file attach karein (ya built-in Hindi TTS confirm karein), bina kisi extra sawaal ke seedha Steps 1–6 execute karein user ke chune gaye aspect ratio (16:9 ya 9:16) mein.

## 1. Project Setup
1. `python3 <plugin>/tools/new_project.py vox <project>` (folder named after the title).
2. Inside it: `npm install` (Remotion downloads its own headless Chrome on the first render). If Node, Python, or ffmpeg are missing, run `animation-setup` first.
3. Put the voice at `<project>/voice.mp3`, and the script (if any) at `<project>/script.txt`.
4. If Google Fonts HTTPS requests fail in a proxied sandbox, download `Oswald`, `Libre Baskerville`, `Noto Sans Devanagari`, and `Noto Serif Devanagari` `.woff2` files into `public/fonts/` and load them via local `@font-face` in `src/index.css`.

## 2. Voice + Word Timings
Follow `tools/STANDARDS.md` ("Voice and timing") -> `voice.mp3` + `work/words.json` (default language `hi` for Hindi/Hinglish voiceovers, or built-in `tools/tts.py` with `hi-IN-MadhurNeural` / `hi-IN-SwaraNeural`).

## 3. Study the Example Kit
The kit includes a complete 60 s example (`src/window/`):
- `src/window/ui.tsx`: `PaperBG`, `PaperOverlay`, `Defs` (`#cut`, `#cutx`, `#tex`, `#shadow`), `CutOut` (+ `tape`), `Tape`, `Grid`, `GridFull`, `Hi`, `Slam`, `Tag`, `Draw`, `loopPath`, `Arrow`, `Scene`, `ramp`, `pop`, `useT(s)`, `LookCtx` (`rich: true`, `wide: true` for 16:9). Includes `OSWALD` (with `Noto Sans Devanagari` fallback) and `SERIF` (with `Noto Serif Devanagari` fallback) so both Devanagari Hindi and Latin/numbers look crisp and authentic Vox-style.
- `src/window/scenes.tsx`: scenes timed to exact seconds from `words.json`.
- `src/window/art.tsx` & `src/window/map.ts`: custom SVG drawings and d3-geo maps.
- `src/window/WindowShort.tsx` & `src/window/wide.tsx`: 9:16 and 16:9 layouts + thumbnails.

## 4. Build the New Video (Vox Style + Hindi Audience)
1. Copy `src/window` to `src/<slug>` (keep `ui.tsx` as is, using local fonts if needed). Rewrite `scenes.tsx` (one scene per sentence or idea, 2–9 s each), `art.tsx` (original SVG drawings), the `SCENES` table, `DURATION` (= voice length rounded up), and two curiosity thumbnails. Register the composition and stills in `src/Root.tsx`. Use `BASE_LOOK` with `rich: true` (and `wide: true` for 16:9).
2. **Vox Visual Grammar:** Every sentence gets a distinct visual idea: a cut-out object with masking tape, a self-drawing red-marker diagram, a map with a highlighted location, a tally/counter, a newspaper/document clipping with a yellow highlighted line, a clean chart, or a before/after comparison.
3. **On-Screen Headlines & Labels:** Keep headlines punchy and short (2–5 words per slam) in crisp Devanagari Hindi or clean Hinglish (matching the script's vibe), paired with big bold numbers/dates (`1954`, `₹450 Cr`, `3x`) in `OSWALD`. Note: for Devanagari headlines, keep `lineHeight: 1.15–1.2` so matras (vowel marks) never clip vertically.
4. **Layout rules:** For 9:16, keep key art between `y: 140` and `1330`, split long headlines so they never overflow 1080 px, and keep thumbnail text in the top quarter. For 16:9, use `wide: true` paper (`1920x1080`) with split layouts and `1280x720` thumbnails.
5. **QA Stills:** Render QA stills with `node qa.mjs <CompId> work/qa ...` and build a contact sheet with `python3 tools/sheet.py work/qa work/sheet.jpg`. Inspect visually and fix any overlap, Devanagari matra clipping, or off-frame elements before rendering the full video.

## 5. Sound Design & Mix
Follow `tools/STANDARDS.md` ("Sound"): rewrite `audio/audio.py` cues to match every scene transition, headline slam, marker draw, highlighter swipe, and reveal, then run `audio/audio.py` and `audio/mix.py voice48.wav music.wav sfx.wav` (-14 LUFS target, voice-first ducking).

## 6. Render + Finish
1. Render silent video matching available CPU cores: `npx remotion render <CompId> work/video_silent.mp4 --muted --crf=16`.
2. Mux with mixed audio (no burned captions for Vox style):
   `ffmpeg -y -i work/video_silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/<Title>.mp4`
3. Render both thumbnails: `npx remotion still <ThumbA> out/thumbnail_A.jpg` and `npx remotion still <ThumbB> out/thumbnail_B.jpg`.
4. Build a final QA contact sheet from the muxed MP4, write copy-ready Hindi/Hinglish post text (`out/post_text.txt` — YouTube title, description with chapters for 16:9, and hashtags, no emojis), and deliver the MP4, both thumbnails (with your recommendation), and post text.
