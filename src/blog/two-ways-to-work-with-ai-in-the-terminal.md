---
layout: layouts/post.njk
title: How to use Velocity-Mode and Free-hand
description: Get started with an interactive coding agent or a manual chat-to-local-tools workflow.
date: 2026-12-24
tags:
  - AI
  - Terminal
navSection: blog
permalink: /blog/two-ways-to-work-with-ai-in-the-terminal/index.html
---
You can work with an AI assistant inside your terminal or connect an existing chat to local tools manually. These examples start with a small, read-only task so you can get familiar with each workflow.

## Option 1: Velocity-Mode

[Velocity-Mode](https://github.com/josnin/velocity-mode) is a coding-agent CLI with a Vim-inspired interface. The Linux installer requires Python 3.11 or newer, Git, and ripgrep (`rg`). Download and review the installer before running it:

```sh
curl -fsSL https://raw.githubusercontent.com/josnin/velocity-mode/main/install.sh -o vmode-install.sh
less vmode-install.sh
sh vmode-install.sh
```

The installer adds `vmode` to `~/.local/bin`; add that directory to your `PATH` if the command is not found. Next, [choose a provider and configure its credential](https://github.com/josnin/velocity-mode/blob/main/docs/USER_MANUAL.md#choose-a-provider). A local Ollama provider does not require an API key; hosted providers may have their own charges or limits.

From the project directory, start an interactive session:

```sh
vmode --workspace .
```

Enter a task such as `Inspect @README.md and summarize the project without making changes`, then press `Ctrl+S`. Replace `README.md` with an appropriate file if needed. Explicit `@` references attach files to the request, so check their contents before sending them to a provider.

Press `Esc` for Normal mode, `Tab` to move between the prompt and results, and `[` or `]` to select a response. For actions requiring approval, review the proposal and press `y` to allow or `n` to deny. Use `:help` for more keys and `:q` to exit.

To find and resume a saved session later:

```sh
vmode --list-sessions
vmode --resume
```

Sessions contain prompts and results, so treat the local session files as sensitive. Start without `--exec` when a task may require interactive approval. See the [Velocity-Mode manual](https://github.com/josnin/velocity-mode/blob/main/docs/USER_MANUAL.md) for provider, workspace, and session details.

## Option 2: Free-hand

[Free-hand](https://github.com/josnin/free-hand) accepts tool calls pasted from a compatible chat assistant. Its installer requires Python 3.14 or newer and Git. Download and review it first:

```sh
curl -fsSL https://raw.githubusercontent.com/josnin/free-hand/main/install.sh -o free-hand-install.sh
less free-hand-install.sh
sh free-hand-install.sh
```

If `fh` is not found, add `~/.local/bin` to your `PATH`. In the project directory, initialize Free-hand and print the instructions and tool schemas:

```sh
fh init
fh prompt
```

Copy the printed instructions into your chat assistant, then ask for a read-only task such as listing the project files. Start a Free-hand session:

```sh
fh run
```

Paste the assistant's JSON response into the `fh>` prompt and enter `END` on a line by itself. Review any proposed file changes or commands before approving them. Free-hand prints and saves the results; copy them back to the chat to continue. Enter `exit` at an empty prompt when finished. If clipboard copying is unavailable, run `fh results` from your shell or open `.free-hand/last-results.json`.

Free-hand does not make AI-provider network requests itself; the separate chat service still has its own terms and limits. See the [Free-hand README](https://github.com/josnin/free-hand#readme) for additional commands and safety details.

## Choose the workflow

Velocity-Mode keeps the conversation in the terminal; Free-hand bridges a separate chat to local tools. In both cases, review proposed actions and avoid sharing secrets in prompts, attached files, or chat responses. For a practical review checklist, see [Keeping AI-assisted work reviewable](/blog/keeping-ai-assisted-work-reviewable/).
