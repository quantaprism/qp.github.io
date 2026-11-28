(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const selector = [
    ".hero-copy",
    ".hero-visual",
    ".intro",
    ".card",
    ".path > li",
    ".facts > div",
    ".panel",
    ".company",
    ".hardware",
    ".band",
    ".stack > article",
    ".milestones > article",
    ".ahead",
    "main article > section",
    "article.cell",
    ".scope-row",
    ".contact-box",
    ".section-head"
  ].join(",");

  const seen = new WeakSet();
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  function inView(el) {
    const box = el.getBoundingClientRect();
    return box.top < window.innerHeight * 0.92 && box.bottom > 0;
  }

  function watch(root) {
    const nodes = (root || document).querySelectorAll(selector);
    nodes.forEach(function (el, index) {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add("qp-rise");
      el.style.transitionDelay = (index % 4) * 90 + "ms";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (inView(el)) el.classList.add("is-in");
          else io.observe(el);
        });
      });
    });
  }

  function start() {
    watch(document);
    new MutationObserver(function () { watch(document); }).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
