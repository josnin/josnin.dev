# Josnin.DEV Portfolio

A static, responsive portfolio and Markdown-powered blog built with Eleventy, Nunjucks, and plain CSS. Eleventy generates the home page, project matrix, blog index, and individual post pages as HTML.

## Getting started

```sh
npm install
npm run dev
```

Eleventy serves the development site and watches source files for changes.

## Production build

```sh
npm run build
```

The generated site is written to `_site/`. Deploy the contents of that directory to a static host.

The public URL for canonical links and the sitemap is set in `src/_data/site.json`.
Eleventy generates `sitemap.xml`, `robots.txt`, and the search index during the build.
Field Notes search runs in the browser; project and article pages remain accessible without JavaScript.

## Content and layout

- Add or edit project records as Markdown files in `src/projects/`, with front matter for `title`, `description`, `repo`, `featured`, and `order`.
- Add blog posts as Markdown files in `src/blog/`, with `title`, `description`, `date`, and `tags` front matter.
- Shared Nunjucks layouts and components live in `src/_includes/`.
- Global styles live in `src/css/site.css`.

The project disclaimer and monochrome visual system are shared across the home page, blog index, and post pages.
