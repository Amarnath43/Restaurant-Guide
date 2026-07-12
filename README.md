# TasteTrial

A single-page guide-like website introducing users to restaurants — built for a
tourism-centre-style use case. Google Places API acts as the "database"; there
is no traditional persistence layer.

**Live demo:** https://restaurant-guide-dg4a.vercel.app/
**Backend API:** https://restaurant-guide-nine.vercel.app/
**Repository:** https://github.com/Amarnath43/Restaurant-Guide


---

## Tech stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, TanStack Query, React Router, `@vis.gl/react-google-maps`

**Backend:** Fastify, TypeScript, axios, Google Places API (New)

**Infrastructure:** Docker, Docker Compose

---

## Features

### Mandatory
- Overview page listing restaurants for a selected city
- Detail page with full restaurant information on click
- Backend routes: `GET /restaurants` (all), `GET /restaurants/:id` (specific)
- Backend structured around the Google Places API as its data source

### Optional (all implemented)
- **Map integration** — all restaurant pins on the list page, single-pin map on the detail page (`@vis.gl/react-google-maps`)
- **Docker** — Dockerfiles for both frontend and backend
- **Docker Compose** — full local orchestration of both services
- **Filters** — Cuisine and Location (server-side), Rating, Open Now, and Search by name (client-side). See [decision.md](./decision.md) for why "date" (one of the brief's example filters) was substituted with Rating/Open Now.

### Beyond the brief
- Photo gallery with carousel on the detail page
- Loading skeletons and an error boundary
- Rate limiting, restricted CORS, security headers (`@fastify/helmet`)
- Request schema validation on all routes
- Route-based code splitting
- Live deployment

---

## Getting started

### Prerequisites
- Node.js 20+
- A Google Cloud project with **Places API (New)** and **Maps JavaScript API** enabled
- Three API keys (see [Environment variables](#environment-variables) below)

### Local development

```bash
# Backend
cd backend
npm install
cp .env.example .env   # fill in your keys
npm run dev             # http://localhost:5000

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env   # fill in your keys
npm run dev             # http://localhost:5173
```

### Docker Compose

Docker Compose needs **three separate `.env` files** — one at the project
root (used for the frontend's build-time args), plus the backend's and
frontend's own `.env` files used for local dev:

```bash
cp .env.example .env                     # project root
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# fill in your real API keys in all three, then:
docker compose up --build
```
Frontend: `http://localhost:5173` · Backend: `http://localhost:5000`

---

## Environment variables

Three separate `.env` files are used, each serving a different purpose:

**`.env`** (project root — used only by Docker Compose, for the frontend's build-time args)
```
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=       # referrer-restricted to your frontend domain
VITE_GOOGLE_PHOTO_API_KEY=      # referrer-restricted to your frontend domain
```

**`backend/.env`**
```
GOOGLE_PLACES_API_KEY=          # unrestricted, server-side only
PORT=5000
ALLOWED_ORIGIN=http://localhost:5173
```

**`frontend/.env`** (used by `npm run dev`, identical content to the root one)
```
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=
VITE_GOOGLE_PHOTO_API_KEY=
```

Three separate Google API keys are used deliberately — one unrestricted
server-side key, and two referrer-restricted browser-facing keys (maps,
photos) — so no key with broad access is ever exposed to the client. See
[decision.md](./decision.md) for the full reasoning.

---

## API routes

| Method | Path | Description |
|---|---|---|
| `GET` | `/restaurants` | List restaurants. Query params: `location`, `cuisine` |
| `GET` | `/restaurants/:id` | Full details for one restaurant |
| `GET` | `/locations` | Supported cities for the location filter |
| `GET` | `/health` | Health check |

Example:
```
GET /restaurants?location=stockholm&cuisine=indian
```

---

## Project structure

```
restaurant-guide/
├── backend/
│   ├── src/
│   │   ├── routes/          HTTP → controller wiring
│   │   ├── controllers/     Request/response handling
│   │   ├── services/        Google Places API integration
│   │   ├── constants/       Locations, cuisine types, field masks
│   │   └── types/
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/           ListPage, DetailPage
│   │   ├── components/      list-page/, detail-page/, shared/, ui/
│   │   ├── hooks/           TanStack Query hooks
│   │   ├── services/        API client
│   │   └── utils/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── decision.md
```

---

## Design notes

- **Google Places API (New)**, not the Legacy API — the Legacy API can no longer
  be enabled on new Google Cloud projects.
- **Location and cuisine are filtered server-side** (native Nearby Search
  params); **rating, open-now, and search are filtered client-side** — since
  results are capped at 20 per query, re-querying the server for these would
  add latency for no benefit.
- **`includedPrimaryTypes`, not `includedTypes`**, for cuisine filtering —
  avoids hotels, museums, and similar venues leaking into results just
  because they have a restaurant as a secondary feature.

Full architectural reasoning, including deliberately deferred items, is in
[decision.md](./decision.md).