(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "";
  const project = config.projects && config.projects[id];
  const $ = s => document.querySelector(s);
  $("#year").textContent = new Date().getFullYear();
  if (!project) {
    $("#projectId").textContent = "NOT FOUND";
    $("#projectTitle").textContent = "Project not found.";
    $("#projectCategory").textContent = "The requested project does not exist in config.js.";
    $("#projectSummary").textContent = "Return to the portfolio and choose a listed project.";
    return;
  }
  document.title = `${project.title} — HEMONGUS.exe`;
  $("#projectId").textContent = id.toUpperCase();
  $("#projectTitle").textContent = project.title;
  $("#projectCategory").textContent = project.category || "";
  $("#projectStatus").textContent = project.status || "LEARNING PROJECT";
  $("#projectSummary").textContent = project.summary || "";
  $("#projectDetails").textContent = project.details || "";
  const list = $("#projectHighlights");
  (project.highlights || []).forEach(item => { const li = document.createElement("li"); li.textContent = item; list.appendChild(li); });
  const actions = $("#projectActions");
  [["repository", "VIEW SOURCE ↗"], ["demo", "LIVE DEMO ↗"]].forEach(([key, label]) => {
    const url = project[key];
    if (url && /^https:\/\//i.test(url)) {
      const a = document.createElement("a"); a.className = "btn btn-primary"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = label; actions.appendChild(a);
    }
  });
  if (!actions.children.length) {
    const note = document.createElement("span"); note.className = "social-empty"; note.textContent = "Source or demo link has not been added yet."; actions.appendChild(note);
  }
})();