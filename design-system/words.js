// Runs each [data-words] through its list once when it scrolls into view, then rests on the first word.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-words]').forEach(el => {
    const words = el.dataset.words.split('|');
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      let i = 0;
      const timer = setInterval(() => {
        i += 1;
        el.textContent = words[i % words.length];
        el.animate([{ opacity: 0, transform: 'translateY(0.4em)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
        if (i === words.length) clearInterval(timer);
      }, 900);
    }, { threshold: 1 });
    watch.observe(el);
  });
}
