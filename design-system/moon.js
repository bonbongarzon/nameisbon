// Moon: draws the lit part of each [data-moon] and runs it through a full cycle.
// Phase 0 is new, 0.25 half, 0.5 full, 0.75 the other half.
(() => {
  const R = 50;
  const CYCLE = 16000; // milliseconds for new to new
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const shape = phase => {
    const waxing = phase <= 0.5;
    const curve = Math.cos(phase * 2 * Math.PI);
    const rx = Math.abs(curve) * R;
    const limb = waxing ? 1 : 0;
    // The shadow edge bulges toward the lit side for a crescent, away for a gibbous.
    const edge = (curve > 0) === waxing ? 0 : 1;
    return `M0 ${-R} A${R} ${R} 0 0 ${limb} 0 ${R} A${rx} ${R} 0 0 ${edge} 0 ${-R}Z`;
  };

  document.querySelectorAll('[data-moon]').forEach(moon => {
    const lit = moon.querySelector('[data-lit]');
    const sag = moon.querySelector('[data-sag]');
    const archer = moon.querySelector('[data-archer]');
    let showArcher = false; // stars on one dark moon, the archer on the next
    let wasDark = false;
    let phase = 0.5; // open on the full moon
    let last = null;
    let held = false;
    const hold = value => () => { held = value; };
    moon.addEventListener('pointerenter', hold(true));
    moon.addEventListener('pointerleave', hold(false));
    moon.addEventListener('focus', hold(true));
    moon.addEventListener('blur', hold(false));

    const draw = () => {
      lit.setAttribute('d', shape(phase));
      // As the moon goes dark, the constellation comes through.
      const dark = Math.max(0, Math.min(1, (0.22 - Math.min(phase, 1 - phase)) / 0.14));
      if (archer && wasDark && dark === 0) showArcher = !showArcher;
      wasDark = dark > 0;
      if (sag) sag.style.opacity = showArcher ? 0 : dark;
      if (archer) archer.style.opacity = showArcher ? dark : 0;
    };

    const frame = now => {
      const step = last === null ? 0 : Math.min(now - last, 50) / CYCLE;
      last = now;
      if (still.matches) phase = 0.5;
      // Time slows around the new moon so the stars can be seen.
      else if (!held) phase = (phase + step * (Math.min(phase, 1 - phase) < 0.1 ? 0.45 : 1)) % 1;
      // Hovering or focusing brings the moon on to full and keeps it there.
      else if (Math.abs(phase - 0.5) > 0.001) phase = (phase + Math.min(step * 12, (0.5 - phase + 1) % 1)) % 1;
      draw();
      requestAnimationFrame(frame);
    };
    draw();
    requestAnimationFrame(frame);
  });
})();
