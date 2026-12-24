import { prefer, register, settle } from "./motion";

// Rotating reviews: inside [data-rotator], elements with
// data-rotator-item="0", "1", ... share grid cells, so the height never
// changes. Every 7 seconds the next number fades in (CSS), only on this
// block's turn (src/motion.js). Hover, keyboard focus and the button pause it.
// Without JS and under prefers-reduced-motion the first set simply stays.
const INTERVAL = 7000;

function setupRotator(root) {
  const items = [...root.querySelectorAll("[data-rotator-item]")];
  const button = root.querySelector("[data-rotator-toggle]");
  const count = new Set(items.map((item) => item.dataset.rotatorItem)).size;
  if (count < 2 || !button) return () => {};

  let index = 0;
  let timer = 0;
  let paused = false; // by the button
  let held = false; // by hover or focus

  const show = (next) => {
    index = next;
    for (const item of items) {
      const current = Number(item.dataset.rotatorItem) === index;
      item.classList.toggle("is-current", current);
      if (current) item.removeAttribute("aria-hidden");
      else item.setAttribute("aria-hidden", "true");
    }
  };
  const member = {
    element: root,
    wants: () => !paused && !held,
    onTurn: (hasTurn) => {
      clearInterval(timer);
      if (hasTurn) timer = setInterval(() => show((index + 1) % count), INTERVAL);
    },
  };
  const setHeld = (next) => {
    held = next;
    settle();
  };
  const focusInside = () => root.querySelector(":focus-visible") !== null;
  const onEnter = () => setHeld(true);
  const onLeave = () => setHeld(focusInside());
  const onFocusIn = () => setHeld(focusInside() || root.matches(":hover"));
  const onFocusOut = (event) => {
    if (!root.contains(event.relatedTarget)) setHeld(root.matches(":hover"));
  };
  const onToggle = () => {
    paused = !paused;
    root.classList.toggle("is-paused", paused);
    button.setAttribute("aria-label", paused ? "Play reviews" : "Pause reviews");
    // Pressing play means "go", even though the pointer is still over it.
    if (!paused) {
      held = false;
      prefer(member);
    } else settle();
  };

  button.hidden = false;
  root.addEventListener("mouseenter", onEnter);
  root.addEventListener("mouseleave", onLeave);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);
  button.addEventListener("click", onToggle);
  const unregister = register(member);

  return () => {
    clearInterval(timer);
    unregister();
    root.removeEventListener("mouseenter", onEnter);
    root.removeEventListener("mouseleave", onLeave);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("focusout", onFocusOut);
    button.removeEventListener("click", onToggle);
    button.hidden = true;
    root.classList.remove("is-paused");
    show(0);
  };
}

export function initializeRotators() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const cleanups = [...document.querySelectorAll("[data-rotator]")].map(
    setupRotator,
  );
  return () => cleanups.forEach((cleanup) => cleanup());
}
