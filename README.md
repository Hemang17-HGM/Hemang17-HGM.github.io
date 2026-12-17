# HEMONGUS.exe — Personal Portfolio

A responsive, animated, cyber-inspired portfolio built with plain HTML, CSS and JavaScript. No framework, build step, paid hosting, API key, or backend is required.

## Included

- Animated startup screen with a skip button
- Responsive navigation and mobile menu
- About, skills, projects, milestones, and social sections
- Interactive simulated terminal (allowlisted portfolio commands only; it is **not** a real system shell)
- Public GitHub repository cards loaded from the GitHub REST API
- Reusable project detail page (`project.html?id=...`)
- Central profile and project settings in `config.js`
- SEO metadata, keyboard accessibility, and reduced-motion support

## 1. Personalize it first

Open `config.js` in VS Code.

- Change `displayName` if you want a different public display name.
- Change `githubUsername` if your GitHub username changes.
- Add your exact public profile URLs under `socials`.
- Edit project descriptions, status, highlights, repository links, and demo links.
- Leave any social URL as an empty string (`""`) to hide it.

Only publish information you are comfortable making public. Do not add your school name, home address, phone number, passwords, API keys, private tokens, or other private information.

## 2. Test on your computer

1. Extract the ZIP.
2. Open the `hemongus-portfolio-final` folder in VS Code.
3. Open `index.html` in a browser. For the GitHub repository section, use the VS Code **Live Server** extension if available; otherwise the rest of the site still works when opened directly.
4. Check the layout at desktop and mobile widths.
5. Confirm your social links and project URLs in `config.js`.

## 3. Publish free with GitHub Pages

1. Sign in to GitHub and create a **public** repository named exactly `YOUR-USERNAME.github.io` (replace `YOUR-USERNAME` with your GitHub username).
2. Upload the contents of this folder to the repository's root. The root should contain `index.html`, `style.css`, `script.js`, `config.js`, `project.html`, and the other files — not an extra nested folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait a few minutes. Your portfolio should appear at `https://YOUR-USERNAME.github.io`.

If you use a normal repository name instead of `YOUR-USERNAME.github.io`, Pages will usually publish at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. The project links in this site are relative, so they work from a repository subpath too.

## GitHub repository cards

The site requests up to three recent, non-fork public repositories from:

`https://api.github.com/users/USERNAME/repos`

No GitHub token is included. GitHub may temporarily rate-limit anonymous API requests; if that happens, the rest of the portfolio still works and the GitHub profile button remains available.

## Interactive terminal commands

Open the terminal button at the bottom-right (or press `Ctrl+K` / `Cmd+K`):

- `help`
- `about`
- `skills`
- `projects`
- `github`
- `socials`
- `date`
- `clear`

This terminal is a small portfolio interaction, not a command prompt and cannot execute operating-system commands.

## Files

- `index.html` — main portfolio
- `style.css` — visual design and responsive layout
- `script.js` — interactions, GitHub API, terminal
- `config.js` — profile, social URLs, and project content
- `project.html` / `project.js` — project detail template
- `README.md` — this guide

Built with curiosity. Keep improving it.
