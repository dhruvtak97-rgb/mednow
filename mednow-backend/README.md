# MedNow Backend

Backend API for a 20-minute medicine delivery app (aggregator model: partner
pharmacies, not owned dark stores). Covers Phase 1–3 of the roadmap: auth,
catalog, orders, the order-status state machine, and the pharmacy/rider
matching engine. Rx review is stubbed as a mock pharmacist-approval flow
(Phase 4) with no real drug-license integration — see the compliance note
in the original plan before doing anything beyond a student/portfolio project.

## Stack
Node.js, Express, MongoDB (Mongoose, 2dsphere geo indexes), Socket.io, JWT auth.

## Setup
```bash
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev             # nodemon, needs a running MongoDB instance
```
You need a MongoDB instance reachable at `MONGO_URI` (local `mongod`, or a
free Atlas cluster). Nothing else is required to boot — `GET /api/health`
should return `{status: "ok"}` once it's up.

## Folder structure
```
config/      MongoDB connection
models/      User, Pharmacy, Medicine, PharmacyStock, Rider, Order
controllers/ Route handlers (auth, catalog, pharmacy, order)
routes/      Express routers, mounted under /api/*
middleware/  JWT auth + role guard, error handler
utils/       geo math, matching engine, socket.io setup, JWT signing
```

## Roles
`customer`, `pharmacy_owner`, `rider`, `admin` — set at registration
(`pharmacy_owner`/`rider` can self-register; treat `admin` as seeded manually
in your DB for now, e.g. via `mongosh` or a one-off script).

## Core flow
1. `pharmacy_owner` registers, creates a `Pharmacy` (`POST /api/pharmacies`) —
   starts unverified.
2. `admin` verifies the license (`PATCH /api/pharmacies/:id/verify`), then
   the owner can go online (`PATCH /api/pharmacies/:id/online`).
3. Owner adds stock/pricing per medicine (`POST /api/pharmacies/:id/stock`).
4. `customer` searches the catalog with their location
   (`GET /api/catalog/search?q=...&lat=...&lng=...`) to see what's actually
   available nearby, then places an order (`POST /api/orders`).
5. On placement, the **matching engine** (`utils/matchingEngine.js`) picks the
   nearest online, verified pharmacy that has full stock for the cart, then
   the nearest available rider — this is the part the roadmap calls out as
   the actual hard problem, not the UI.
6. Pharmacy/rider advance the order through the state machine via
   `PATCH /api/orders/:id/status` (`placed → accepted → packed → picked_up →
   delivered`, or `rejected`/`cancelled`). Delivery requires the order's OTP.
7. `admin` can pull SLA breach analytics: `GET /api/orders/sla-report`.

## API reference

### Auth
| Method | Route | Access | Notes |
|---|---|---|---|
| POST | `/api/auth/register` | public | `{name, email, phone, password, role?}` |
| POST | `/api/auth/login` | public | `{email, password}` → JWT |
| GET | `/api/auth/me` | any logged-in | current user |

### Catalog
| Method | Route | Access | Notes |
|---|---|---|---|
| GET | `/api/catalog/search?q=&lat=&lng=&radiusKm=` | public | text search + nearby availability |
| GET | `/api/catalog/:id` | public | single catalog item |
| POST | `/api/catalog` | admin, pharmacy_owner | add to master catalog |

### Pharmacy
| Method | Route | Access |
|---|---|---|
| POST | `/api/pharmacies` | pharmacy_owner, admin |
| PATCH | `/api/pharmacies/:id/online` | owner of that pharmacy, admin |
| PATCH | `/api/pharmacies/:id/verify` | admin |
| POST | `/api/pharmacies/:id/stock` | owner of that pharmacy, admin |

### Orders
| Method | Route | Access | Notes |
|---|---|---|---|
| POST | `/api/orders` | customer | runs the matching engine, returns ETA |
| GET | `/api/orders/mine` | customer | order history |
| GET | `/api/orders/:id` | any logged-in | single order |
| PATCH | `/api/orders/:id/status` | pharmacy_owner, rider, admin | state machine transition |
| PATCH | `/api/orders/:id/rx-review` | pharmacy_owner, admin | mock pharmacist approval |
| GET | `/api/orders/sla-report` | admin | breach rate, currently-late count |

## Socket.io events
Client connects, then:
- `join:order` / `join:pharmacy` / `join:rider` — join a room to receive that
  entity's updates.
- Server emits `order:new` (to the pharmacy room) and `order:status` (to the
  order room) on state changes.
- `rider:location` (client → server) with `{orderId, coordinates}` is
  rebroadcast as `rider:location:update` to everyone tracking that order.

## What's intentionally left for later phases
- Real Maps/routing API for ETA (currently a haversine + flat-speed estimate).
- Order splitting across multiple pharmacies when one can't fulfill the full cart.
- Payments (Razorpay/Stripe) — not wired in yet.
- Push notifications (FCM) / SMS (Twilio).
- Real prescription verification tied to an actual pharmacist license.
