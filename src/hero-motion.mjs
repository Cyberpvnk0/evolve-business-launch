// Idle motion is CSS-only. Pointer input tilts a separate layer, at most once per paint.
function attachGlassTilt(surface, layer, toggle) {
  let frame = 0;
  let x, y;
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    layer.style.removeProperty("transform");
  }
  function orient(event) {
    if (event.pointerType === "touch" || toggle.contains(event.target)) return;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(() => {
      const bounds = surface.getBoundingClientRect();
      const norm = value => Math.max(-1, Math.min(1, value * 2 - 1));
      const pitch = -5 * norm((y - bounds.top) / bounds.height);
      const yaw = 8 * norm((x - bounds.left) / bounds.width);
      layer.style.transform = `rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg)`;
      frame = 0;
    });
  }
  surface.addEventListener("pointerleave", reset);
  return enabled => {
    if (enabled) surface.addEventListener("pointermove", orient, { passive: true });
    else { surface.removeEventListener("pointermove", orient); reset(); }
  };
}

export function animateGlass(surfaces, layerSelector, toggle, description) {
  if (!surfaces.length || !toggle) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  const visible = new Set();
  const tilts = new Map(surfaces.map(surface => [
    surface, attachGlassTilt(surface, surface.querySelector(layerSelector), toggle)
  ]));
  let userPaused = false;

  function sync() {
    toggle.hidden = still.matches;
    toggle.classList.toggle("is-paused", userPaused);
    const label = (userPaused ? "Play " : "Pause ") + description;
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    for (const [surface, enableTilt] of tilts) {
      const running = visible.has(surface) && !userPaused && !still.matches && !document.hidden;
      surface.classList.toggle("motion-running", running);
      enableTilt(running && pointer.matches);
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  });
  surfaces.forEach(surface => observer.observe(surface));
  toggle.addEventListener("click", () => { userPaused = !userPaused; sync(); });
  document.addEventListener("visibilitychange", sync);
  still.addEventListener("change", sync);
  pointer.addEventListener("change", sync);
  sync();
}
