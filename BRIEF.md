# BRIEF.md — OFF THE PAGE (fire-and-forget build contract)

## 1. GOAL / NON-GOALS / DONE-BAR (locked by Ian 2026-07-07)
**GOAL:** a scroll-driven one-page spectacle telling ONE story — *improvisation never died, it just changed neighborhoods* — so visually hard-hitting that scrolling it feels like a music-history TikTok edit. Bar = "people would screen-record this."
**NON-GOALS:** not an encyclopedia (headline + one tag on-screen; facts live on postcard flips); zero AI-generated imagery; no paper-physics/crumple; no cyan-holo/scanlines/mono-microtype/cursive-gold/template feel; not multi-page/CMS.
**DONE-BAR:** ~12 era-morphing full-bleed poster sections w/ halftone-treated archival heads on flat ink fields, postcard flips, short PD audio on explicit click w/ visible affordance; real-click QA clean on :5128; 3 blind critics ≥ 85/100 AND clears the MUST-BEAT bar (GYAT.md). Under the gate = does not ship.
**If any instruction below conflicts with the GOAL, the GOAL wins. Re-read the GOAL before every major decision.**

## 2. House identity (non-negotiable)
BANNED (rejected 3×, never re-litigate): neon cyan holo HUD, scanlines, mono microtype, cursive gold slop, generic AI-template feel. This build's identity is the **newsprint poster system** (below) — a deliberate, Ian-approved departure from the frosted-glass default; the house light blue #A5D8E8 appears once, in the finale's ink field. Ink text on light where paper appears.

## 3. Ian's taste
Visual-first spectacle; the art and motion carry meaning. On-screen text budget per section: ONE headline (≤3 words) + ONE tag line (≤10 words) + tiny era label. Everything else lives on the flip side of the postcard. No reading homework.

## 4. Autonomy contract
Work continuously; never idle; decide everything. Blocked → mock, scaffold, QA, polish, continue. No questions mid-run. Commit at every working state. Log decisions → GYAT.md `Decisions`, bugs → GYAT.md `Bugs` as they happen.

## 5. Self-QA loop
Screenshot own work repeatedly and actually LOOK. Real clicks only, never `dispatchEvent`. Capture with a visible Playwright page if the preview tab freezes rendering. Quality-critical → 3 blind adversarial critics → `docs/GRADES.md`, honest verdict vs the 85/100 gate; no deploy under the gate.

## 6. Session durability
Keep `SESSION_START.md` current; `/project-safe-reset` before context bloats; update PROJECTS.md status + vault at milestones; commit early and often.

## 7. Build spec

### Fact discipline (hard law)
Every on-site fact comes from `ObsidianPKM\research\improv-history-2026-07-07.md`. Binding labels: Steibelt = "as the story goes"; Heebie Jeebies = "as Louis told it"; Coltrane = "no charts were handed out — the band worked from Coltrane's private sketches, building the rest by ear"; Bach 6-voice = improvised on HIS OWN theme (published ricercar composed later); Clarke pseudonym = "contemporaries speculated"; Paganini rests = "as Berlioz tells it". Bolden has NO audio and never will — his silence is the exhibit.

### Identity system (identical section 1→N, zero drift)
- **Type:** Anton (OFL, self-hosted woff2 in `public/fonts/`) for headlines, tight leading, uppercase. Georgia italic for taped captions. System sans (Segoe UI) for micro-labels/postcard text.
- **Treatment:** every portrait = offline-processed halftone newsprint clipping — grayscale → autocontrast → rotated-grid dot screen → torn-edge alpha mask → white die-cut border. `tools/process_portraits.py` (Pillow). Try `rembg` head cutouts for hero figures once; visually QA masks; any bad mask → torn-clipping fallback for ALL (consistency beats novelty). NO raw photo anywhere.
- **Texture:** flat ink fields + faint white halftone-dot pattern + subtle paper vignette. No gradients-as-decoration.
- **Ephemera kit (reused everywhere):** postmark circles, ticket stubs, taped caption strips, catalog numbers, tiny "№" issue tags.
- **The Thread:** one continuous SVG string runs the entire page (scroll-progress stroke draw, never jacking) — thick in 1747, thins through the Freeze, nearly severed at Bolden, re-thickens through jazz, hands off to the viola at the end. This is the spine of the whole story.

### Sections (ink field · audio · signature move — ONE move each, snapped to a per-section beat grid)
0. **HERO** · red #C8102E · silent + "sound is part of this — clips play only when you press them" micro-note · type-slam on beat: "IMPROV NEVER DIED." / tape: "it just changed neighborhoods."
1. **BACH — POTSDAM, 1747** · parchment #E9E0CB, ink type · `bach-wtc-prelude1` (CC0) · engraved rule lines draw in; postmark POTSDAM · MAY 1747. Tag: "the king hands him a trap. he improvises a fugue on it."
2. **MOZART — VIENNA, 1781** · powder blue #A9C7D8 · `mozart-k545-allegro` · split-type duel: MOZART | CLEMENTI slide in from opposite edges, meet, MOZART lands on top. Tag: "an emperor's game: two pianists improvise for the crown."
3. **BEETHOVEN — VIENNA, 1800** · red #C8102E · `beethoven-pathetique-1` · the signature move: his headline enters UPSIDE-DOWN and rotates 180° into place (the cello part flipped). Ticket: "as the story goes… Steibelt never returned." 
4. **THE FREEZE — 1840–1900** · cold slate #9AA3AD, desaturated · **deliberately silent** (no button) · letter-spacing widens, Joachim portrait stiffens into an engraved frame; the Thread thins. Tag: "the music gets written down. all of it." Postcard back: conservatories, the work-concept, written cadenzas — and the organ loft where it never stopped.
5. **BOLDEN — NEW ORLEANS, c.1900** · near-black #17140F · **silent by law** — instead of a play button, a stamp: "NO RECORDING EXISTS." · grain flicker on the one grainy band photo; the Thread frays to a hair. Tag: "the loudest horn in New Orleans. we will never hear it."
6. **THE RECORD — 1917–1923** · sepia oxblood #7C3A22 · `livery-stable-blues-1917` + `dippermouth-blues-1923` (two labeled needle-drops) · a 78 label spins up; catalog numbers stamp in. Tag: "the neighborhood sound finally gets pressed into shellac."
7. **ARMSTRONG — CHICAGO, 1926** · marigold #E8A33D · `st-louis-blues-1925` ("his horn behind Bessie, 1925") · scat-ripple: headline syllables bounce on the beat grid. Tag: "as Louis told it: the lyric sheet fell. he kept singing." (postcard: he popularized scat, didn't invent it; West End Blues 1928 + Schuller quote)
8. **BESSIE SMITH — 1923** · indigo #2B3A67 · `downhearted-blues-1923` · the headline baseline BENDS like a blue note. Tag: "'I don't want no drums. I set my own beat.'"
9. **THE CROSSINGS — 1893–1928** · midnight #1E2749, cream type · `dvorak-new-world-largo` + `rhapsody-in-blue-1924` · two type columns cross and interlock (the two rivers touch). Dvořák Herald pull-quote as newsprint scrap; Ravel Harlem postmark. Tag: "the conservatory starts listening to the neighborhood."
10. **BEBOP — MINTON'S, 1940s** · black #111 + Blue Note orange #E8703A accent · NO PD audio → honesty stamp: "RECORDINGS IN COPYRIGHT UNTIL 2046." · staccato type: letters cut in on a 16th-note grid, fastest section on the page. Tag: "after hours in Harlem, improvisation becomes the whole art form."
11. **COLTRANE — DEC 9, 1964** · deep violet-black #241B2F · stamp: "IN COPYRIGHT UNTIL 2067." · slowest section: one immense bloom-fade on the CC0 Anefo portrait. Tag: "one evening, no charts handed out — built by ear, as a prayer."
12. **THE THREAD TODAY / THE VIOLA** · finale field = house light blue #A5D8E8, ink text · optional quiet `bach-wtc-prelude1` reprise · revival ephemera wall (Köln '75 ticket, partimento page, "the audience hands Montero a theme"), then viola ticket-stubs (PAGANINI DECLINES, 1834 · CLARKE TIES BLOCH, 1919 · PRIMROSE CALLS BARTÓK, 1945 — no portraits, rights) → the Thread hands off into an EMPTY die-cut head (the viewer) + viola silhouette. Final type: "PICK UP THE THREAD." No portraits for Clarke/Primrose/Montero (rights) — typographic beats only.
13. **CREDITS FOOTER** · full per-asset sourcing + licenses, research provenance, "every image is a real archival scan; nothing here was AI-generated", Van Vechten estate courtesy note, Gottlieb privacy caveat. Prose allowed here only.

### Audio system
Click-to-play ONLY (tap parity on mobile); one clip at a time; visible labeled affordance ("▶ HEAR 1923 — DIPPERMOUTH BLUES"); progress ring; stops on section exit or re-click. Clips pre-trimmed to ~12s w/ fades via `tools/clip_audio.py` (python → ffmpeg, file-based — NEVER measure media through bash pipes) → ~96kbps ogg+mp3 into `public/audio/`, lazy-loaded on first interaction. Crackle stays — it's content.

### Motion / scroll rules
Lenis gentle smoothing + GSAP timelines fired by IntersectionObserver. Scroll-TRIGGERED, never jacked: no pinning, no scrub-hijack, native velocity always. Every reveal duration/stagger quantized to the section's beat grid (`beatMs` per section — the differentiator). `prefers-reduced-motion` → fades only. Mobile is its own pass: shorter travel, smaller heads, no hover-dependence, re-tested layouts.

### Performance bar
Portraits → WebP ≤ 250KB each, lazy below the fold. Audio lazy. LCP = hero type (system-rendered before font swap: `font-display: swap`). Target Lighthouse perf ≥ 90.

### Postcard flips
Each figure card flips on click (CSS 3D) → back holds 2–3 research-report facts + 1–2 works + the era's honesty labels. Flip affordance = dog-eared corner, consistent.

## 8. Execution order
1. `tools/process_portraits.py` + run → treated WebPs; visually inspect every output.
2. `tools/clip_audio.py` + run → 12s clips; listen-check via file inspection (durations via python, not pipes).
3. `src/data/figures.js` — full roster data w/ facts from the research report (labels included).
4. Section engine + identity CSS + the Thread.
5. Per-section signature moves on the beat grid.
6. Audio controller + stamps.
7. Postcards, credits, mobile pass, reduced-motion.
8. /lookit + 3 blind critics → `docs/GRADES.md` → fix loop until ≥85 or honest ceiling.
