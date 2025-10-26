## Frontend – Online Hotel Booking Service

Next.js App Router frontend for the booking platform. It renders the public hotel catalogue, user dashboards, and admin surfaces while talking to the PHP REST API.

### Prerequisites
- Node.js 18+
- Backend API available at `http://localhost:8000` (override with env var)

### Installation & local development
```bash
npm install
npm run dev
# open http://localhost:3000
```

### Environment variables
Create a `.env.local` with:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-random-string
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
# Optional: flip to "true" to run the UI entirely against fake in-memory data
NEXT_PUBLIC_USE_MOCK_DATA=false
```

### Available scripts
- `npm run dev` – Next.js dev server
- `npm run build` / `npm run start` – production build & serve
- `npm run lint` – ESLint
- `npm run test` – Vitest unit/component suite

### Testing
- Component coverage lives under `__tests__/` (see `HotelsGrid.test.tsx`).
- Lightweight smoke tests for backend integration helpers are under `tests/`.
- Run `npm run test -- --watch` for interactive mode.

### Project structure
- `app/` – App Router routes (public, dashboard, admin)
- `lib/` – API clients, React Query hooks, auth options
- `pages/api/` – Next.js API routes (proxy/session utilities)
- `styles/` – Tailwind CSS entry point
- `docs/` – design docs and references

### Notes
- Booking mutations currently require the PHP backend to expose `/api/v1/bookings` endpoints.
- Admin and dashboard panels render placeholder summaries until the respective APIs are wired.
- To browse the UI without the PHP backend, set `NEXT_PUBLIC_USE_MOCK_DATA=true` (and optionally `USE_MOCK_DATA=true` for server components) before running `npm run dev`. The hotel catalogue, room detail pages, and booking actions will then serve deterministic demo data locally.
