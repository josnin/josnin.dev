# Project Instructions

## Stack

* Eleventy (11ty)
* Nunjucks
* Markdown
* Plain CSS
* npm
* Static site

## Structure

* `src/` — site source
* `src/_includes/` — layouts and components
* `src/_data/` — global data
* `src/projects/` — open-source projects
* `src/blog/` — blog posts
* `src/css/` — styles
* `_site/` — generated output

## Rules

* Keep the site simple and static.
* Prefer standard Eleventy conventions.
* Keep content separate from presentation.
* Reuse Nunjucks layouts/components.
* Use semantic HTML and accessible navigation.
* Avoid unnecessary dependencies.
* No frontend framework.
* No client-side JavaScript unless explicitly required.
* Do not over-engineer.

## Content

Projects and blog posts are Markdown with front matter.

Projects:

* `title`
* `description`
* `repo`
* `featured`
* `order`

Posts:

* `title`
* `description`
* `date`
* `tags`

## Commands

* `npm run dev` — local development
* `npm run build` — production build

## Changes

Before adding dependencies or abstractions, check whether Eleventy/Nunjucks/Markdown already solves the problem.

After changes, run `npm run build` and fix errors.
