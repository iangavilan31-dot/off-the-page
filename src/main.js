import './style.css';
import Lenis from 'lenis';
import { render } from './sections.js';
import { Jukebox } from './audio.js';
import { initMotion } from './motion.js';

render(document.querySelector('#app'));

const jukebox = new Jukebox();
jukebox.watchSections();

initMotion();

// gentle smoothing only — native velocity respected, no jacking
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1 });
  function raf(t) { if (!document.hidden) lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
}
