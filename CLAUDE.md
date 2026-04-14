# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Activate virtual environment (Windows)
source spendenv/Scripts/activate

# Install dependencies
pip install -r requirements.txt

# Run the dev server (port 5001)
python app.py

# Run tests
pytest

# Run a specific test file
pytest tests/test_auth.py

# Run a specific test
pytest tests/test_auth.py::test_login_success
```

## Architecture

**Spendr** is a Flask expense-tracking web app targeting Indian users (currency: ₹). It is structured as a teaching project — many routes in `app.py` are stubbed with placeholder strings, and `database/db.py` is an empty scaffold waiting to be implemented.

### Key files

- `app.py` — Flask application and all route definitions. Runs on port 5001 with `debug=True`.
- `database/db.py` — Should implement `get_db()`, `init_db()`, and `seed_db()` for SQLite. Currently a placeholder.
- `templates/base.html` — Shared layout: navbar (Sign in / Get started), main content block, footer with Terms/Privacy links, global CSS/JS.
- `static/css/style.css` — Global styles shared across all pages.
- `static/css/landing.css` — Styles specific to the landing page only.
- `static/js/main.js` — Global JS (currently empty).
- `static/js/landing.js` — JS for the landing page video modal.

### Template pattern

All pages extend `base.html` using Jinja2 blocks (`title`, `head`, `content`, `scripts`). Page-specific CSS is loaded via `{% block head %}` and page-specific JS via `{% block scripts %}`.

### Database (planned)

SQLite via Python's built-in `sqlite3`. `get_db()` should return a connection with `row_factory = sqlite3.Row` and `PRAGMA foreign_keys = ON`. Tables and seed data are set up via `init_db()` and `seed_db()` respectively.

### Planned route steps (per in-code comments)

| Step | Route |
|------|-------|
| 3 | `/logout` |
| 4 | `/profile` |
| 7 | `/expenses/add` |
| 8 | `/expenses/<id>/edit` |
| 9 | `/expenses/<id>/delete` |
