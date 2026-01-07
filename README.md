# Attendly - Event Management Platform

Built for the **ENSAM Casablanca** "Développement Full Stack" module.

Features include user authentication, event creation/booking, and an organizer dashboard.

## Tech Stack

- **Backend:** Django 5, DRF, SimpleJWT, SQLite.
- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7.

## Quick Start

### Backend

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Generate Fake Data

To populate the database with dummy events for testing:

> [!IMPORTANT]
> You must create at least one user account (via the website or admin panel) before running this command, as events need an organizer.

```bash
python manage.py mock_events
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

**Access:** Frontend: `http://localhost:5173` | API: `http://localhost:8000/api`

---

<p align="center">Made with ❤️ by <a href="https://rabraghib.com/">Rabyâ RAGHIB</a></p>
