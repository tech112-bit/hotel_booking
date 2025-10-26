1 — Project scope & core features

Core scope

Mobile App (WebView) + Responsive Website

Google Sign up / Log in (OAuth)

Reservation flow (search rooms, view availability, book)

OTP notification for critical actions (booking confirmation, login OTP)

Admin panel for hotels and system admins

Payment integration (placeholder for later: integrate gateway)

Email/SMS notifications (booking, cancellation, OTP)

Simple analytics and booking reports

MySQL backend + REST API endpoints (PHP)

User roles

Guest / Customer

Hotel / Property Manager

System Admin

2 — High-level modules / pages

Public: Home, Search, Room list, Room detail, Login/Register (Google), Booking flow, Payments (placeholder), Contact

User: Dashboard, My bookings, Profile, Cancel/modify booking

Hotel: Dashboard, Manage rooms, Availability calendar, Bookings list

Admin: Manage hotels, Users, Site settings, Reports

Auth: OTP flows, Google OAuth

Notifications: SMS/Email/OTP queue

API: REST endpoints consumed by WebView app / JS front-end

3 — Database (MySQL) — core tables (brief)

users (id, name, email, phone, google_id, role, password_hash, created_at)

hotels (id, owner_id, name, address, city, rating, created_at)

rooms (id, hotel_id, room_type, price, capacity, description)

room_inventory / availability (room_id, date, status, price_override)

bookings (id, user_id, hotel_id, room_id, check_in, check_out, total_price, status, created_at)

payments (id, booking_id, amount, method, status, tx_ref)

otps (id, user_id, phone, code, expires_at, purpose)

notifications (id, type, to, payload, status, sent_at)

sessions, logs, admin_settings, etc.

4 — API endpoints (examples)

POST /api/auth/google — Google sign-in

POST /api/auth/otp/send — send OTP

POST /api/auth/otp/verify

GET /api/hotels — search hotels

GET /api/hotels/:id/rooms — list rooms & availability

POST /api/bookings — create booking

GET /api/bookings/:id

POST /api/payments — placeholder / webhook

GET /admin/reports/bookings

5 — Maintainable folder structure

Below is a clear single-repo structure for PHP (procedural/organized) + JS front-end. Keep business logic separated from presentation and DB layers.

hotel-booking/                    # repo root
├─ README.md
├─ composer.json                  # optional if using composer libraries
├─ public/                        # webroot for apache/nginx
│  ├─ index.php
│  ├─ css/
│  ├─ js/
│  └─ assets/
├─ src/
│  ├─ config/
│  │  └─ config.php               # DB credentials, env reading
│  ├─ bootstrap.php               # init, sessions, autoload
│  ├─ routes.php                  # map URLs to controllers
│  ├─ controllers/
│  │  ├─ AuthController.php
│  │  ├─ BookingController.php
│  │  ├─ HotelController.php
│  │  └─ AdminController.php
│  ├─ models/
│  │  ├─ User.php
│  │  ├─ Hotel.php
│  │  └─ Booking.php
│  ├─ services/
│  │  ├─ GoogleAuthService.php
│  │  ├─ OTPService.php
│  │  ├─ NotificationService.php
│  │  └─ PaymentService.php      # payment gateway wrapper
│  ├─ repositories/               # DB access layer, prepared statements
│  │  ├─ UserRepository.php
│  │  └─ BookingRepository.php
│  ├─ views/                      # template files (plain PHP templates)
│  │  ├─ public/
│  │  ├─ user/
│  │  └─ admin/
│  └─ api/                        # API controllers (return JSON)
│     └─ v1/
│        ├─ AuthApi.php
│        └─ BookingApi.php
├─ mobile-webview/                # simple webview adapters if needed
│  └─ manifest/                   # any appmanifest or docs
├─ scripts/                       # helper scripts, DB seed, migrations
│  └─ migrate.sql
├─ tests/                         # unit/integration tests
│  └─ phpunit.xml
├─ docs/                          # API docs, design docs
└─ docker/                        # optional docker files for dev
   ├─ Dockerfile
   └─ docker-compose.yml


Notes on structure

Keep controllers thin: call services which do business logic.

Repositories handle all DB queries (prepared statements) — helpful for testing and preventing SQL injection.

Keep public/ as only web-accessible dir. All other code should be outside webroot.

Use environment variables (config.php reads .env) for secrets.

6 — Frontend (Next.js)

Overview

Move the frontend from the current Vite + vanilla JS setup to a Next.js app using the App Router and TypeScript. This enables server-side rendering for SEO, built-in routing, easy API proxying, and a straightforward deployment to Vercel.

Recommended stack

- Next.js (App Router) + TypeScript
- Tailwind CSS (styling) and optional shadcn/ui or Radix for components
- React Query (TanStack Query) for data fetching and caching
- React Hook Form + Zod for forms and validation
- NextAuth.js with Google provider for OAuth session handling
- SWR/React Query for lightweight caching (pick one)

Project setup (already initialized in `frontend/`)

```powershell
cd frontend
npm install        # installs Next.js, Tailwind, React Query, NextAuth, etc.
npm run dev        # open http://localhost:3000
```

Key packages are preconfigured: Next.js App Router, Tailwind CSS, TanStack Query, NextAuth (Google provider), Axios, React Hook Form, and Zod. Update `package.json` to add new UI libraries as needed.

Next.js folder layout (suggested)

frontend/
	├─ app/                # App Router pages and layout
	│  ├─ layout.tsx
	│  ├─ page.tsx         # home
	│  ├─ hotels/
	│  │  ├─ page.tsx      # /hotels
	│  │  └─ [id]/page.tsx # /hotels/[id]
	│  ├─ dashboard/page.tsx
	│  └─ admin/...        # admin pages
	├─ components/         # shared React components
	├─ lib/                # api client, react-query setup
	├─ styles/             # global styles (tailwind)
	├─ pages/api/          # server-side API routes (optional proxy)
	├─ public/             # static assets
	└─ next.config.js

API proxy / rewrites (development)

Use Next.js rewrites to proxy requests to your backend during development so you can call `/api/*` or `/backend/*` without CORS issues. Add this to `next.config.js`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
	async rewrites() {
		return [
			{
				source: '/api/:path*',
				destination: 'http://localhost:8000/:path*',
			},
		];
	},
};
module.exports = nextConfig;
```

Authentication (NextAuth + Google)

- Use NextAuth for session + provider handling.
- Configure a backend API route (e.g., `/api/auth/session`) if you need server-verified tokens sent to the PHP backend. Alternatively keep sessions cookie-based and have PHP read the session cookie if both apps share domain.
- Required env vars:
	- NEXTAUTH_URL=http://localhost:3000
	- NEXTAUTH_SECRET=<random>
	- GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (for NextAuth Google provider)

Migration mapping (from current Vite files)

- `src/js/main.js` -> `app/layout.tsx` + `app/page.tsx` + client-side hooks/components
- `src/js/booking.js` -> `lib/api/booking.ts` (axios client) + hooks like `useCreateBooking`
- `src/js/auth.js` -> `lib/auth.ts` + NextAuth integration
- `src/js/router.js` -> Next.js routes (folder-based)
- `src/js/admin.js` -> `app/admin/*` pages and `components/admin/*`

Current implementation checklist

1. Next.js App Router lives directly in `frontend/app` (layout, home, hotels list/detail, providers).
2. Tailwind styles are loaded via `frontend/styles/globals.css`; legacy Vite CSS remains in `src/css/base.css` for reference only.
3. `frontend/lib/api.ts` wraps Axios with the backend base URL (`NEXT_PUBLIC_BACKEND_URL` env override).
4. React Query provider is registered in `app/layout.tsx` via `lib/queryClient.tsx`.
5. Auth UX (Google sign-in/out) is handled by `app/components/AuthHeader.tsx` and NextAuth configuration under `pages/api/auth`.
6. Hotel pages fetch server-side using `fetch` with `cache: 'no-store'` to stay fresh against the PHP API.
7. Update README/runbooks to point to `npm run dev`, `npm run build`, and `npm run start` for this Next.js app.

Helpful code snippets

Axios client (`lib/api.ts`):

```ts
import axios from 'axios';

export const api = axios.create({ baseURL: '/api' });

export const loadHotels = () => api.get('/v1/hotels').then(r => r.data);
```

React Query setup (`lib/queryClient.tsx`):

```tsx
'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }){
	const [qc] = useState(() => new QueryClient());
	return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
```

Try it (dev)

```powershell
cd frontend
npm run dev
# open http://localhost:3000
```

Deployment

- Deploy `frontend` to Vercel for easiest integration with Next.js. Set environment vars (NEXTAUTH_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID/SECRET, BACKEND_URL).
- Or build and serve statically behind a reverse-proxy that routes `/api` to the PHP backend.

Notes & trade-offs

- Using NextAuth simplifies login and session management but duplicates some logic currently in the PHP-based Google flow; decide whether to fully migrate auth to Next.js (recommended) or keep PHP as the auth authority and make Next.js pass through ID tokens.
- Rewrites keep local development simple. In production, configure the frontend to call the public backend URL or proxy API requests at the CDN/Nginx level.

Iteration timeline suggestion

- Day 1: Align layout, navigation, and theming (done — gradient shell + AuthHeader in place).
- Day 2: Wire booking creation + mutations from the hotels detail page and surface success/error states.
- Day 3: Flesh out user dashboards (my bookings, profile) and secure them behind NextAuth session checks.
- Day 4: Build admin views (inventory controls, booking exports) and sync with PHP admin APIs.

7 — Security & Best Practices

Use parameterized queries and prepared statements to prevent SQL injection.

- PDO is configured to disable emulated prepares and multi-statement execution (see `src/config/Config.php`) to block stacked-query attacks.

- Schema seeds enforce uniques on `(owner_id, name)` and `(hotel_id, room_type)` so repeated migrations stay idempotent and avoid data drift.

Hash OTPs or limit their lifetime (short TTL).

HTTPS in production.

Rate-limit OTP and login attempts.

Sanitize all user inputs on the server.

Verify Google OAuth ID tokens on the backend.

Log key actions without storing sensitive data.

Protect against CSRF and XSS attacks.

8 — Testing & Quality Assurance
Automated

Unit tests for PHP services and repositories

Frontend component tests (Jest/Vitest)

API integration tests using Postman or Newman

Manual QA

Booking flow (search → book → OTP → confirm)

Responsive design testing (WebView, mobile, desktop)

Cross-browser compatibility

Edge cases (date overlaps, double bookings)

9 — Deployment & Environments
Environments

Development

Staging

Production

Backend

PHP REST API (Apache/Nginx)

MySQL database with daily backups

Frontend

Deployed via Vercel, Netlify, or Dockerized Nginx

Uses environment variable for backend API base URL

Automation

CI pipeline (GitHub Actions or Git hooks)

Scheduled cron jobs for:

Cleaning expired OTPs

Processing notification queue

Generating reports

10 — Documentation Deliverables

README.md — setup and installation steps

API Reference — endpoint list with sample requests/responses

Deployment Guide — environment setup and configuration

Maintenance Notes — how to:

Update OTP expiry

Add room types

Configure email or SMS gateway

UI Flow Diagrams — user journeys and admin workflows
