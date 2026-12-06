# SystemX CRM — Interface Prototype

SystemX CRM is a multi-page web interface project that presents a customer relationship management (CRM) workspace. The repository currently contains static HTML pages for CRM-style dashboards and administration screens.

## Pages included

- `index.html` — product/landing page
- `admin-panel.html` — administration overview
- `dashboard.html` — dashboard interface
- `users.html` and `add-user.html` — user management screens
- `leads.html` — lead-management screen
- `orgs.html` — organisation screen
- `permissions.html`, `roles.html`, and `role-permissions.html` — access-control interface screens
- `status.html` — status screen
- `reports.html` — reporting screen
- `devices.html` — device-management screen
- `products.html` — product screen
- `mobile-app.html` — mobile interface overview
- `contact.html` — contact page

## Technology

- HTML5
- Tailwind CSS 2.2 via CDN
- Chart.js via CDN on the dashboard
- Phosphor Icons via CDN on interface pages
- Inline CSS and JavaScript in the HTML documents

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Vaishnavi14-html/SystemX-CRM.git
   ```
2. Open the repository folder.
3. Open `index.html` in a browser.

The current repository is static HTML. No package installation or build command is defined.

## Current scope and limitations

This repository should currently be described as a **front-end interface prototype**, not a complete CRM platform.

The repository tree does not contain a backend service, database schema, API implementation, authentication service, or a dedicated test suite. UI labels and controls that describe CRM operations should not be interpreted as evidence that those operations persist data or enforce permissions on a server.

A local-link review also identified references to pages that are not currently present:

- `add-lead.html` (linked from `leads.html`)
- `add-org.html` (linked from `orgs.html`)
- `add-permission.html` (linked from `permissions.html`)
- `add-product.html` (linked from `products.html`)
- `add-role.html` (linked from `roles.html`)
- `add-status.html` (linked from `status.html`)

These links should be implemented or corrected in a future change.

## Planned improvements

- Repair or remove links to missing pages.
- Separate shared CSS and JavaScript from individual HTML files.
- Make navigation and interactive controls keyboard-accessible.
- Add responsive navigation for smaller screens.
- Implement a backend API and database only if the project scope requires real data persistence.
- Add authentication and server-side role/permission enforcement before describing the project as secure or multi-user.
- Add UI and integration tests for implemented behaviour.

## Project status

**Status:** Static multi-page CRM interface prototype.

The screens demonstrate a CRM product concept and UI structure. Backend functionality, persistent data, and production security have not been verified or implemented in this repository.
