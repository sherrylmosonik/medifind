# Project Overview

MediFind connects patients with participating pharmacies and hospitals in Eldoret so they can check medicine availability, locate facilities on a map and reserve medicines before travelling.

## Architecture
A three-tier, client–server design:

1. **Presentation tier:** a React single-page app (Vite) in `frontend/`. It holds no business rules; it calls the API through one Axios service (`src/services/api.js`).
2. **Application tier:** a Django REST Framework API in `backend/`, split into one Django app per domain module (accounts, facilities, medicines, inventory, orders, notifications). Authentication uses stateless JWT tokens; authorization is role-based (patient, provider, admin).
3. **Data tier:** PostgreSQL, accessed only through the Django ORM and versioned with migrations. Stock changes during reservation confirmation run inside database transactions with row locking to prevent overselling.

The two tiers communicate only over JSON REST endpoints under `/api/`, with CORS limited to the frontend origin.
