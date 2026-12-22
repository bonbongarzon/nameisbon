/* Crossfades the <figure> children of every [data-slides]. Add a figure to add a slide.
   Waits while pointed at or focused. Stays still for visitors who turn off motion. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-slides]').forEach(box => {
    const slides = [...box.children];
    let at = 0, paused = still.matches;
    // data-stack: every slide stays visible, the back ones tilted up to 25 degrees either way.
    const stack = box.hasAttribute('data-stack');
    let side = 1;
    const tilt = slide => {
      side = -side; // alternate sides so the back slides do not hide each other
      slide.style.setProperty('--tilt', side * (8 + Math.random() * 17) + 'deg');
    };
    if (stack) { box.classList.add('is-stack'); slides.forEach(tilt); }
    const show = i => {
      if (stack && slides[at].classList.contains('is-on')) tilt(slides[at]);
      at = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-on', n === at));
    };
    box.classList.add('is-ready');
    show(0);
    if (slides.length < 2) return;
    setInterval(() => {
      if (!paused && !document.hidden && !box.matches(':hover, :focus-within')) show(at + 1);
    }, +box.dataset.interval || 4000);

    // Buttons only where the slideshow is not itself inside a link.
    if (box.closest('a')) return;
    const bar = document.createElement('p');
    bar.className = 'slides__tools';
    const button = (label, press) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.textContent = label;
      b.addEventListener('click', () => press(b));
      bar.append(b);
    };
    button(paused ? 'Play' : 'Pause', b => { paused = !paused; b.textContent = paused ? 'Play' : 'Pause'; });
    button('Next', () => show(at + 1));
    box.after(bar);
  });
})();
