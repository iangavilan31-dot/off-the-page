// One clip at a time, click-to-play only, visible progress ring.
export class Jukebox {
  constructor() {
    this.current = null; // { audio, btn }
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.needle');
      if (btn) this.toggle(btn);
    });
  }

  stop() {
    if (!this.current) return;
    const { audio, btn } = this.current;
    audio.pause();
    audio.currentTime = 0;
    btn.classList.remove('playing');
    const ring = btn.querySelector('circle');
    if (ring) ring.style.strokeDashoffset = 63;
    this.current = null;
  }

  toggle(btn) {
    if (this.current && this.current.btn === btn) { this.stop(); return; }
    this.stop();
    const audio = new Audio(btn.dataset.src);
    audio.preload = 'auto';
    this.current = { audio, btn };
    btn.classList.add('playing');
    const ring = btn.querySelector('circle');
    audio.addEventListener('timeupdate', () => {
      if (ring && audio.duration) {
        ring.style.strokeDashoffset = 63 * (1 - audio.currentTime / audio.duration);
      }
    });
    audio.addEventListener('ended', () => this.stop());
    audio.play().catch(() => this.stop());
  }

  // stop when the playing section leaves the viewport
  watchSections() {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting && this.current && en.target.contains(this.current.btn)) this.stop();
      }
    }, { threshold: 0.05 });
    document.querySelectorAll('.panel').forEach((p) => io.observe(p));
  }
}
