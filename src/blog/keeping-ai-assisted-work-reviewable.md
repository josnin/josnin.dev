---
layout: layouts/post.njk
title: Keeping AI-assisted work reviewable
description: A practical checklist for reviewing AI-proposed edits and commands before they reach your workspace.
date: 2026-12-24
tags:
  - AI
  - Developer Tools
navSection: blog
permalink: /blog/keeping-ai-assisted-work-reviewable/index.html
---
An AI assistant can suggest a useful change quickly. Before allowing it to edit files or run commands, establish what is already in your workspace and review each proposed action.

## 1. Check the starting state

In a Git repository, inspect the existing work before starting:

```sh
git status --short
git diff
git diff --cached
```

`git diff` shows unstaged changes to tracked files; `git diff --cached` shows staged changes. Untracked files appear in `git status`, but not in those diffs. Inspect them separately when relevant, without exposing secrets. Knowing the starting state helps you avoid attributing existing work to the assistant or accidentally including it in a later commit.

## 2. Start with a narrow request

Ask the assistant to inspect the relevant files and explain a small proposed change before asking it to edit. For example: “Read the project README and describe where the configuration lives; do not make changes.” Do not include credentials or private data in a prompt or file sent to a provider.

## 3. Review the proposed action

For an edit, read the diff and check that the affected paths and changes match the task. For a command, read the entire command and its arguments, including any network access or changes outside the intended scope. Deny an action you do not understand and ask for an explanation or a narrower proposal.

In [Velocity-Mode](https://github.com/josnin/velocity-mode), writes, commands, Git staging, and commits require approval; press `y` to allow or `n` to deny. [Free-hand](https://github.com/josnin/free-hand) previews edits and new files, or shows the exact command, before operations that require approval. Its chat-to-tool workflow is explained in [How to use Velocity-Mode and Free-hand](/blog/two-ways-to-work-with-ai-in-the-terminal/).

## 4. Verify before finishing

After an approved change, inspect `git status` and the relevant diffs again. Run tests appropriate to the change, review any failures, and select only the intended files if you decide to stage or commit.

Approval is a checkpoint, not a guarantee of safety. A change can still be incorrect or affect something outside the area being edited, and these tools are not a substitute for an operating-system sandbox.
