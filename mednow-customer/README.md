# MedNow Customer App

The customer-facing app for MedNow, built with Next.js (App Router). Connects
to your real `mednow-backend` — no mock data, every screen calls the live API.

## Setup

You need the `mednow-backend` running first (see its own README), then:

```bash
npm install
cp .env.local.example .env.local   # points at http://localhost:5050 by default
npm run dev
```

Open `http://localhost:3000`. If the backend runs on a different port, edit
`NEXT_PUBLIC_API_URL` in `.env.local`.

## Screens

| Route | What it does |
|---|---|
| `/login`, `/register` | Auth against `/api/auth/*`, stores the JWT in localStorage |
| `/browse` | Searches the catalog (`/api/catalog/search`) using your browser location (falls back to a Vadodara test location if location access is denied) |
| `/cart` | Client-side cart (localStorage) — nothing hits the backend until checkout |
| `/checkout` | Places the order via `/api/orders`, which is where your matching engine runs |
| `/orders` | Order history from `/api/orders/mine` |
| `/orders/[id]` | Live tracking — polls `/api/orders/:id` every 5s for status, shows the delivery OTP |
| `/profile` | Shows the logged-in user, logout |

## Notes on the OTP

The backend deliberately hides the order's OTP field (`select: false`) on every
read after creation — a real security choice, not a bug. This app captures the
OTP once from the `POST /api/orders` response and keeps it in localStorage so
the tracking screen can still display it to the customer.

## What's not wired up yet

- No payment integration (matches the backend, which doesn't have one yet either)
- No push notifications — tracking is poll-based, not Socket.io, to keep this
  app dependency-free. Swapping in `socket.io-client` against the backend's
  `order:status` room event is a natural next step.
- No prescription upload flow (backend supports `requiresRx` but this app
  doesn't have the upload screen yet)
