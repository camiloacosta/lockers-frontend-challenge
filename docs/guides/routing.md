# Routing and protected routes

We keep **protected** (authenticated) routes inside a route group and **login** (and other public routes) outside it. Middleware and layout redirects enforce the boundary.

## Structure

- **Admin**: Protected routes live under `admin/(dashboard)/...`. Public routes like `admin/login` stay outside `(dashboard)`.
- **Client**: Protected routes live under `(client)/(app)/...`. Public routes like `(client)/login` stay outside `(app)`.

Route groups `(dashboard)` and `(app)` do not change the URL: `/admin/lockers` and `/orders` are the paths users see.

## Why

- One place for the auth check: the layout inside the group redirects unauthenticated users to the right login page.
- Clear split between “needs session” and “public” so new routes go in the right place.
- Login pages share the same parent layout as the rest of the area (`(client)` or `admin`) but are not behind the protected layout.

## Adding routes

- **Protected** (requires session): Add under `admin/(dashboard)/...` or `(client)/(app)/...`. The layout will redirect when not authenticated.
- **Public** (e.g. login, signup): Add next to the group (e.g. `admin/login`, `(client)/login`), not inside `(dashboard)` or `(app)`.

## Enforcement

- **Middleware**: Can redirect by path (e.g. send unauthenticated users away from `/admin/*` or client protected paths). See `src/middleware.ts`.
- **Layout**: The `(dashboard)` and `(app)` layouts call `hasRole` and `redirect()` so even if middleware is bypassed, server-rendered protected pages still require the right role.
