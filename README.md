# Task List UI

A small task list application, built up one task at a time as part of the internship assignment.

Each task is delivered as its own pull request:

| Task | Description | Status |
| --- | --- | --- |
| 1 | Semantic HTML5 structure and basic CSS styling | Done |
| 2 | JavaScript form submission handling | Done |
| 3 | Basic backend server | Done |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup using semantic HTML5 elements |
| `styles.css` | Layout and styling (Flexbox + Grid) |
| `main.js` | Form submission handling |
| `server.js` | Express backend server |
| `package.json` | Backend dependencies and the `start` script |

## Semantic structure

The page is built from semantic elements rather than generic containers:

- `<header>` — page title and tagline
- `<main>` — the primary content region
- `<section>` — one for the add-task form, one for the task list, each labelled by its own heading
- `<form>` with `<label>`, `<input>`, `<select>` and `<button>` — the task entry controls
- `<ul>` / `<li>` — the task list
- `<time datetime="…">` — machine-readable due dates
- `<footer>` — page footer

Every input is paired with a `<label>` via `for`/`id`, and each `<section>` is tied to its heading with `aria-labelledby`.

## Layout and styling

- The page is centered with Flexbox on `<body>` (`align-items: center`) and a `max-width` on the header, main and footer.
- The form uses CSS Grid — a two-column layout where the task name spans the full width.
- Each task row uses Flexbox so the label absorbs the leftover space and the priority badge and due date stay aligned to the right.
- Colors, spacing and radii are defined once as CSS custom properties in `:root`.
- A media query collapses the form to a single column below 480px.

## Form submission

`main.js` attaches a `submit` listener to the form. On submission it calls
`event.preventDefault()` so the browser does not reload the page, reads the
entered values, and logs them to the browser console. Empty submissions are
skipped with a warning, and the form is reset afterwards.

Open the browser devtools console (F12) to see the logged output.

## Backend server

An Express server lives in `server.js`. It listens on port `3000` by default
(override with the `PORT` environment variable) and exposes one test endpoint:

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/` | `200` — `{ "message": "Server is running" }` |

Any other path returns `404` with `{ "error": "Not found" }`.

Install the dependencies and start it:

```sh
npm install
npm start
```

Then check the endpoint:

```sh
curl http://localhost:3000/
# {"message":"Server is running"}
```

The front end is not served by this server yet — it is still opened directly
as a file. Connecting the two comes in a later task.

## Running the front end

No build step or dependencies. Open `index.html` in a browser:

```sh
open index.html
```

Or serve it locally:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.
