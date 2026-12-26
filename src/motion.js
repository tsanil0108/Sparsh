export function startMotion() {
  const header = document.querySelector("header");
  const hero = document.querySelector(".hero");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function sync() {
    const y = scrollY;
    header.classList.toggle("pinned", y > 42);
    document.documentElement.style.setProperty(
      "--progress",
      y / Math.max(1, document.documentElement.scrollHeight - innerHeight),
    );
    if (hero && y <= innerHeight * 2)
      hero.style.setProperty(
        "--drift",
        reduced.matches ? "0px" : y * 0.16 + "px",
      );
  }
  sync();
  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  reduced.addEventListener("change", sync);
  if (!("IntersectionObserver" in window) || reduced.matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
    },
    { rootMargin: "0px 0px 3% 0px" },
  );
  document
    .querySelectorAll(
      "section>h2,section>.tag,.grid article,.two>*,details,.closing,.directory>div,.rituals,.story>*,.steps article,.gallery",
    )
    .forEach((el) => {
      if (el.getBoundingClientRect().bottom < 0) return;
      el.style.setProperty(
        "--delay",
        (Array.from(el.parentElement.children).indexOf(el) % 4) * 65 + "ms",
      );
      el.classList.add("waiting");
      observer.observe(el);
    });
}
