# SystemX CRM — React + Node.js Full-Stack Edition

This folder contains the modern full-stack implementation being introduced alongside the original static HTML CRM prototype.

## Current v0.1 scope

- React 19 + Vite single-page lead-management interface
- Node.js + Express REST API
- SQLite persistence through better-sqlite3
- Lead creation, listing, status updates, and deletion
- Server-side input validation and parameterized SQL statements
- Node test-runner API tests
- Vite development proxy for `/api`

The application currently implements the **lead pipeline slice** only. Authentication, organizations, role-based access control, reports, and other CRM modules remain future work.

## Run locally

Use Node.js 20+.

```bash
cd modern
npm install
npm run dev
```

- React UI: http://127.0.0.1:5173
- API: http://127.0.0.1:4000
- API health: http://127.0.0.1:4000/api/health

The SQLite database is created automatically at `modern/server/data/systemx.sqlite`. Set `DB_PATH` to use another local path. The database file is ignored by Git.

## Test and build

```bash
cd modern
npm test
npm run build
```

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service health |
| GET | `/api/leads` | List leads |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id` | Update lead status |
| DELETE | `/api/leads/:id` | Delete a lead |

## Security and production gaps

This is a local learning implementation. It does not include authentication, authorization, audit logging, rate limiting, CSRF protection, or multi-tenant isolation. Do not expose it publicly or enter real customer data. Before production use, add authentication, permission checks, request throttling, audit events, backups, and a managed database.
