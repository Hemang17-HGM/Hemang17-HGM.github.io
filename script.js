(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  document.documentElement.classList.add("js-ready");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Short, polished loading reveal.
  const preloader = $("#preloader");
  const loaderBar = $("#loaderBar");
  const loaderText = $("#loaderText");
  if (preloader) {
    const forceHidePreloader = () => { preloader.classList.add("loaded"); setTimeout(() => preloader.remove(), 800); };
    window.addEventListener("load", () => setTimeout(forceHidePreloader, 700), { once: true });
    setTimeout(forceHidePreloader, 2600);
    if (reduceMotion) preloader.remove();
    else {
      let progress = 0;
      const tick = () => {
        progress = Math.min(100, progress + 4 + Math.random() * 13);
        loaderBar.style.width = `${progress}%`;
        loaderText.textContent = `LOADING INTERFACE · ${String(Math.floor(progress)).padStart(2, "0")}%`;
        if (progress >= 100) {
          loaderText.textContent = "WELCOME · READY";
          setTimeout(() => {
            preloader.classList.add("loaded");
            setTimeout(() => preloader.remove(), 850);
          }, 220);
        } else setTimeout(tick, 65);
      };
      tick();
    }
  }

  const yearNode = $("#year");
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  // Typewriter roles.
  const typed = $("#typedRole");
  const roles = ["Student Developer", "Curious Builder", "Bot Creator", "Cybersecurity Learner"];
  if (typed && !reduceMotion) {
    let role = 0, pos = 0, deleting = false;
    const type = () => {
      const word = roles[role];
      typed.textContent = word.slice(0, pos);
      if (!deleting && pos < word.length) pos++;
      else if (!deleting) { deleting = true; setTimeout(type, 1150); return; }
      else if (pos > 0) pos--;
      else { deleting = false; role = (role + 1) % roles.length; }
      setTimeout(type, deleting ? 34 : 78);
    };
    type();
  }

  // Mobile navigation.
  const menuToggle = $("#menuToggle"), navMenu = $("#navMenu");
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    navMenu.classList.toggle("nav-open", open);
  });
  $$("#navMenu a").forEach(link => link.addEventListener("click", () => {
    navMenu.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  // Scroll progress.
  const progress = $("#scrollProgress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Staggered reveal animations.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item, i) => {
      item.style.setProperty("--reveal-delay", `${(i % 3) * 95}ms`);
      observer.observe(item);
    });
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Social links: only configured public URLs appear.
  const socials = $("#socialLinks");
  const config = window.PORTFOLIO_CONFIG || {};
  if (socials && config.socials) {
    Object.entries(config.socials).forEach(([label, url]) => {
      if (!url || typeof url !== "string" || !/^https:\/\/(?!.*@)/i.test(url)) return;
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = url;
      a.textContent = `${label.toUpperCase()} ↗`;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      socials.appendChild(a);
    });
  }

  // GitHub profile link only — no auto-listing of individual repositories.
  const githubLink = $("#githubProfileLink");
  if (githubLink && config.githubUsername) {
    githubLink.href = `https://github.com/${encodeURIComponent(config.githubUsername)}`;
  }

  // Gentle pointer glow on larger screens.
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", event => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    }, { passive: true });
  }


})();