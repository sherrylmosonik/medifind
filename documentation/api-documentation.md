# API Documentation

Base URL (development): `http://localhost:8000/api`

## GET /health/
Public. Confirms the API is running and can reach PostgreSQL.

**200 OK**
```json
{ "service": "medifind-api", "status": "ok", "database": "connected", "engine": "postgresql" }
```
**503 Service Unavailable** is returned with `"status": "degraded"` and `"database": "unavailable"` when the database cannot be reached.
