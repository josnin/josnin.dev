---
layout: layouts/post.njk
title: Reactivity without the runtime
description: Keeping reactive UI behavior close to the browser and easy to reason about.
image: /images/blog/reactivity-without-the-runtime.svg
date: 2026-09-28
tags:
  - ScalpelJS
  - Reactivity
navSection: blog
permalink: /blog/reactivity-without-the-runtime/index.html
---
Reactive interfaces do not need to hide the browser. The useful question is how little machinery can connect a state change to the DOM nodes that depend on it.

## Keep the update path visible

With fine-grained reactivity, a value can notify only the parts of a view that read it. That keeps updates narrow, while ordinary Web Components continue to define the browser-native boundaries of an application.

```js
const count = signal(0)
effect(() => {
  counter.textContent = count.value
})
```

The example is intentionally small: state, a dependency, and a visible update. The design challenge is making disposal, scheduling, and component lifecycle behavior just as understandable.

## A cohesive set of tools

ScalpelJS brings together Web Component patterns and surgical DOM updates. Redgin provides the reactive engine; companion libraries can handle state, routing, forms, and project setup without requiring application code to abandon plain JavaScript.

The goal is not to avoid abstractions. It is to make each abstraction earn its place and remain inspectable when a production issue reaches the browser.
