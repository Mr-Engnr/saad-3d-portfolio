// Illustrated stories ([data-story]): one large scene at a time. The scenes are
// a native radio group, so without JS (and under prefers-reduced-motion) the
// visitor steps through them with the bars. This script plays them once when
// the story scrolls into view. The CSS progress bar is the clock: when its
// animation ends the next scene shows, so pausing the bar pauses the story.
function setupStory(root) {
  const inputs = [...root.querySelectorAll(".story-input")];
  const button = root.querySelector("[data-story-toggle]");
  const label = button?.querySelector("[data-story-label]");
  if (!inputs.length || !label) return () => {};

  let started = false;
  const current = () => inputs.findIndex((input) => input.checked);
  const setPlaying = (playing) => {
    root.classList.toggle("is-playing", playing);
    const atEnd = current() === inputs.length - 1;
    label.textContent = playing ? "Pause" : atEnd ? "Play again" : "Play";
  };
  const onProgress = (event) => {
    if (event.animationName !== "story-progress") return;
    const next = current() + 1;
    if (next < inputs.length) inputs[next].checked = true;
    if (next >= inputs.length - 1) setPlaying(false);
  };
  const onToggle = () => {
    if (root.classList.contains("is-playing")) {
      setPlaying(false);
      return;
    }
    if (current() === inputs.length - 1) inputs[0].checked = true;
    setPlaying(true);
  };
  // Choosing a scene by hand hands control to the visitor.
  const onChange = () => {
    started = true;
    setPlaying(false);
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      root.classList.toggle("is-offscreen", !entry.isIntersecting);
      if (entry.isIntersecting && !started) {
        started = true;
        setPlaying(true);
      }
    },
    { threshold: 0.5 },
  );

  root.classList.add("is-live");
  button.hidden = false;
  root.addEventListener("animationend", onProgress);
  root.addEventListener("change", onChange);
  button.addEventListener("click", onToggle);
  observer.observe(root.querySelector(".story-stage"));

  return () => {
    observer.disconnect();
    root.removeEventListener("animationend", onProgress);
    root.removeEventListener("change", onChange);
    button.removeEventListener("click", onToggle);
    root.classList.remove("is-live", "is-playing", "is-offscreen");
    button.hidden = true;
    inputs[0].checked = true;
  };
}

export function initializeStories() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || !("IntersectionObserver" in window)) return () => {};
  const cleanups = [...document.querySelectorAll("[data-story]")].map(
    setupStory,
  );
  return () => cleanups.forEach((cleanup) => cleanup());
}
