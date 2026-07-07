# GRADES — blind adversarial critic passes

Gate (Ian's lock, 2026-07-07): **3 blind critics average ≥ 85/100 AND clears the MUST-BEAT bar (GYAT.md). Under the gate = does not ship.**
Method: each round = 3 fresh-context critics (design director / editorial-print art director / TikTok-native creative director), screenshots only (17 stills, desktop + mobile), no stake, no knowledge of the target score.

## Round 1 — 2026-07-07 (pre-fix) · **MEAN 60.7 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| A · design director | 65 | resting frames land empty; freeze/bolden contrast; desktop ≠ mobile quality; uniform chrome |
| B · editorial art director | 50 | "sequence is mostly empty"; ghost words never resolve; credits drops the system; disc label flat + glossy |
| C · TikTok creative director | 67 | freeze/coltrane read broken; dead desktop space; duel has no faces; finale undersold on desktop |

**Converged root cause:** slow section timelines + late reveal trigger meant settled/paused frames could rest half-empty; desktop compositions underused the canvas mobile used well.

**Fix pass shipped (commit `Round-1 critic fixes`):** all timelines compressed to ≲2.5s; reveal trigger threshold 0.3→0.12; desktop cutouts 46vh→58vh; Clementi head sourced/treated/added — the duel is a two-face collage; 78 label re-set with arced type, gloss removed; credits restyled into the identity (tape headline, ticket headers, dot ground); postcard chrome varies angle/position per section; freeze ink darkened. Functional QA re-run: 17/17.

## Round 2 — 2026-07-07 (post-fix) · **MEAN 69.0 — FAIL**

Scores: D · design director **63** · E · editorial art director **66** · F · TikTok creative director **78**.
(Per-critic verdict text was not preserved verbatim in the session record; the converged findings below are what the fix pass answered.)

**Converged root cause:** one layout template repeated ~10× with recolors; adjacent sections shared composition, so the "beat-cut" promise never landed visually. Also flagged: headline drop-shadows (Canva tell), Bessie's face unreadable in the halftone, duplicated ticket copy on beethoven, navy crossings field repeating its neighbor.

**Fix pass shipped (commit `ba7a607` + fold pass `3f07302`):**
- Layout variants so no two adjacent beats share a grid: **burn** (beethoven, bessie — type over full-bleed portrait), **mirror** (armstrong, bebop), **type** (freeze — the word is the poster), **center** (coltrane shrine).
- Postmarks on every dated section; crossings field navy→green `#22423A` (adjacent-repeat fix); headline drop-shadows removed; Bessie portrait re-processed (equalize blend, face readable); finale you-cut now halftone-dot paper + die-cut border; stubs 6→4; beethoven ticket de-duplicated (`WITNESS: NONE — SOURCE: RIES, 1838`, moved top-right).
- Fold pass: measured sweep of all 13 panels → every section now rests fully inside one viewport at 1440×900 (coltrane was 442px past the fold; hero's SCROLL cue and bach's needle were below it). QA 17/17.

## Round 3 — 2026-07-07 (post layout-variant + fold pass) · pending

(to be filled when critics G/H/I return)
