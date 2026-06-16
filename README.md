# Codex Developer Portfolio

A compact, zero-dependency web project built as a GitHub-ready sample for a
Codex developer application.

The app presents a concise engineering portfolio and includes a small
interactive workflow board for planning Codex-assisted tasks. It is intentionally
plain HTML, CSS, and JavaScript so reviewers can open the project immediately,
read the code quickly, and understand the development approach without a build
step.

## Why this project exists

This repository is designed to show how I approach AI-assisted software work:

- turn a broad goal into a reviewable product surface
- inspect and follow existing constraints before changing code
- keep implementation small, readable, and easy to verify
- explain the workflow clearly for another developer or reviewer

## Features

- Responsive portfolio page
- Interactive task board with Plan, Build, and Verify stages
- Accessible semantic markup
- No package manager or framework required
- GitHub Pages friendly static structure

## Run locally

Open `index.html` in a browser.

For a local server, run:

```bash
python3 -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## Suggested GitHub Pages setup

After pushing this repository to GitHub:

1. Open the repository settings.
2. Go to Pages.
3. Choose the default branch and root directory.
4. Save, then wait for GitHub Pages to publish the site.

## Application note

This project is deliberately small. The goal is not to prove framework
complexity; it is to demonstrate judgment, product clarity, readable code, and
a Codex-friendly development loop.
