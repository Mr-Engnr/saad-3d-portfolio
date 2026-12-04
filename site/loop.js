// Optional enhancement: play the short 8K AI Films loop over its still.
// Never on phones or touch devices, never under reduced motion or data saver.
(function () {
  var box = document.querySelector("[data-loop]");
  if (!box || !("IntersectionObserver" in window) || !window.matchMedia) return;
  var allowed = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (!allowed.matches) return;
  if (navigator.connection && navigator.connection.saveData) return;

  var video = null;
  var button = null;
  var paused = false;

  function build() {
    video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");
    video.tabIndex = -1;
    var still = box.querySelector("img");
    if (still) video.poster = still.currentSrc || still.src;
    video.src = box.getAttribute("data-loop");
    video.style.opacity = "0";
    video.style.transition = "opacity 600ms";
    video.addEventListener("playing", function () { video.style.opacity = "1"; }, { once: true });

    button = document.createElement("button");
    button.type = "button";
    button.textContent = "Pause clip";
    button.addEventListener("click", function () {
      paused = !paused;
      if (paused) video.pause(); else video.play().catch(function () {});
      button.textContent = paused ? "Play clip" : "Pause clip";
    });

    box.appendChild(video);
    box.appendChild(button);
  }

  new IntersectionObserver(function (entries) {
    var visible = entries[0].isIntersecting;
    if (visible && !video) build();
    if (!video) return;
    if (visible && !paused) video.play().catch(function () {});
    else video.pause();
  }, { threshold: 0.35 }).observe(box);
})();
