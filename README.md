# eliasborer.ch

Personal CV site. Plain HTML, CSS and a few lines of JavaScript. No build step, no dependencies, no tracking.

| File | What it is |
| --- | --- |
| `index.html` | All content |
| `styles.css` | Design, colours (light + dark), animations |
| `main.js` | Word-by-word intro, scroll reveals, timeline progress, Basel clock, copy button |
| `fonts/` | Inter (self-hosted, OFL licence) |

## Preview

```sh
python3 -m http.server 4848
```

Open http://localhost:4848.

## Publish

Runs manually: GitHub → Actions → **Publish** → Run workflow. Pages source must be set to "GitHub Actions".
