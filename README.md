# Josnin.DEV Portfolio

A static, responsive portfolio and Markdown-powered blog built with Eleventy, Nunjucks, and plain CSS. Eleventy generates the home page, project matrix, blog index, and individual post pages as HTML.

## Getting started

```sh
npm install
npm run dev
```

Eleventy serves the development site at <http://localhost:8080/> and watches source files for changes.

## Add a Field Note

1. Create a Markdown file in `src/blog/`, for example `src/blog/my-new-note.md`.
2. Add front matter and write the article below it:

   ```md
   ---
   layout: layouts/post.njk
   title: My new note
   description: A short description of the article.
   date: 2026-12-24
   tags:
     - AI
     - Developer Tools
   navSection: blog
   permalink: /blog/my-new-note/index.html
   ---

   Introduce the topic here.

   ## Getting started

   Add the practical steps here.
   ```

3. Use a unique permalink. This example publishes at `/blog/my-new-note/`. Keep existing permalinks stable when editing a post so links do not break.
4. Preview the article with `npm run dev`, then run `npm run build`.

Posts appear newest first. The homepage shows the latest three; the Field Notes archive and tag pages paginate automatically. Search includes article titles, descriptions, tags, and content. Reuse existing tags where possible; distinct tags that produce the same URL slug cause the build to fail.

## Add a project

1. Create a Markdown file in `src/projects/`, for example `src/projects/15-my-project.md`.
2. Add the project details in its front matter:

   ```md
   ---
   title: My Project
   description: A short description of what the project does.
   category: ai
   repo: https://github.com/your-name/your-project
   featured: false
   order: 15
   readiness: exploration
   permalink: false
   ---
   ```

3. Choose an existing `category`: `ai`, `scalpel`, `static`, or `systems`. Each maps to a section on the homepage. A new category also needs a section in `src/index.njk`.
4. Set `order` to control the display order (lowest first). `repo` adds a repository link; use `repo: ""` if there is none. `permalink: false` keeps the project as a homepage entry rather than creating a separate page.
5. Optionally set `readiness: production-ready` to show “Production ready” or `readiness: exploration` to show “Experiment”. Omit it to show no status. Featured projects appear in the homepage’s selected AI list only when `category: ai`, `featured: true`, and a repository URL are all present.
6. Preview with `npm run dev`, then run `npm run build`.

## Build and publish

```sh
npm run build
```

The build **deletes and regenerates `_site/`**. Do not edit that directory directly; save any changes you need elsewhere before building. Deploy its generated contents to a static host.

The public URL for canonical links and the sitemap is set in `src/_data/site.json`.
Eleventy generates `sitemap.xml`, `robots.txt`, and the search index during the build.
Field Notes search runs in the browser; project and article pages remain accessible without JavaScript.

The build also creates `_site/404.html`. To serve it for missing pages with Nginx, add this inside the site's existing `server` block, then test and reload Nginx:

```nginx
error_page 404 /404.html;
```

```sh
sudo nginx -t && sudo systemctl reload nginx
```

Ensure the generated `404.html` is present in Nginx's configured document root. Avoid using it as a `try_files` fallback, which can return a successful HTTP status for missing pages. Verify with `curl -i https://josnin.dev/a-page-that-does-not-exist`; the response should have status `404`.

Shared Nunjucks layouts and components live in `src/_includes/`; global styles are in `src/css/site.css`.
