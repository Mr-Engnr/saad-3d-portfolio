import { prefer, register, settle } from "./motion";

// Illustrated stories ([data-story]): one large scene at a time. The scenes are
// a native radio group, so without JS (and under prefers-reduced-motion) the
// visitor steps through them with the bars. This script plays them once, on
// the story's turn (src/motion.js). The CSS progress bar is the clock: when its
// animation ends the next scene shows, so pausing the bar pauses the story.
const SETTLE_TIME = 4000; // the longest movement inside a single scene

function setupStory(root) {
  const inputs = [...root.querySelectorAll(".story-input")];
  const button = root.querySelector("[data-story-toggle]");
  const label = button?.querySelector("[data-story-label]");
  if (!inputs.length || !label) return () => {};

  let playing = true;
  let lingering = 0; // a scene without a running bar still finishes its movement
  const current = () => inputs.findIndex((input) => input.checked);
  const linger = () => {
    clearTimeout(lingering);
    lingering = setTimeout(() => {
      lingering = 0;
      settle();
    }, SETTLE_TIME);
  };
  const setPlaying = (next) => {
    playing = next;
    root.classList.toggle("is-playing", playing);
    const atEnd = current() === inputs.length - 1;
    label.textContent = playing ? "Pause" : atEnd ? "Play again" : "Play";
  };
  const member = {
    element: root.querySelector(".story-stage"),
    wants: () => playing || lingering !== 0,
    onTurn: (hasTurn) => root.classList.toggle("has-turn", hasTurn),
  };
  const onProgress = (event) => {
    if (event.animationName !== "story-progress") return;
    const next = current() + 1;
    if (next < inputs.length) inputs[next].checked = true;
    if (next >= inputs.length - 1) {
      linger();
      setPlaying(false);
    }
  };
  const onToggle = () => {
    clearTimeout(lingering);
    lingering = 0;
    if (playing) {
      setPlaying(false);
      settle();
      return;
    }
    if (current() === inputs.length - 1) inputs[0].checked = true;
    setPlaying(true);
    prefer(member);
  };
  // Choosing a scene by hand hands control to the visitor.
  const onChange = () => {
    linger();
    setPlaying(false);
    prefer(member);
  };

  root.classList.add("is-live");
  setPlaying(true);
  button.hidden = false;
  root.addEventListener("animationend", onProgress);
  root.addEventListener("change", onChange);
  button.addEventListener("click", onToggle);
  const unregister = register(member);

  return () => {
    clearTimeout(lingering);
    unregister();
    root.removeEventListener("animationend", onProgress);
    root.removeEventListener("change", onChange);
    button.removeEventListener("click", onToggle);
    root.classList.remove("is-live", "is-playing", "has-turn");
    button.hidden = true;
    inputs[0].checked = true;
  };
}

export function initializeStories() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const cleanups = [...document.querySelectorAll("[data-story]")].map(
    setupStory,
  );
  return () => cleanups.forEach((cleanup) => cleanup());
}
