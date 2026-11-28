# The Witness Within (static site)

Plain HTML/CSS/JS. No build step. Open index.html in a browser, or run `python -m http.server` here.

## Easy edits
- **Videos** (order, add, remove): edit `data/videos.js`. One line per video: `["YouTubeID", "Title"],`. Top line shows first.
- **Audio talks**: edit `data/audio.js`. One line per episode: `[number, "Title", "Date", "mp3 URL"],`.
- **Text pages**: edit `index.html`, `about.html`, `books.html`, `contact.html`, `glossary.html` directly.
- **Essays**: `essays/*.html` (list in `essays.html`).
- **Look and feel**: `css/style.css`.

`_old/` (ignored by git) holds the original HTTrack mirror and large audio files.
