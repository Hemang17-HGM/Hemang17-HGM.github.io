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

  // Neon Synth audio console — starts only after an explicit visitor click.
  const audioToggle = $("#audioToggle");
  if (audioToggle) {
    let audioOn = false, audioCtx = null, lastHover = 0;
    const synth = (freq = 440, duration = 0.12, type = "sine", volume = 0.035, endFreq = null) => {
      if (!audioOn) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx ||= new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + duration + 0.02);
    };
    const bootChime = () => {
      synth(392, .24, "sine", .045, 587);
      setTimeout(() => synth(587, .28, "triangle", .035, 784), 150);
      setTimeout(() => synth(784, .42, "sine", .028, 1046), 310);
    };
    const speakWelcome = () => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("System online. Welcome to Hemang dot exe.");
      utterance.rate = 0.88; utterance.pitch = 0.72; utterance.volume = 0.82;
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(v => /en/i.test(v.lang) && /Google|Microsoft|English/i.test(v.name)) || voices.find(v => /en/i.test(v.lang));
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
    };
    audioToggle.addEventListener("click", () => {
      audioOn = !audioOn;
      audioToggle.setAttribute("aria-pressed", String(audioOn));
      audioToggle.innerHTML = audioOn ? '<span class="audio-led"></span> AUDIO: ON' : '<span class="audio-led"></span> AUDIO: OFF';
      if (audioOn) {
        bootChime();
        setTimeout(speakWelcome, 720);
      } else if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    });
    $("a, button").filter(el => el !== audioToggle).forEach(el => {
      el.addEventListener("mouseenter", () => {
        if (!audioOn || performance.now() - lastHover < 110) return;
        lastHover = performance.now();
        synth(660, .055, "sine", .012, 880);
      });
      el.addEventListener("click", () => {
        if (audioOn) synth(520, .07, "triangle", .018, 360);
      });
    });
  }

})();