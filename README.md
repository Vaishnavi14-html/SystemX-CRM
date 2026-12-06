# SystemX CRM — Customer Relationship Management Interface & Full-Stack Application

SystemX CRM is a CRM project that began as a multi-page HTML interface prototype. A modern React/Node.js implementation is being added incrementally, beginning with a functional lead-management workflow.

## Project editions

### Original interface prototype

The repository retains its original static HTML pages for dashboard, leads, organizations, users, roles, permissions, reports, devices, and product screens.

**Original technologies:** HTML5, Tailwind CSS 2.2 CDN, JavaScript, Chart.js, and Phosphor Icons.

These pages are a front-end prototype. Their controls should not be interpreted as evidence of persistent backend operations.

### Modern full-stack edition

The new `modern/` folder introduces:

- React 19 and Vite frontend
- Node.js and Express REST API
- SQLite persistence using better-sqlite3
- Lead creation, listing, status updates, and deletion
- API validation and parameterized SQL
- Automated API tests

The current modern edition implements the lead pipeline slice. Authentication, organizations, role-based permissions, reporting, and multi-tenant functionality are not yet implemented.

## Run the modern application

Requirements: Node.js 20+.

```bash
cd modern
npm install
npm run dev
```

- Frontend: http://127.0.0.1:5173
- Backend API: http://127.0.0.1:4000
- Health endpoint: http://127.0.0.1:4000/api/health

## Test and build

```bash
cd modern
npm test
npm run build
```

## Repository layout

```text
README.md                 Project overview and setup
*.html                    Original static CRM interface prototype
modern/
  client/                 React + Vite application
  server/                 Express API, SQLite database, tests
  README.md               Modern edition documentation
```

## Security and known limitations

The modern edition is a local demo and has no authentication, authorization, audit trail, rate limiting, CSRF controls, or tenant isolation. Do not expose it publicly or store real customer data. The original static prototype also has links to some missing add-* pages; these are recorded as legacy UI limitations.

## Roadmap

1. **Current:** React lead pipeline, Express API, SQLite persistence, API tests.
2. **Next:** organization and contact management, search/filtering, pagination.
3. **Security:** authentication, role-based access control, audit logging, rate limiting.
4. **Operations:** PostgreSQL deployment, Docker, CI, API contract documentation, and integration tests.
5. **Analytics:** sales pipeline metrics and dashboard reporting.

**Project status:** Original UI prototype retained; modern full-stack lead-management foundation under development.
