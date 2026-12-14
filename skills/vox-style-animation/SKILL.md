---
name: vox-style-animation
description: Infographic Hindi (clean infographic animation for a Hindi audience). Use when the user wants an infographic-style Hindi explainer or documentary from a voiceover, script, or topic/idea. Guides the user step-by-step in Hindi/Hinglish (Topic -> Duration -> Aspect Ratio -> Hindi Script -> Voiceover -> Render) and builds a Remotion video with a clean off-white canvas, emerald/deep-green/black palette, rounded information cards, flat vector illustrations, animated charts, counters, timelines, icons, maps, music, SFX, two thumbnails, and Hindi/Hinglish post text in 9:16 or 16:9.
---

# Infographic Hindi (Green Infographic Animation)

The visual identity follows the green finance infographic reference: clean warm off-white (`#F5F5F3`) background, emerald green (`#20A176`), deep green (`#155B47`), near-black (`#171717`), and restrained light grey (`#E9E9E7`). Use bold, highly legible Hindi typography; rounded green title bars and information cards; flat vector icons and illustrations; clear charts, timelines, comparison panels, maps, counters, percentage symbols and rupee values. Keep layouts spacious, aligned and information-first. Use subtle paper texture only if it does not reduce clarity. Do not use masking tape, torn-paper cut-outs, film grain, graph-paper grids, red marker annotations, yellow highlighter swipes, collage rotations, or the old Vox paper-collage look. Animate elements with clean slide/fade/scale entrances, number count-ups, chart growth, line drawing, icon motion and smooth transitions. Use green arrows and connectors. No clutter and no decorative motion without informational purpose.

The audience, storytelling, script, voiceover, on-screen headlines, thumbnails, and YouTube post text are tailored specifically for a **Hindi / Indian documentary audience** (natural, conversational Hindi / Hinglish — crisp, curious, zero robotic textbook phrasing).

The plugin root is two folders up from this skill's base directory. Call it `<plugin>`. The kit is `<plugin>/skills/vox-style-animation/kit` (read-only). The finishing rules are in `<plugin>/tools/STANDARDS.md`: **read it before step 2**.

Always present the guided workflow, questions, and prompts in clear, natural **Hindi / Hinglish** (matching the user's preferred script — Roman Hinglish or Devanagari Hindi).

## 0. Post-Setup & Guided Step-by-Step Intake (Ask One Question at a Time)

### When Setup Just Finished (or User Starts Without a Voiceover)
1. **Settings Check:** User ko yaad dilayein ki remote computer / sandbox settings mein **Internet Access ON** rakhein taaki packages, fonts aur rendering tools smoothly kaam karein.
2. **Choose Starting Mode:** Do clear options dein:
   - **Apna ready-made Hindi voiceover attach karein** (`.mp3` / `.wav`) — aur seedha complete infographic-style documentary animation video build aur render karein (sirf 16:9 ya 9:16 poochein agar bataya na gaya ho, ya turant render bolne par 9:16 default rakhein).
   - **Kisi documentary topic se shuru karein** (neeche diya gaya step-by-step guided flow).

### Guided Flow (Yeh sawaal EK-EK KARKE poochein — har sawaal ke baad user ke reply ka intezaar karein)

- **Step 0A — Question 1: Documentary Topic (Hindi Audience ke liye)**
  - 8 se 10 compelling, high-retention high-retention infographic documentary explainer topics suggest karein jo Hindi / Indian aur global-curiosity audience ko turant hook karein (jaise surprising "Kyun...?" ya "Kaise...?" stories: Indian history, science, economy, geopolitics, infrastructure, space/ISRO, business, aur everyday design mysteries — e.g. UPI ne duniya ko kaise badla, airplane ki khidkiyan gol kyun hoti hain, Indian railways ka gauge mystery, Himalayan roads baar-baar kyun toot'ti hain, ISRO itne kam budget mein missions kaise karta hai, etc.) AUR user ko invite karein ki woh inmein se koi topic chunein ya apna khud ka topic batayein.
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

- **Step 0D — Hindi Infographic Script Creation**
  - Chune gaye **topic**, **duration** (~135–155 Hindi words per minute), aur **aspect ratio** ke hisab se ek sharp, high-retention **high-retention Hindi documentary script** likhein.
  - **Language & Tone:** Natural, conversational Hindi (Devanagari script mein taaki TTS aur Whisper alignment bilkul accurate ho) — aam bolchal ke English words (jaise "design", "pressure", "system", "budget", "data") ko naturally Hindi flow mein use karein (bilkul top Hindi explainer videos ki tarah, bina bhaari ya robotic shuddh Hindi ke).
  - **Infographic Explainer Narrative Structure:** Hook paradox (pehle 3–5 second mein curiosity) -> date aur place ke saath context -> core tension ya mystery -> asli scientific/historical/economic reason ka reveal -> usse kya badla -> ek sharp, yaadgar closing line.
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
- `src/window/ui.tsx`: `PaperBG`, `PaperOverlay`, `Defs` (`#cut`, `#cutx`, `#tex`, `#shadow`), `CutOut` (+ `tape`), `Tape`, `Grid`, `GridFull`, `Hi`, `Slam`, `Tag`, `Draw`, `loopPath`, `Arrow`, `Scene`, `ramp`, `pop`, `useT(s)`, `LookCtx (clean infographic theme; `wide: true` for 16:9). Includes `OSWALD` (with `Noto Sans Devanagari` fallback) and `SERIF` (with `Noto Serif Devanagari` fallback) so both Devanagari Hindi and Latin/numbers look crisp and clean infographic.
- `src/window/scenes.tsx`: scenes timed to exact seconds from `words.json`.
- `src/window/art.tsx` & `src/window/map.ts`: custom SVG drawings and d3-geo maps.
- `src/window/WindowShort.tsx` & `src/window/wide.tsx`: 9:16 and 16:9 layouts + thumbnails.

## 4. Build the New Video (Green Infographic Style + Hindi Audience)
1. Copy `src/window` to `src/<slug>` (keep `ui.tsx` as is, using local fonts if needed). Rewrite `scenes.tsx` (one scene per sentence or idea, 2–9 s each), `art.tsx` (original SVG drawings), the `SCENES` table, `DURATION` (= voice length rounded up), and two curiosity thumbnails. Register the composition and stills in `src/Root.tsx`. Use the clean infographic primitives in `ui.tsx`; keep texture/grain disabled. Build the same design system consistently in both 9:16 and 16:9.
2. **Infographic Visual Grammar:** Every sentence gets a distinct visual idea: a flat vector illustration, animated icon, number counter, bar/line chart, timeline, map with a green location highlight, comparison cards, process flow, percentage/rupee data panel, or a before/after infographic.
3. **On-Screen Headlines & Labels:** Keep headlines punchy and short (2–6 words) in crisp Devanagari Hindi or clean Hinglish. Use large bold numbers, rupee values, percentages and dates as visual anchors. Prefer aligned sans-serif typography, rounded labels, green emphasis and strong black-on-off-white contrast. For Devanagari, keep line height around 1.15–1.25 so matras never clip.
4. **Layout rules:** For 9:16, keep key art between `y: 140` and `1330`, split long headlines so they never overflow 1080 px, and keep thumbnail text in the top quarter. For 16:9, use `wide: true` off-white canvas (`1920x1080`) with split layouts and `1280x720` thumbnails.
5. **QA Stills:** Render QA stills with `node qa.mjs <CompId> work/qa ...` and build a contact sheet with `python3 tools/sheet.py work/qa work/sheet.jpg`. Inspect visually and fix any overlap, Devanagari matra clipping, or off-frame elements before rendering the full video.

## 5. Sound Design & Mix
Follow `tools/STANDARDS.md` ("Sound"): rewrite `audio/audio.py` cues to match every scene transition, card entrance, chart draw, counter tick, icon motion, and reveal, then run `audio/audio.py` and `audio/mix.py voice48.wav music.wav sfx.wav` (-14 LUFS target, voice-first ducking).

## 6. Render + Finish
1. Render silent video matching available CPU cores: `npx remotion render <CompId> work/video_silent.mp4 --muted --crf=16`.
2. Mux with mixed audio (no burned captions by default; add word-highlight captions only when requested):
   `ffmpeg -y -i work/video_silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/<Title>.mp4`
3. Render both thumbnails: `npx remotion still <ThumbA> out/thumbnail_A.jpg` and `npx remotion still <ThumbB> out/thumbnail_B.jpg`.
4. Build a final QA contact sheet from the muxed MP4, write copy-ready Hindi/Hinglish post text (`out/post_text.txt` — YouTube title, description with chapters for 16:9, and hashtags, no emojis), and deliver the MP4, both thumbnails (with your recommendation), and post text.
