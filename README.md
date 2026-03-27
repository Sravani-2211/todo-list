# ✅ To Do List

A clean and minimal browser-based To Do List app built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just the basics done right.

---

## Features

- **Add tasks** — Type a task and click Add (or press the button)
- **Complete tasks** — Check the checkbox to strike through a completed task
- **Delete tasks** — Remove any task instantly with the ❌ button
- **Empty input guard** — Alerts the user if they try to add an empty task

---

## Tech Stack

| Technology | Usage |
|---|---|
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript (Vanilla) | DOM manipulation and interactivity |

---

## Getting Started

No installation or build tools needed.

1. Download or clone the repository
2. Open `index.html` in any browser

That's it — it runs entirely in the browser.

---

## Project Structure

```
todo-list/
├── index.html   # App structure
├── style.css    # Styling
└── index.js     # Logic and interactivity
```

---

## How It Works

- Tasks are dynamically created as `<li>` elements and appended to the list
- Checking the checkbox toggles a `completed` CSS class on the task text (strikethrough)
- Clicking ❌ removes the `<li>` element from the DOM entirely
- Input is trimmed before adding so whitespace-only entries are rejected

---

## Potential Improvements

- [ ] Save tasks to localStorage so they persist on page refresh
- [ ] Allow editing an existing task
- [ ] Filter view: All / Active / Completed
- [ ] Drag to reorder tasks

---

## License

MIT License. Free to use and modify.
