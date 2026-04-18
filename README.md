# Joel John — Portfolio

Personal portfolio site. Single-file HTML with React + Tailwind via CDN, plus one hero video.

## Structure

```
index.html          # the site
components.jsx      # shared React components (imported by index.html)
media/hero.mp4      # hero background video
```

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repo.
2. Repo → **Settings** → **Pages** → Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)**.
3. Site goes live at `https://<username>.github.io/<repo>/` after ~1 minute.

## Local preview

```bash
# any static file server works
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly with `file://` won't work — the video is fetched via `fetch()` which needs http(s).
