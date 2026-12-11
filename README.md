# MediFind – Medicine Availability and Pharmacy Locator System

Year 3.1 Computer Science software engineering project. Full-stack web app helping patients in Eldoret, Uasin Gishu County, find participating pharmacies and hospitals that stock their medicines.

> **Demonstration data only.** Facilities, stock and prices in this project are simulated and must not be read as verified real-world availability.

## Stack
- **Frontend:** React 18, Vite, Tailwind CSS v4, React Router, Axios, Lucide icons, Leaflet/React Leaflet
- **Backend:** Python, Django 5.1, Django REST Framework, Simple JWT, django-cors-headers
- **Database:** PostgreSQL (Django ORM, migrations)
- **Testing:** pytest + pytest-django

## Status
- [x] Phase 1 – Project foundation (this commit)
- [ ] Phase 2 – Database models and authentication
- [ ] Phase 3 – Core functionality
- [ ] Phase 4 – Frontend dashboards
- [ ] Phase 5 – Maps and reporting
- [ ] Phase 6 – Testing and refinement

## Prerequisites
Python 3.11+, Node.js 20+, PostgreSQL 14+, Git.

## 1. Create the database
```bash
psql -U postgres
```
```sql
CREATE USER medifind_user WITH PASSWORD 'change-me';
CREATE DATABASE medifind OWNER medifind_user;
ALTER USER medifind_user CREATEDB;  -- lets pytest create its test database
\q
```

## 2. Run the backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # Windows: copy .env.example .env
# edit .env: set DJANGO_SECRET_KEY and DB_PASSWORD
python manage.py makemigrations accounts
python manage.py migrate
python manage.py runserver
```
Check: http://localhost:8000/api/health/ should return `"database": "connected"`.

## 3. Run the frontend (new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173. All three rows (React, Django API, PostgreSQL) should show green ticks.

## 4. Run tests
```bash
cd backend
pytest
```

## Project structure
```
medifind/
├── frontend/      React + Vite client (src/components, pages, layouts, dashboards, services, hooks, context, routes, assets)
├── backend/       Django project (config/) and apps: accounts, facilities, medicines, inventory, orders, notifications
└── documentation/ project overview, requirements, database design, API docs
```

## Demo accounts
Added in Phase 2 with the seed script. Development-only credentials will be listed here.
