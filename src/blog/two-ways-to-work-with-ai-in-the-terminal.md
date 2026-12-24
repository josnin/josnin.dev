---
layout: layouts/post.njk
title: Two ways to work with AI in the terminal
description: Comparing an interactive coding-agent session with a manual chat-to-local-tools workflow.
date: 2026-12-24
tags:
  - AI
  - Terminal
navSection: blog
permalink: /blog/two-ways-to-work-with-ai-in-the-terminal/index.html
---
AI-assisted development does not have to follow a single workflow. A coding agent can bring the conversation into the terminal, while a separate local tool can bridge an existing chat session to a project directory.

## An interactive agent session

[Velocity-Mode](https://github.com/josnin/velocity-mode) provides a Vim-inspired terminal interface. After choosing a supported provider and setting its credential, start `vmode`, enter a task, and press `Ctrl+S`. Proposed workspace actions can be reviewed before approval, and sessions can be resumed locally.

This approach keeps the task, responses, and decisions together in one terminal session. Provider setup and any applicable provider costs still depend on the service selected.

## A manual bridge from chat

[Free-hand](https://github.com/josnin/free-hand) works with a chat assistant that can return its JSON tool-call format. Run `fh init` in a project, use `fh prompt` to generate instructions for the assistant, then start `fh run`. Paste a response and submit it with `END` on a line by itself.

Free-hand validates the response, previews operations that need approval, and saves the results for the next turn. It does not call an AI-provider API, though the separate chat service still has its own terms and limits.

## Choose the boundary that fits

The interactive session is useful when working primarily in a terminal. The manual bridge is useful when continuing in an existing chat interface. In either case, inspect proposed changes and commands before approving them; a convenient interface does not replace judgment or testing.
