// Draws curved arrows between the steps of a [data-loop] diagram, last step back to the first.
document.querySelectorAll('[data-loop]').forEach(loop => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = loop.querySelector('.loop__lines');
  const steps = [...loop.querySelectorAll('.loop__step')];
  const box = el => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2, w: el.offsetWidth / 2 + 8, h: el.offsetHeight / 2 + 8 });
  // Point where the line from a card's centre towards `to` leaves the card.
  const edge = (b, to) => {
    const dx = to.x - b.x, dy = to.y - b.y;
    const t = Math.min(b.w / Math.abs(dx || 1e-6), b.h / Math.abs(dy || 1e-6));
    return { x: b.x + dx * t, y: b.y + dy * t };
  };
  const draw = () => {
    const stacked = getComputedStyle(loop).getPropertyValue('--stacked').trim() === '1';
    const mid = { x: loop.clientWidth / 2, y: loop.clientHeight / 2 };
    svg.setAttribute('viewBox', `0 0 ${loop.clientWidth} ${loop.clientHeight}`);
    svg.querySelectorAll('.loop__edge').forEach(p => p.remove());
    steps.forEach((step, i) => {
      if (stacked && i === steps.length - 1) return; // the stacked list states the return in words
      const a = box(step), b = box(steps[(i + 1) % steps.length]);
      const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (!stacked) {
        const dx = c.x - mid.x, dy = c.y - mid.y, len = Math.hypot(dx, dy) || 1;
        c.x += dx / len * 70; c.y += dy / len * 70;
      }
      let from = edge(a, c), to = edge(b, c);
      if (stacked) { // straight down the gap, whatever the two card heights
        from = { x: a.x, y: a.y + a.h }; to = { x: b.x, y: b.y - b.h };
        c.y = (from.y + to.y) / 2;
      }
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('class', 'loop__edge');
      path.setAttribute('d', `M${from.x} ${from.y} Q${c.x} ${c.y} ${to.x} ${to.y}`);
      path.setAttribute('marker-end', 'url(#loop-head)');
      svg.appendChild(path);
    });
  };
  new ResizeObserver(draw).observe(loop);
  document.fonts.ready.then(draw);
});
