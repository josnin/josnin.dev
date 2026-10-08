---
layout: layouts/post.njk
title: A static generator with room to grow
description: Drawing a practical boundary between a generator core and its plugin ecosystem.
image: /images/blog/a-static-generator-with-room-to-grow.svg
date: 2026-09-14
tags:
  - Pyjan26
  - Static Sites
navSection: blog
permalink: /blog/a-static-generator-with-room-to-grow/index.html
---
A static site generator has a straightforward job: turn source content and templates into files that can be served efficiently. The harder part is deciding what belongs in the core and what should remain optional.

## Keep the common path direct

The core should make the simplest useful site easy to build and preview. Configuration, error messages, and output should stay predictable so that contributors can understand what happened without tracing a hidden pipeline.

Pyjan26 is a Python-based static site generator with an official plugin ecosystem. Plugins give projects room to add behavior without making every installation carry every possible feature.

## Treat extension points as product surface

An extension system is useful only when its boundaries are clear. Plugin authors need stable inputs and outputs, understandable failure behavior, and a way to test their work independently.

The aim is to keep the generator small enough to reason about while letting real site requirements grow around it. That balance is ongoing engineering work, not a one-time architecture diagram.
