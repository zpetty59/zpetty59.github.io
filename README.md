# Personal website
Static site, no build step. All content lives in `data/content.js`.

- **Photos:** drop files into `images/` (headshot: `images/headshot.jpg`, project photos: `images/projects/`, hobbies: `images/outside/`), then make sure the path in `content.js` matches.
- **Experience:** copy/paste a block in `EXPERIENCE`.
- **Projects:** copy a block in `PROJECTS`; add images under any section's `images`.
- **Resume:** save your PDF as `assets/Zoe_Petty_Resume.pdf`.
- **Preview:** run `python3 -m http.server` in this folder, open http://localhost:8000
- **Publish:** push to GitHub, then Settings → Pages → Deploy from branch → `main` / root.
