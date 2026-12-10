// "Watch an alert arrive": the illustrative alert flow under the Black Rock
// stage plays once, step by step, when it scrolls into view. The resting
// markup is the finished state, so without this script, under
// prefers-reduced-motion, in print, or when the block is already on screen at
// load (a hash jump), visitors simply see every step and the closing link.
export function initializeAlertReplay() {
  const replay = document.querySelector("[data-alert-replay]");
  if (!replay) return () => {};
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || !("IntersectionObserver" in window)) return () => {};
  if (replay.getBoundingClientRect().top < window.innerHeight * 0.85) {
    return () => {};
  }

  replay.classList.add("is-armed");
  const play = () => {
    replay.classList.add("is-playing");
    cleanup();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) play();
    },
    { threshold: 0.4 },
  );
  // A fast scroll, the End key or a hash jump can carry the block past the
  // viewport without it ever meeting the threshold: show it finished.
  const onScroll = () => {
    if (replay.getBoundingClientRect().bottom < 0) {
      replay.classList.add("is-done");
      cleanup();
    }
  };
  function cleanup() {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
  }
  observer.observe(replay);
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    cleanup();
    replay.classList.remove("is-armed", "is-playing", "is-done");
  };
}
