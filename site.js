// people who ask for less motion get still videos with play controls
if (matchMedia("(prefers-reduced-motion: reduce)").matches)
  document.querySelectorAll("video").forEach(v => { v.autoplay = false; v.pause(); v.controls = true; });
