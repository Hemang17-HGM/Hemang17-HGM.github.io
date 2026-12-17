(() => {
  "use strict";
  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Intro sequence — skip is always available; reduced-motion users skip automatically.
  const boot = $("#bootScreen");
  const bootLog = $("#bootLog");
  const progress = $("#bootProgress");
  const bootLines = ["[  OK  ] Loading interface...", "[  OK  ] Connecting portfolio modules...", "[  OK  ] Preparing project archive...", "[  OK  ] Welcome, visitor."];
  let bootTimer = [];
  function finishBoot() {
    bootTimer.forEach(clearTimeout);
    if (!boot) return;
    boot.classList.add("boot-done");
    setTimeout(() => boot.remove(), 700);
  }
  if (boot) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finishBoot();
    else {
      bootLines.forEach((line, i) => bootTimer.push(setTimeout(() => {
        if (bootLog) bootLog.textContent = line;
        if (progress) progress.style.width = `${(i + 1) * 25}%`;
        if (i === bootLines.length - 1) bootTimer.push(setTimeout(finishBoot, 380));
      }, 420 * (i + 1))));
    }
    $("#skipBoot")?.addEventListener("click", finishBoot);
  }

  // Current year and simple role typewriter.
  $("#year").textContent = new Date().getFullYear();
  const roles = ["Student Developer", "Curious Builder", "Cybersecurity Learner", "Future Software Engineer"];
  const typed = $("#typedRole");
  if (typed && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let roleIndex = 0, charIndex = 0, deleting = false;
    const type = () => {
      const current = roles[roleIndex];
      typed.textContent = current.slice(0, charIndex);
      if (!deleting && charIndex < current.length) charIndex++;
      else if (deleting && charIndex > 0) charIndex--;
      else if (!deleting) { deleting = true; setTimeout(type, 1100); return; }
      else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
      setTimeout(type, deleting ? 42 : 78);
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
  $$("#navMenu a").forEach(a => a.addEventListener("click", () => {
    navMenu.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  // Scroll reveal.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Social links: only configured public URLs appear.
  const socials = $("#socialLinks");
  if (socials && config.socials) {
    Object.entries(config.socials).forEach(([label, url]) => {
      if (!url || typeof url !== "string") return;
      const safe = url.startsWith("mailto:") || /^https:\/\/(?!.*@)/i.test(url);
      if (!safe) return;
      const a = document.createElement("a");
      a.className = "social-link"; a.href = url; a.textContent = label.toUpperCase() + " ↗";
      if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      socials.appendChild(a);
    });
    if (config.discordUsername) {
      const discord = document.createElement("span");
      discord.className = "social-link";
      discord.textContent = `DISCORD: ${config.discordUsername}`;
      socials.appendChild(discord);
    }
    if (!socials.children.length) socials.innerHTML = '<span class="social-empty">Add your public profile links in config.js to display them here.</span>';
  }

  // GitHub public repositories. No token or secret is used.
  const repoGrid = $("#repoGrid"), githubStatus = $("#githubStatus");
  const githubProfile = $("#githubProfileLink");
  const username = config.githubUsername || "Hemang17-HGM";
  if (githubProfile) githubProfile.href = `https://github.com/${encodeURIComponent(username)}`;
  async function loadRepos() {
    if (!repoGrid || !githubStatus) return;
    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6&type=owner`, {
        headers: { "Accept": "application/vnd.github+json" }
      });
      if (!response.ok) throw new Error(response.status === 403 ? "GitHub API rate limit reached. Visit the profile to see all repositories." : "Could not load repositories right now.");
      const repos = await response.json();
      const filtered = repos.filter(repo => !repo.fork).slice(0, 3);
      githubStatus.textContent = filtered.length ? "Latest public repositories, loaded directly from GitHub." : "No public repositories found yet — check back soon.";
      filtered.forEach(repo => {
        const card = document.createElement("a");
        card.className = "repo-card"; card.href = repo.html_url; card.target = "_blank"; card.rel = "noopener noreferrer";
        const title = document.createElement("strong"); title.textContent = repo.name;
        const desc = document.createElement("span"); desc.textContent = repo.description || "A public repository from my GitHub profile.";
        const meta = document.createElement("small"); meta.textContent = `${repo.language || "CODE"}  ·  ★ ${repo.stargazers_count}`;
        card.append(title, desc, meta); repoGrid.appendChild(card);
      });
    } catch (error) {
      githubStatus.textContent = `${error.message} The GitHub profile link still works.`;
    }
  }
  loadRepos();

  // Simulated portfolio terminal. Commands are allowlisted; this is not a system shell.
  const terminal = $("#terminalWindow"), launch = $("#terminalLaunch"), close = $("#terminalClose");
  const output = $("#terminalOutput"), form = $("#terminalForm"), input = $("#terminalInput");
  const commandHelp = [
    ["help", "Show available commands"],
    ["about", "A short introduction"],
    ["skills", "List technologies I'm learning"],
    ["projects", "List featured projects"],
    ["github", "Open my GitHub profile"],
    ["socials", "Show configured social links"],
    ["date", "Show the current local date"],
    ["clear", "Clear terminal output"]
  ];
  function addOutput(text, cls = "") {
    const p = document.createElement("p"); p.textContent = text;
    if (cls) p.className = cls;
    output.appendChild(p); output.scrollTop = output.scrollHeight;
  }
  function runCommand(raw) {
    const command = raw.trim().toLowerCase();
    addOutput(`guest@hemongus:~$ ${raw}`, "command-echo");
    switch (command) {
      case "": break;
      case "help": commandHelp.forEach(([name, desc]) => addOutput(`${name.padEnd(10)} ${desc}`)); break;
      case "about": addOutput("I'm a student developer exploring software, web development, and cybersecurity."); break;
      case "skills": addOutput("Python · C · Java · HTML · CSS · JavaScript · Flutter · Dart · Firebase · Git"); break;
      case "projects": addOutput("Focusly | Swarajya MC | Python Experiments — use the Projects section for details."); break;
      case "github": window.open(`https://github.com/${encodeURIComponent(username)}`, "_blank", "noopener,noreferrer"); addOutput("Opening GitHub profile in a new tab…"); break;
      case "socials": {
        const entries = Object.entries(config.socials || {}).filter(([, url]) => url);
        addOutput(entries.length ? entries.map(([name]) => name).join(" · ") : "No social profiles configured yet. Edit config.js.");
        break;
      }
      case "date": addOutput(new Date().toLocaleString()); break;
      case "clear": output.replaceChildren(); break;
      default: addOutput(`Command not found: ${raw}. Type "help" for the command list.`, "term-error");
    }
  }
  function openTerminal() { terminal.hidden = false; input?.focus(); }
  function closeTerminal() { terminal.hidden = true; launch?.focus(); }
  launch?.addEventListener("click", openTerminal);
  close?.addEventListener("click", closeTerminal);
  form?.addEventListener("submit", event => { event.preventDefault(); runCommand(input.value); input.value = ""; });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && terminal && !terminal.hidden) closeTerminal();
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openTerminal(); }
  });
})();