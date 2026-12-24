// Rotating reviews: [data-rotator] holds stacked [data-rotator-item] elements
// (all in one grid cell, so the height never changes) and a pause button.
// Swaps every 7 seconds with a CSS fade, only while on screen; hover, keyboard
// focus, a hidden tab or the button pause it. Without JS and under
// prefers-reduced-motion the first item simply stays, with no button.
const INTERVAL = 7000;

function setupRotator(root) {
  const items = [...root.querySelectorAll("[data-rotator-item]")];
  const button = root.querySelector("[data-rotator-toggle]");
  if (items.length < 2 || !button) return () => {};

  let index = 0;
  let timer = 0;
  let paused = false; // by the button
  let held = false; // by hover or focus
  let onScreen = false;

  const show = (next) => {
    index = next;
    items.forEach((item, i) => {
      item.classList.toggle("is-current", i === index);
      item.toggleAttribute("aria-hidden", false);
      if (i !== index) item.setAttribute("aria-hidden", "true");
    });
  };
  const update = () => {
    window.clearInterval(timer);
    if (paused || held || !onScreen || document.hidden) return;
    timer = window.setInterval(
      () => show((index + 1) % items.length),
      INTERVAL,
    );
  };
  const hold = () => {
    held = true;
    update();
  };
  const release = () => {
    held = root.contains(document.activeElement) || root.matches(":hover");
    update();
  };
  const onFocusOut = (event) => {
    if (!root.contains(event.relatedTarget)) {
      held = root.matches(":hover");
      update();
    }
  };
  const onToggle = () => {
    paused = !paused;
    // Pressing play means "go", even though the pointer is still over it.
    if (!paused) held = false;
    root.classList.toggle("is-paused", paused);
    button.setAttribute("aria-label", paused ? "Play reviews" : "Pause reviews");
    update();
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    },
    { threshold: 0.4 },
  );

  button.hidden = false;
  root.addEventListener("mouseenter", hold);
  root.addEventListener("mouseleave", release);
  root.addEventListener("focusin", hold);
  root.addEventListener("focusout", onFocusOut);
  button.addEventListener("click", onToggle);
  document.addEventListener("visibilitychange", update);
  observer.observe(root);

  return () => {
    window.clearInterval(timer);
    observer.disconnect();
    root.removeEventListener("mouseenter", hold);
    root.removeEventListener("mouseleave", release);
    root.removeEventListener("focusin", hold);
    root.removeEventListener("focusout", onFocusOut);
    button.removeEventListener("click", onToggle);
    document.removeEventListener("visibilitychange", update);
    button.hidden = true;
    root.classList.remove("is-paused");
    show(0);
  };
}

export function initializeRotators() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || !("IntersectionObserver" in window)) return () => {};
  const cleanups = [...document.querySelectorAll("[data-rotator]")].map(
    setupRotator,
  );
  return () => cleanups.forEach((cleanup) => cleanup());
}
