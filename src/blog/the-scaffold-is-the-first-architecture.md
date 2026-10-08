---
layout: layouts/post.njk
title: The scaffold is the first architecture
description: "A project generator does more than create files: it introduces a set of defaults."
image: /images/blog/the-scaffold-is-the-first-architecture.svg
date: 2026-09-21
tags:
  - Tooling
  - Developer Experience
navSection: blog
permalink: /blog/the-scaffold-is-the-first-architecture/index.html
---
A project generator makes architectural choices before an application has any domain logic. Its folder structure, scripts, and starter code teach the team how the pieces are expected to fit together.

## Defaults should be legible

Good defaults shorten the path to a running project. They should also be easy to find, understand, and change. When generated code obscures its own decisions, the first successful build can turn into long-term friction.

For `create-scalpeljs`, the scaffold is part of the wider Web Component ecosystem. It should make a useful starting point while keeping the resulting application close to the platform and readable as ordinary JavaScript.

## Optimize for the next edit

The best template is not necessarily the one with the fewest files. It is the one where a developer can confidently make the next change: add a route, replace a component, or choose a different build setting without having to reverse engineer the generator.

That makes templates a form of documentation. Every generated line demonstrates a convention that users may carry into their own codebases.
