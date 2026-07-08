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

## Round 3 — 2026-07-07 (post layout-variant + fold pass) · **MEAN 77.0 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| G · design director | 73 | two-thirds of sections = same grid recolored (bach/mozart/armstrong/bessie/crossings); no typographic modulation marking written-vs-oral; armstrong collision bug |
| H · editorial art director | 76 | armstrong audio pill clipped by postcard tab (paste-up error); coltrane type sits on the portrait with no separation; finale swaps halftone language for flat vector at the close |
| I · TikTok creative director | 82 | hook + silence beats are screen-record material and the per-beat color cut is earned; finale is the one frame nobody records; bach/mozart/crossings = wiki-slideshow stretch; armstrong collision |

**Praised (keep, do not touch):** hero cold-open; freeze/bolden silence beats ("best frame in the deck"); credits integrity; per-beat full-bleed color cut; sticker-halftone identity system.

**Converged fixes for round 4:**
1. Armstrong needle/postcard collision (introduced by the fold reflow — all three saw it).
2. Finale: replace vector-icon language with the same halftone/archival treatment as the rest (real treated viola, grittier die-cut).
3. Break the bach/mozart/crossings template stretch with genuinely distinct compositions; add material modulation for written-vs-oral.
4. Coltrane: separation between headline row and portrait (legibility scrim/offset).

## Round 4 — 2026-07-07 (post finale-viola + era-layouts) · **MEAN 80.3 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| J · design director | 77 | craft cohesive + every frame a legible poster, but bach/freeze/bolden/armstrong/record still one slide recolored; form never evolves across 280 yrs; mobile is reflow not redesign |
| K · editorial art director | 82 | disciplined ephemera kit + real content-form thinking (silent freeze, split crossings, record label); knocked down by bach's flat knockout hem + bessie's stray spur + a finale that goes limp |
| L · TikTok creative director | 82 | silence beats are the hook, duel + beethoven are scroll-stoppers, thesis closes the loop; but caption grammar repeats 14×, freeze doesn't LOOK quieter, finale is flat silhouette + clip-art |

**Converged fixes for round 5 (all shipped, commit `84ce626`):**
1. **Finale** (K+L): empty YOU cutout at full portrait scale + real halftone viola (Met Stainer), four citations pinned around it as ephemera, headline crosses the base — a composed payoff, not a corner list.
2. **Freeze looks silent** (L): headline ink drains to hollow outline; postmark removed; portrait dimmed — silence shown, not captioned.
3. **Matting** (K): bach gets a torn hem instead of the flat machine cut; bessie's spur severed (morphological open + largest component).
4. **Chrome predictability** (J+L): postmarks/tags no longer pin to the same spot every section.

## Round 5 — 2026-07-07 (post visualized-silence + finale-payoff) · **MEAN 79.0 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| M · design director | 75 | system disciplined + smart chromatic sequencing, but card template repeats too literally; coltrane headline collides w/ collar + stray rule cuts the tag; finale scatters like post-its; mobile hero 2/3 dead |
| N · editorial art director | 83 | print-literate, honest sourcing, compositions genuinely rotate; docked for coltrane collision ("the one spread I'd send back"), burn/knockout reused beethoven→bessie, bolden tag restates its headline, hero void reads unfinished |
| O · TikTok creative director | 79 | silence beats directed not captioned, beethoven+coltrane over-portrait type is screen-record bait; but template calcifies mid-scroll; finale's flat YOU silhouette is the cheapest asset right at the peak |

**Converged fixes (all shipped, commit `39c1312`) — the finale was the ceiling every round:**
1. **Finale** (K r4, M+O r5): killed the avatar-reading silhouette. The title made literal — real halftone viola beside an EMPTY music stand (no sheet = off the page); continuations become a clipped ticket-stack; composed two-column poster.
2. **Coltrane collision** (M+N): stamp → solid pasted label (no deckle bleed-through); portrait smaller + raised. Kept the over-portrait headline O praised.
3. **Bessie** (N): off burn → new `bleed` layout (oversized portrait breaks the right frame) so the knockout device isn't used twice.
4. **Bolden** (N): tag `THE CYLINDER IS A RUMOR`, no longer echoing the headline.
5. **Hero void** (M+N): headline mass centered in the field, desktop + mobile.
6. Mobile finale headline collision fixed.

## Round 6 — 2026-07-07 (post off-the-page finale + collisions) · **MEAN 82.3 — FAIL** (highest yet; R cleared the gate)

| Critic | Score | Verdict core |
|---|---|---|
| P · design director | 79 | finale now praised (real art direction); coltrane collision gone; but composition template repeats verbatim + every portrait 1747→1964 gets identical treatment "undercuts a concept built on change over time"; bach alone has the ruled frame |
| Q · editorial art director | 81 | real structural kit + form-argues-content spreads; docked for THREE interchangeable cutout logics with no rule (die-cut vs deckle vs bleed), clementi's jagged mask beside mozart's clean one, and a finale that drops house style |
| R · TikTok creative director | 87 | Bolden is a screen-record frame, hard cuts every scene, copyright-stamp voice is clever; dragged down by a flat freeze and a finale that "gets talky" (four footnote cards) right at the close |

**Praised, protected:** hero cold-open, Bolden silence frame ("would legitimately blow up"), copyright-stamp voice, palette-as-timeline, form-argues-content (freeze/crossings/beethoven), honest sourcing.

**Converged fixes (all shipped, commit `855b048`):**
1. **Uniform treatment across 4 centuries** (P, deepest note): the halftone screen now ages — fine engraving dots (cell 5) for the classical figures coarsening to bold Blue Note dots (cell 9) for bebop/coltrane. The print language itself changes over time.
2. **Finale** (Q+R, the ceiling every round): cut the four continuation cards (redundant with the postcard flip — the "syllabus" clutter) and the off-language line-art stand. Now one bold archival image (the real viola) + one headline.
3. **Cutout craft** (Q): clementi's ragged mask cleaned (morphological close) so the die-cut reads clean beside Mozart.
4. **Bessie** (R): recropped to lead with her face, not her hand; bleed anchors to the top.

## Round 7 — 2026-07-07 (post era-halftone + single-hero finale) · **MEAN 77.3 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| S · design director | 76 | cohesive kit + sharp copy, but composition templated 2/3 of the run AND "no typographic or image-treatment modulation by era — 1747 Bach uses the identical gothic + halftone as 1940s bebop" (the dot-grading was invisible to the eye); credits = plain text dump; native scrollbar visible |
| T · editorial art director | 77 | real poster discipline + honest voice + finale rhymes the hero; docked for the postmark circle CLIPPING its text (bebop/coltrane), the dead-symmetric Duel, the unanchored Freeze tintype, and the credits recordings wall |
| U · TikTok creative director | 79 | color hard-cuts + silence beats + record/crossings frames land; Armstrong→Bessie same recipe; tap-to-hear "breaks the TikTok premise" (rejected — goal-locked Pudding discipline); finale lands soft for a hype edit |

**Converged fixes (all shipped, commit `8610acc`):**
1. **The ceiling — "nothing signals the century"** (S, and every design-director round): the dot-grading was too subtle, so the fix is the TYPEFACE. Two-era system — engraving Didone (Playfair 900) for the notated/classical world (Bach/Mozart/Beethoven/Freeze), bold gothic (Anton) for the vernacular from Dvořák's 1893 hinge on. The type now carries the century and the thesis.
2. **Postmark clips its text** (T): bigger ring + smaller type + shortened the two long labels.
3. **Duel dead-symmetric** (T): staggered diagonal; centered title block; CLEMENTI no longer under the portrait.
4. **Freeze tintype floats** (T): now a hung engraved frame.
5. **Credits wall** (S+T): two columns with hairline rules.

## Round 8 — 2026-07-07 (post two-era typography) · **MEAN 77.0 — FAIL**

| Critic | Score | Verdict core |
|---|---|---|
| V · design director | 78 | freeze content-form unity is the standout; **typography DOES shift with the era** (Bach serif slab / Beethoven reversed serif / Coltrane geometric); but the cream card + eyebrow + date-stamp + facts-toggle unchanged across 2/3 → back half reads as one slide recolored; only 2 structural departures |
| W · editorial art director | 77 | "typographic voice actually shifts with era — chapter-by-chapter art direction, the thing most sites fake"; docked for the Coltrane headline-over-portrait collision, the Armstrong dead seesaw, and the postmark repeating as wallpaper 8-9× |
| X · TikTok creative director | 76 | silence + copyright-countdown beats screen-record-worthy; but same skeleton (eyebrow/headline/tag/facts-button) drones by slide 4; finale still lands soft for a hype edit |

**Confirmed resolved:** the era-typography works (all three said so) — the seven-round "nothing signals the century" ceiling is closed.

**Converged fixes (all shipped, commit `13e75a1`):** the new ceiling was the chrome kit reading as one overlay on every section →
1. postmark date-roundel now recurs at its own scale/angle/corner per section, dropped from Armstrong + Finale (W's "wallpaper").
2. facts tab moves corner to corner (left where no HEAR needle sits) instead of anchoring bottom-right on all 13.
3. cream caption tilt/offset varies section to section.
4. Coltrane collision (W, and print critics every round): headline no longer crosses the portrait — rebuilt as a reverent stacked icon, type in clear air below.
5. Armstrong dead seesaw (W): bigger figure + headline close the empty corners.
6. Freeze triple-nested frame (W) → one clean keyline.

## Round 9 — pending

(to be filled when critics Y/Z/AA return)
