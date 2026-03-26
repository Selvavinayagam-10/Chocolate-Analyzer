const revealItems = [...document.querySelectorAll('.reveal')];

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const index = revealItems.indexOf(entry.target);
      entry.target.style.animationDelay = `${Math.max(0, index) * 65}ms`;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -24px 0px',
  }
);

revealItems.forEach((item) => observer.observe(item));
