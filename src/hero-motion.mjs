// The sculpture is a single responsive image. CSS handles its idle motion;
// pointer input updates the outer perspective only while the sculpture is visible.
export function animateHero(sculpture) {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  const picture = sculpture.querySelector("picture");
  const toggle = sculpture.querySelector(".sculpture-toggle");
  let inView = false;
  let userPaused = false;
  let running = false;
  let frame = 0;
  let bounds;
  let tiltX = 0;
  let tiltY = 0;

  function resetTilt() {
    cancelAnimationFrame(frame);
    frame = 0;
    bounds = null;
    picture.style.removeProperty("transform");
  }
  function orient(event) {
    if (!running || event.pointerType === "touch" || toggle.contains(event.target)) return;
    bounds ??= sculpture.getBoundingClientRect();
    const norm = value => Math.max(-1, Math.min(1, value * 2 - 1));
    tiltX = -5 * norm((event.clientY - bounds.top) / bounds.height);
    tiltY = 8 * norm((event.clientX - bounds.left) / bounds.width);
    if (!frame) frame = requestAnimationFrame(() => {
      picture.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      frame = 0;
    });
  }
  function sync() {
    running = inView && !document.hidden && !userPaused && !still.matches;
    sculpture.classList.toggle("motion-running", running);
    toggle.hidden = still.matches;
    toggle.classList.toggle("is-paused", userPaused);
    const label = (userPaused ? "Play" : "Pause") + " sculpture motion";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    sculpture.removeEventListener("pointermove", orient);
    resetTilt();
    if (running && pointer.matches) sculpture.addEventListener("pointermove", orient, { passive: true });
  }
  toggle.addEventListener("click", () => { userPaused = !userPaused; sync(); });
  sculpture.addEventListener("pointerleave", resetTilt);
  new ResizeObserver(resetTilt).observe(sculpture);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    bounds = null;
    sync();
  }).observe(sculpture);
  // Scrolling can move the figure under a stationary pointer without resizing it.
  window.addEventListener("scroll", () => { bounds = null; }, { passive: true });
  document.addEventListener("visibilitychange", sync);
  still.addEventListener("change", sync);
  pointer.addEventListener("change", sync);
  sync();
}
