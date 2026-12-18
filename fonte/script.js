(() => {
  const sections = [...document.querySelectorAll("[data-section]")];
  const dots = [...document.querySelectorAll(".dot")];
  const progress = document.querySelector(".scroll-progress span");

  const setActiveDot = (id) => {
    dots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          setActiveDot(entry.target.id);
        });
      },
      { rootMargin: "-18% 0px -38% 0px", threshold: 0.2 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("is-visible"));
  }

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progress) progress.style.transform = `scaleX(${value})`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("load", updateProgress);

  dots.forEach((dot) => {
    dot.addEventListener("click", (event) => {
      const target = document.querySelector(dot.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const videos = [...document.querySelectorAll("video")];
  if (videos.length && "IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            const playing = video.play();
            if (playing && typeof playing.catch === "function") {
              playing.catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    videos.forEach((video) => videoObserver.observe(video));
  }
})();
