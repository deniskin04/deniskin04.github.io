# vdeniskin.com

Personal research portfolio of Slava Deniskin, PhD. Plain Jekyll, no theme, no JS framework.

## Edit content

| What | Where |
|---|---|
| Name, email, social IDs, résumé PDF, nav | `_config.yml` |
| Home page (hero, highlights, process, toolkit) | `index.html` |
| Case studies (one Markdown file each, ordered by `order:`) | `_work/*.md` |
| Case-study charts & diagrams | `_includes/figures/*.html` |
| Card thumbnails | `_includes/thumbs/*.svg` |
| CV page content | `_data/cv.yml` |
| About / Contact | `about.html`, `contact.html` |
| Styles (light + dark) | `assets/css/main.scss` |
| Old URLs → new pages | `redirects/` |

To show a résumé download button, put the PDF in `assets/pdf/` and set `resume_pdf:` in `_config.yml`.

## Run locally

```sh
bundle install
bundle exec jekyll serve   # http://127.0.0.1:4000
```

Pushing to `main` builds the site with GitHub Actions and publishes `_site` to the `gh-pages` branch (custom domain in `CNAME`).
