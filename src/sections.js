import { SECTIONS, CREDITS } from './data/figures.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function needleBtn(a) {
  if (!a) return '';
  return `<button class="needle will-anim" data-src="${a.src}" aria-label="Play clip: ${esc(a.label)}">
    <span class="np-ic"><span class="np-play">▶</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>
    </span>
    <span>${esc(a.label)}${a.credit ? `<small>${esc(a.credit)}</small>` : ''}</span>
  </button>`;
}

function ephemera(list = []) {
  return list.map((e) => {
    if (e.type === 'postmark') return `<div class="postmark will-anim">${e.lines.map(esc).join('<br>')}</div>`;
    if (e.type === 'ticket') return `<div class="ticket will-anim">${esc(e.text)}</div>`;
    if (e.type === 'scrap') return `<div class="scrap will-anim">${esc(e.text)}</div>`;
    return '';
  }).join('');
}

function headline(s) {
  const lines = s.headline.map((l) =>
    `<span class="hl-line will-anim">${[...l].map((c) => `<span class="hl-char">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</span>`
  ).join('');
  return `<h2 class="headline" aria-label="${esc(s.headline.join(' '))}">${lines}</h2>`;
}

function postcard(s) {
  if (!s.postcard) return '';
  const facts = s.postcard.facts.map((f) => `<p>${esc(f)}</p>`).join('');
  return `<div class="postcard" data-id="${s.id}">
    <button class="postcard-inner" aria-expanded="false" aria-label="Flip postcard for the facts">
      <span class="pc-face pc-front"><span>POSTCARD · THE FACTS</span></span>
      <span class="pc-face pc-back"><h3>${esc(s.postcard.title)}</h3>${facts}
        <div class="works">${s.postcard.works.map(esc).join(' · ')}</div>
      </span>
    </button>
  </div>`;
}

function stageRight(s) {
  if (s.disc) {
    return `<div class="disc will-anim" aria-hidden="true">
      <div class="disc-label"><svg viewBox="0 0 100 100">
        <defs><path id="arc-top" d="M 14 54 A 36 36 0 1 1 86 54"/><path id="arc-bot" d="M 20 58 A 30 30 0 0 0 80 58"/></defs>
        <text class="arc-text"><textPath href="#arc-top" startOffset="50%" text-anchor="middle">KING OLIVER'S CREOLE JAZZ BAND</textPath></text>
        <text class="flat-text" x="50" y="50" text-anchor="middle">GENNETT</text>
        <text class="sub-text" x="50" y="60" text-anchor="middle">RICHMOND, IND. · 1923</text>
        <text class="sub-text"><textPath href="#arc-bot" startOffset="50%" text-anchor="middle">DIPPERMOUTH BLUES</textPath></text>
        <circle class="spindle" cx="50" cy="70" r="1.6"/>
      </svg></div>
    </div>`;
  }
  let h = '';
  if (s.portrait) {
    h += `<figure class="cutout will-anim${s.portrait.grain ? ' grain' : ''}">
      <img src="${s.portrait.src}" alt="${esc(s.portrait.alt)}" loading="lazy" decoding="async"></figure>`;
  }
  if (s.portrait2) {
    h += `<figure class="cutout2 will-anim">
      <img src="${s.portrait2.src}" alt="${esc(s.portrait2.alt)}" loading="lazy" decoding="async"></figure>`;
  }
  if (s.id === 'finale') {
    h += `<div class="finale-visual will-anim">
      <svg class="you-cut" viewBox="0 0 300 360" role="img" aria-label="An empty cut-out where the next improviser goes — you.">
        <defs><pattern id="youdots" width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#efe7d2"/>
          <circle cx="2" cy="2" r="1.35" fill="#241f18" opacity=".55"/>
          <circle cx="5.5" cy="5.5" r="1.35" fill="#241f18" opacity=".55"/>
        </pattern></defs>
        <path class="you-border" d="M20 352 C22 250 40 205 92 190 C70 168 62 130 74 96 C88 56 124 32 152 34 C186 36 216 62 224 100 C231 135 222 168 202 189 C256 204 276 252 278 352 Z"/>
        <path class="you-paper" d="M20 352 C22 250 40 205 92 190 C70 168 62 130 74 96 C88 56 124 32 152 34 C186 36 216 62 224 100 C231 135 222 168 202 189 C256 204 276 252 278 352 Z"/>
        <path class="you-hole" d="M40 352 C42 258 58 216 104 202 C82 180 76 140 86 110 C98 74 128 52 152 54 C182 56 206 78 214 110 C220 140 212 172 194 192 C240 206 256 260 258 352 Z"/>
        <text x="150" y="330" text-anchor="middle">YOU</text>
      </svg>
      <svg class="viola" viewBox="0 0 220 560" role="img" aria-label="A viola, waiting.">
        <path class="v-body" d="M110 196
          C 152 196 178 210 182 244
          C 185 272 172 292 160 306
          C 156 311 156 320 161 326
          C 178 344 190 366 190 402
          C 190 466 158 506 110 506
          C 62 506 30 466 30 402
          C 30 366 42 344 59 326
          C 64 320 64 311 60 306
          C 48 292 35 272 38 244
          C 42 210 68 196 110 196 Z"/>
        <path class="v-neck" d="M101 60 L119 60 L117 200 L103 200 Z"/>
        <path class="v-scroll" d="M110 62 C 96 52 92 34 104 24 C 116 14 132 22 130 34 C 128 44 116 46 112 38"/>
        <path class="v-fboard" d="M104 200 L116 200 L114 300 L106 300 Z"/>
        <path class="v-fhole1" d="M78 336 C 70 352 70 372 80 388 M78 336 a3.2 3.2 0 1 1 .1 0 M80 388 a3.2 3.2 0 1 0 .1 0"/>
        <path class="v-fhole2" d="M142 336 C 150 352 150 372 140 388 M142 336 a3.2 3.2 0 1 1 .1 0 M140 388 a3.2 3.2 0 1 0 .1 0"/>
        <path class="v-tail" d="M102 424 L118 424 L114 472 L106 472 Z"/>
        <g class="v-strings"><line x1="106" y1="64" x2="107.5" y2="424"/><line x1="110" y1="64" x2="110" y2="424"/><line x1="114" y1="64" x2="112.5" y2="424"/></g>
        <line class="v-bridge" x1="92" y1="400" x2="128" y2="400"/>
      </svg>
    </div>`;
  }
  return h;
}

function silentStamp(s) {
  if (!s.silent) return '';
  return `<div class="stamp will-anim"><b>${esc(s.silent.stamp)}</b><span>${esc(s.silent.sub)}</span></div>`;
}

function duelRow(s) {
  if (!s.duelNames) return '';
  return `<div class="duel-row">
    <span class="duel-a will-anim">${esc(s.duelNames[0])}</span>
    <span class="vs">improvises against</span>
    <span class="duel-b will-anim">${esc(s.duelNames[1])}</span>
  </div>`;
}

function section(s) {
  const isHero = s.id === 'hero';
  const railW = { hero: 5, bach: 5, mozart: 5, beethoven: 5, freeze: 2, bolden: 1, record: 3, armstrong: 4, bessie: 4, crossings: 4, bebop: 5, coltrane: 5, finale: 6 }[s.id] || 4;
  return `<section class="panel${isHero ? ' hero' : ''}${s.layout ? ` layout-${s.layout}` : ''}" id="${s.id}" data-signature="${s.signature}" data-beat="${s.beatMs}"
      style="--field:${s.field};--inktext:${s.inkText};--railw:${railW}px;${s.accent ? `--accent:${s.accent}` : ''}" >
    <div class="rail${s.id === 'bolden' ? ' broken' : ''}" aria-hidden="true"><div class="rail-line"></div></div>
    <div class="panel-inner">
      <div class="era will-anim">${esc(s.era)}</div>
      <div class="stage-left">
        ${duelRow(s)}
        ${headline(s)}
        <p class="tag will-anim">${esc(s.tag)}</p>
        ${silentStamp(s)}
        ${s.stubs ? `<div class="stub-wall">${s.stubs.map((t) => `<div class="stub will-anim">${esc(t)}</div>`).join('')}</div>` : ''}
      </div>
      <div class="stage-right">${stageRight(s)}<div class="ephemera">${ephemera(s.ephemera)}</div></div>
      <div class="controls">
        ${needleBtn(s.audio)}${needleBtn(s.audio2)}
        ${isHero ? `<p class="audio-note">${esc(s.note)}</p>` : ''}
      </div>
    </div>
    ${postcard(s)}
    ${isHero ? '<div class="scroll-cue">SCROLL</div>' : ''}
  </section>`;
}

export function render(root) {
  const credits = `<footer class="credits" id="credits">
    <h2>EVERYTHING HERE IS REAL</h2>
    <p class="intro">${esc(CREDITS.intro)}</p>
    <h3>IMAGES</h3><ul>${CREDITS.images.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    <h3>RECORDINGS</h3><ul>${CREDITS.audio.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    <p class="fin">${esc(CREDITS.type)}</p>
  </footer>`;
  root.innerHTML = `<main>${SECTIONS.map(section).join('')}</main>${credits}`;

  // postcard flips
  root.querySelectorAll('.postcard').forEach((pc) => {
    const btn = pc.querySelector('.postcard-inner');
    btn.addEventListener('click', () => {
      pc.classList.toggle('flipped');
      btn.setAttribute('aria-expanded', pc.classList.contains('flipped'));
    });
  });
}
