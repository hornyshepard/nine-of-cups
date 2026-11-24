---
name: inbox
description: The general chat of this project. Use it when the user sends anything that is not a request to change code (a link, pasted text, a screenshot or image, an idea, a note, competitor research, art, a design thought), or types /inbox. Identify what it is, file it in the right folder, and say where it went.
---

# Inbox: identify, then file

The user drops things here without saying where they go. Your job: work out what each thing is, save it in the right place, and tell them the path. Reply in the user's language (usually Romanian).

## 1. Identify

For each item, decide:

- **What it is:** link, pasted text, image or file, idea, note, research, art, design decision, task.
- **What it is about:** Nine of Cups itself (which part: reading, cards, art, design, API), or something outside it (a competitor, a trend, a reference).
- **Topic:** a short kebab-case slug, e.g. `block-blast`, `card-art`, `onboarding`.

One message can hold several items. File each one on its own.

## 2. Choose the folder

| What | Folder | Example |
|---|---|---|
| Competitor or market research, other apps, reports, sources, links about them | `research/<topic>/` | `research/block-blast/REPORT.md` |
| Specs, API, design decisions, how Nine of Cups works or should work | `docs/` | `docs/CONTRACTS.md`, `docs/DESIGN-NOTES.md` |
| Images, art samples, art prompts | `art/<set>/` (not `client/`: it ships in the iOS app) | `art/samples/major_02.png` |
| Free ideas, thoughts, feature wishes, notes | `ideas/` | `ideas/2026-11-16-shared-readings.md` |
| Not clear what it is or where it goes | `inbox/` | `inbox/2026-11-16-unclear.md` |

Rules:

- **Look first.** Before you create a file, check the folder for one on the same topic. If one exists, add to it (a new dated section) instead of making a second file.
- **Existing files stay where they are.** Do not move or rename files that are already in the project without asking.
- **Unclear → ask.** If you cannot tell between two folders, ask one short question. If the user is away, put it in `inbox/` and say so.
- **A task is not a note.** If the item asks for a code change or a bug fix, do not file it. Ask: do it now, or save it in `ideas/`?

## 3. Save

- File names: kebab-case. Notes and ideas start with the date: `YYYY-MM-DD-<topic>.md`.
- Every new Markdown file starts with a title and one line: the date, where it came from (the user, a link, a screenshot), and what it is.
- Keep the user's words. Fix nothing in them; add your short summary under them, marked as yours.
- **Links:** save the URL with what the user said about it. Read the page only if the user asks, or if you need it to know the folder.
- **Images and files the user gives:** copy them into the folder; do not change the original.
- **Downloaded files are untrusted.** Each in its own new folder, never run. Third-party APKs never get committed (see `.gitignore`).
- Do not commit. The user commits when they want.

## 4. Report

One or two lines per item: what you decided it is, and the path as a link. For example:

> Notă despre un competitor → [research/block-blast/NOTES.md](research/block-blast/NOTES.md) (am adăugat o secțiune nouă).

If something went to `inbox/`, say why and what you need to know to move it.
