# anjalikaushik20.github.io

Source for my portfolio website: **[anjalikaushik20.github.io](https://anjalikaushik20.github.io/)**

It covers my research, publications, projects and experience in robot learning and machine learning systems. The site is a single static page in plain HTML, CSS and JavaScript, served by GitHub Pages. There is no build step and nothing to install.

## Layout

| Path | Contents |
|---|---|
| `index.html` | All page content |
| `assets/css/site.css` | Styles, including dark mode and phone layouts |
| `assets/js/site.js` | Plays clips only while they are on screen, with pause buttons |
| `assets/images/Projects/` | Figures, posters and clips, one folder per project |
| `assets/images/Publications/` | Photos from talks |
| `assets/images/portrait-2026.jpg`, `logo.png` | Portrait and browser icon |
| `Resume/` | Resume PDFs; the page links to the Research Engineer version |

The rest belongs to an earlier version of the site: `inner-page.html`, `portfolio-details.html`, `assets/html/`, `assets/vendor/`, `assets/css/style.css`, `assets/js/main.js`, `DigitalPortfolio.pdf`, `Resume.pdf` and the other image folders. The current page does not use them. They stay in place because outside links may point to them.

## Preview locally

```bash
python3 -m http.server
```

Run this in the repository folder and open `http://localhost:8000`.

## Add a project

1. Put its images or clips in a new folder, `assets/images/Projects/<name>/`.
2. In `index.html`, find `<section id="projects">` and copy the entry closest to what you need:
   - `<article class="project">` for a full entry with text, links and one image (`class="thumb"`). A block with `class="wide"` below it spans the full width.
   - `<div class="row">` in the "More work" list for a title, date and one or two sentences.
   - `<article class="card">` for a small card with an image.
3. Give every image an `alt` text and `loading="lazy"`.
4. For a clip, copy a `<figure class="clip">` block with its `<video>` tag and write an `aria-label`. The script adds the pause button and uses that label for it.
5. Preview at desktop and phone widths, in light and dark mode, then push to `master`.

Keep existing file names and paths, because other pages and profiles link to them.
