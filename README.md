# Bipasha Biswas · Portfolio

This project uses HTML, CSS and JavaScript. The five pages in `preview/` are ready to run. No package installation or build is needed.

**Personal documents** — The résumé, school results and preview images in `preview/media/` contain personal details. Keep this archive private. Before publishing, review the documents and replace or remove sensitive PDFs and their previews. Anyone with access to the site can download its files, even if you hide a link.

## Preview locally

Extract the entire ZIP. Open a terminal in the folder containing this guide and run one of these commands with Python 3.

**Windows**

```sh
py -3 -m http.server 3000 --bind 127.0.0.1 --directory preview
```

**macOS or Linux**

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory preview
```

Open [the portfolio](http://127.0.0.1:3000/) in your browser. Press Ctrl+C in the terminal to stop the server. A local web server lets the browser load the fonts, portrait mask, media and page history correctly. You can also serve the `preview/` folder with VS Code Live Server.

Scroll from Introduction through Selected Work, My Resume, Pinterest Mood Board and Thank You. Use the sound button to enable the music. The pause button controls the backgrounds. Reduced motion uses the matching stills. Click the résumé or either board result to check the reader and downloads.

## Make changes

| To change | Edit |
| --- | --- |
| Projects, media, documents, audio tracks and the Bhubaneswar clock | `preview/portfolio.js` |
| Style, responsiveness and stacked transitions | `preview/style.css` and `preview/stack.css` |
| Video playback, project cards and document reader | `preview/site.js` |
| Audio and page transitions | `preview/sound.js` and `preview/stack.js` |
| Page content, order or shared layout | `pages/*.html`, `pages/pages.json` and `pages/shell.html` |

Refresh the browser after changing files inside `preview/`. When editing page templates in `pages/`, run `python3 build-pages.py` on macOS or Linux, or `py -3 build-pages.py` on Windows. The script regenerates all five HTML files in `preview/`, overwriting direct edits to those HTML files.

Keep the résumé PDF and `resume-page.svg` in sync. For a new single-page PDF of the same size, you can use Poppler from the project root.

```sh
pdftocairo -svg preview/media/Bipasha-Biswas-Resume.pdf preview/media/resume-page.svg
```

Update both corresponding version values after `?v=` in `preview/portfolio.js` so returning visitors receive the new files. Each board result has a PDF and two JPEG page previews.

## Hosting

After reviewing personal documents, use `preview/` as the static web root. Keep its folder structure intact. The page templates currently request `noindex`. This is a search engine preference and provides no access protection. Project demos, case studies and social profiles remain external links. The font licenses are in `preview/media/`.
