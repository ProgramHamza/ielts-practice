# IELTS Practice

A free, static IELTS Academic practice site. No accounts, no build step, no tracking. Your answers are saved only in your own browser (localStorage).

**Live site:** https://programhamza.github.io/ielts-practice/

## What is in it

| Section | What you get |
|---|---|
| **Writing** | 11 full tasks: 6 Task 1 (bar chart, line graph, pies, maps, process, activities chart) and 5 Task 2 (opinion, discussion, problem and solution, advantages and disadvantages, two-part question). Each has a timer (20 or 40 minutes with phase prompts), a live word counter, common-slip warnings, a checklist, a model answer you unlock after writing, and a four-criteria self-marking panel. |
| **Drills** | 79 short exercises in two sets: shorten, one sentence, overview, combine, fix the error, expand, introductions, Task 2 paragraphs. |
| **Speaking** | Part 1, 2 and 3 practice with a preparation timer, a 2-minute talk timer, optional local-only voice recording, and a self-review checklist. |
| **Cheat sheets** | Writing essentials, a Task 1 phrase bank, a Speaking sheet. Printable. |
| **Downloads** | A Task 1 practice pack (PDF). |

## Run it locally

No install needed. From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000/. (Opening `index.html` directly also works, except for the shared top bar in some browsers.)

## Structure

```
index.html            home
writing/              hub, task engine (task.html + task.js), task data (tasks.js), chart images
drills/               hub, set-1.html, set-2.html (self-contained)
speaking/             speaking practice (self-contained)
cheatsheets/          three printable sheets
downloads/            PDF pack
assets/               shared css, nav bar, small helpers
```

To add a writing task, append an object to `TASKS` in `writing/tasks.js` (see the existing entries for the fields). It appears on the writing hub automatically.

## Notes

- Unofficial study material. Not affiliated with IELTS, the British Council, IDP or Cambridge.
- Charts and prompts are original and written for practice, they are not real test questions.
- Self-marking estimates are rough guides, not official scores. Get a teacher or an examiner to mark your writing and speaking when you can.
