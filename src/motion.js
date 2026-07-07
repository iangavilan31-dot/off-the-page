import gsap from 'gsap';

// Every duration/stagger is a multiple of the section's beat (data-beat, ms).
// Scroll-TRIGGERED (IntersectionObserver), never scroll-jacked.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(el) { if (el) gsap.set(el, { visibility: 'visible' }); }
function showAll(panel) {
  panel.querySelectorAll('.will-anim').forEach((el) => el.style.visibility = 'visible');
}

const SIGS = {
  slam(p, b, tl) {
    const lines = p.querySelectorAll('.hl-line');
    show(p.querySelector('.era'));
    lines.forEach((ln, i) => {
      show(ln);
      tl.fromTo(ln, { scale: 2.1, opacity: 0 }, { scale: 1, opacity: 1, duration: b * 0.9, ease: 'power4.in' }, i * b)
        .to(p, { x: 5, duration: b * 0.08, yoyo: true, repeat: 3, ease: 'none' }, i * b + b * 0.9);
    });
    tl.add(() => showAll(p), lines.length * b);
    tl.fromTo(p.querySelector('.tag'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: b }, lines.length * b);
  },

  engrave(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.cutout'), { y: 90, rotate: -4, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: b * 2, ease: 'power3.out' }, 0);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: b, ease: 'power3.out' }, b * (0.5 + i));
    });
    tl.fromTo(p.querySelector('.tag'), { opacity: 0 }, { opacity: 1, duration: b }, b * 3.2);
    tl.fromTo(p.querySelector('.postmark'), { scale: 1.7, opacity: 0 }, { scale: 1, opacity: 0.6, duration: b * 0.5, ease: 'power4.in' }, b * 3.6);
  },

  duel(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.duel-a'), { x: -220, opacity: 0 }, { x: 0, opacity: 1, duration: b * 1.2, ease: 'power3.out' }, 0);
    tl.fromTo(p.querySelector('.duel-b'), { x: 220, opacity: 0 }, { x: 0, opacity: 1, duration: b * 1.2, ease: 'power3.out' }, 0);
    tl.fromTo(p.querySelector('.cutout'), { x: 160, opacity: 0 }, { x: 0, opacity: 1, duration: b * 1.6, ease: 'power3.out' }, b * 0.4);
    tl.fromTo(p.querySelector('.cutout2'), { x: -160, opacity: 0 }, { x: 0, opacity: 1, duration: b * 1.6, ease: 'power3.out' }, b * 0.6);
    tl.to(p, { x: -6, duration: b * 0.07, yoyo: true, repeat: 5, ease: 'none' }, b * 1.4);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: b * 0.7, ease: 'bounce.out' }, b * (1.6 + i * 0.6));
    });
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.ticket')], { opacity: 0 }, { opacity: 1, duration: b * 0.8, stagger: b / 2 }, b * 2.6);
  },

  flip(p, b, tl) {
    tl.add(() => showAll(p), 0);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { rotation: 180, opacity: 0, transformOrigin: '50% 50%' },
        { rotation: 0, opacity: 1, duration: b * 1.2, ease: 'back.out(1.6)' }, b * i);
    });
    tl.fromTo(p.querySelector('.cutout'), { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: b * 1.6, ease: 'power3.out' }, b * 0.6);
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.ticket')], { opacity: 0 }, { opacity: 1, duration: b }, b * 3.2);
  },

  freeze(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.headline'), { letterSpacing: '0.01em', opacity: 0 },
      { letterSpacing: '0.14em', opacity: 1, duration: b * 2, ease: 'power2.out' }, 0);
    tl.fromTo(p.querySelector('.cutout'), { opacity: 0, filter: 'grayscale(0%)' },
      { opacity: 1, filter: 'grayscale(100%)', duration: b * 1.8 }, b * 0.3);
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.stamp')], { opacity: 0 }, { opacity: 1, duration: b * 0.8, stagger: b / 2 }, b * 1.6);
  },

  silence(p, b, tl) {
    tl.add(() => showAll(p), 0);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { opacity: 0 }, { opacity: 1, duration: b * 1.4, ease: 'none' }, b * i * 0.8);
    });
    tl.fromTo(p.querySelector('.cutout'), { opacity: 0 }, { opacity: 1, duration: b * 1.8 }, b * 0.5);
    tl.fromTo(p.querySelector('.stamp'), { scale: 1.8, opacity: 0 },
      { scale: 1, opacity: 0.9, duration: b * 0.4, ease: 'power4.in' }, b * 2)
      .to(p, { x: 4, duration: b * 0.06, yoyo: true, repeat: 3, ease: 'none' }, '>');
    tl.fromTo(p.querySelector('.tag'), { opacity: 0 }, { opacity: 1, duration: b * 1.2 }, b * 2.4);
  },

  record(p, b, tl) {
    tl.add(() => showAll(p), 0);
    const disc = p.querySelector('.disc');
    tl.fromTo(disc, { scale: 0.7, opacity: 0, rotation: -30 }, { scale: 1, opacity: 1, rotation: 0, duration: b * 2, ease: 'power3.out' }, 0);
    if (!reduced) gsap.to(disc, { rotation: '+=360', duration: 1.8, repeat: -1, ease: 'none', delay: (b * 2) / 1000 });
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: b * 0.9, ease: 'power4.out' }, b * (1 + i * 0.5));
    });
    tl.fromTo(p.querySelector('.tag'), { opacity: 0 }, { opacity: 1, duration: b }, b * 3);
  },

  scat(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.cutout'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: b * 2, ease: 'power3.out' }, 0);
    const chars = p.querySelectorAll('.hl-char');
    tl.fromTo(chars, { y: -46, opacity: 0 },
      { y: 0, opacity: 1, duration: b * 0.9, ease: 'bounce.out', stagger: { each: b / 3.5 } }, b * 0.6);
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.ticket')], { opacity: 0 }, { opacity: 1, duration: b }, b * 3);
  },

  bend(p, b, tl) {
    tl.add(() => showAll(p), 0);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { rotation: -7, y: 44, opacity: 0, transformOrigin: '0% 100%' },
        { rotation: i === 1 ? -2.5 : 0, y: 0, opacity: 1, duration: b * 1.6, ease: 'power2.out' }, b * i * 0.8);
    });
    tl.fromTo(p.querySelector('.cutout'), { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: b * 2, ease: 'power3.out' }, b * 0.5);
    tl.fromTo(p.querySelector('.tag'), { opacity: 0 }, { opacity: 1, duration: b }, b * 2.6);
  },

  cross(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.cutout'), { x: -160, opacity: 0 }, { x: 0, opacity: 1, duration: b * 2, ease: 'power3.out' }, 0);
    tl.fromTo(p.querySelector('.cutout2'), { x: 160, opacity: 0 }, { x: 0, opacity: 1, duration: b * 2, ease: 'power3.out' }, b * 0.5);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { x: i % 2 ? 130 : -130, opacity: 0 }, { x: 0, opacity: 1, duration: b, ease: 'power3.out' }, b * (1.4 + i * 0.5));
    });
    tl.fromTo([p.querySelector('.scrap'), p.querySelector('.postmark'), p.querySelector('.tag')],
      { opacity: 0 }, { opacity: 1, duration: b, stagger: b / 2 }, b * 3);
  },

  staccato(p, b, tl) {
    tl.add(() => showAll(p), 0);
    const chars = p.querySelectorAll('.hl-char');
    chars.forEach((c, i) => {
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.001 }, (b / 2) * i);
      if (i % 4 === 2) tl.to(c, { color: 'var(--accent, #E8703A)', duration: 0.001 }, (b / 2) * i);
    });
    tl.fromTo(p.querySelector('.cutout'), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: b * 1.5, ease: 'power4.out' }, b * chars.length / 2 * 0.4);
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.stamp')], { opacity: 0 }, { opacity: 1, duration: b * 0.8, stagger: b / 2 }, '>-0.1');
  },

  bloom(p, b, tl) {
    tl.add(() => showAll(p), 0);
    tl.fromTo(p.querySelector('.cutout'), { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: b * 2.4, ease: 'power1.inOut' }, 0);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: b * 1.2, ease: 'power2.out' }, b * (0.7 + i * 0.6));
    });
    tl.fromTo([p.querySelector('.tag'), p.querySelector('.stamp')], { opacity: 0 }, { opacity: 1, duration: b, stagger: b / 2 }, b * 2.2);
  },

  finale(p, b, tl) {
    tl.add(() => showAll(p), 0);
    p.querySelectorAll('.stub').forEach((s, i) => {
      tl.fromTo(s, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: b * 0.6, ease: 'power3.out' }, b * i * 0.35);
    });
    tl.fromTo(p.querySelector('.finale-visual'), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: b * 1.6, ease: 'power3.out' }, b * 1.2);
    tl.fromTo(p.querySelector('.viola'), { rotation: 20, y: 30 }, { rotation: 8, y: 0, duration: b * 1.2, ease: 'back.out(1.4)' }, b * 2);
    p.querySelectorAll('.hl-line').forEach((ln, i) => {
      tl.fromTo(ln, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: b * 0.8, ease: 'power4.out' }, b * (2 + i * 0.4));
    });
    tl.fromTo(p.querySelector('.tag'), { opacity: 0 }, { opacity: 1, duration: b }, b * 3.2);
  },
};

export function initMotion() {
  if (reduced) {
    document.querySelectorAll('.will-anim').forEach((el) => el.style.visibility = 'visible');
    document.querySelectorAll('.rail-line').forEach((r) => r.style.transform = 'scaleY(1)');
    return;
  }
  document.documentElement.classList.add('js-motion');

  const seen = new Set();
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting || seen.has(en.target)) continue;
      seen.add(en.target);
      const p = en.target;
      const b = (parseInt(p.dataset.beat, 10) || 500) / 1000;
      const tl = gsap.timeline();
      gsap.to(p.querySelector('.rail-line'), { scaleY: 1, duration: b * 4, ease: 'power1.out' });
      const era = p.querySelector('.era');
      if (era) { era.style.visibility = 'visible'; tl.fromTo(era, { opacity: 0 }, { opacity: 0.78, duration: b }, 0); }
      (SIGS[p.dataset.signature] || SIGS.engrave)(p, b, tl);
      io.unobserve(p);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.panel').forEach((p) => {
    if (p.classList.contains('hero')) {
      const b = (parseInt(p.dataset.beat, 10) || 500) / 1000;
      const tl = gsap.timeline({ delay: 0.15 });
      p.querySelector('.era').style.visibility = 'visible';
      gsap.to(p.querySelector('.rail-line'), { scaleY: 1, duration: b * 4 });
      SIGS.slam(p, b, tl);
      seen.add(p);
    } else {
      io.observe(p);
    }
  });
}
