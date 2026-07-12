# Architecture Decisions

This document explains the reasoning behind the non-obvious technical choices
in this project — what was considered, what was rejected, and why. Where a
trade-off was made deliberately rather than resolved, that's noted explicitly
rather than left silent.

---

## Google Places API (New), not Legacy

The Legacy Places API can no longer be enabled on new Google Cloud projects
(confirmed directly in Google's own documentation and by multiple developers
hitting `REQUEST_DENIED` errors on fresh projects). Since this project started
from a new project, Places API (New) was the only viable option — not a
preference, a hard constraint.

---

## Nearby Search over Text Search

Text Search is a natural-language interpreter — the same engine behind the
Google Maps search bar — and its type filtering is documented as applying
inconsistently ("may not be applied" to certain query phrasings). Nearby
Search's type filtering is a structured request parameter instead, with no
such caveat.

Since cuisine-type accuracy directly affects what a user sees on screen, this
reliability mattered more than Text Search's convenience of also supporting
`rating`/`openNow` as native params. Those two are instead applied
client-side (see below) — a workaround with no real cost, given the 20-result
cap already in place.

## `includedPrimaryTypes`, not `includedTypes`

Initial testing surfaced hotels, museums, theatres, and gardens appearing in
restaurant results. Root cause: a place can carry multiple type tags (a hotel
with an on-site restaurant gets tagged with both `lodging` and `restaurant`),
and `includedTypes` matches against *any* of a place's tags, not just its
primary one. Switching to `includedPrimaryTypes` — which filters on a place's
single main type only — resolved the entire class of bug at once, rather than
requiring an ever-growing manual exclusion list.

One known limitation of this fix: food halls and markets (e.g. Östermalms
Saluhall) are also excluded as a side effect, since their Google-assigned
primary type isn't literally `restaurant`, even though they house multiple
restaurant vendors. Prioritizing strict type accuracy (no hotels/museums/
theatres/gardens leaking in) over recall (occasionally missing a legitimate
multi-vendor food destination) was the deliberate trade-off — an acceptable
one given this app's scope, and documented here as a known gap rather than
a silently accepted inaccuracy.

---

## Filter placement: server-side vs. client-side

**Server-side:** location, cuisine — these determine *which* restaurants
Google returns in the first place.

**Client-side:** rating, open-now, name search — these only decide which of
an *already-fetched* set of restaurants to display.

This split is a direct consequence of Nearby Search's 20-result cap. Since
Google can never return more than 20 results per query, re-querying the
server every time someone adjusts rating or toggles open-now would add
network latency for zero benefit — the exact same 20 results come back either
way, just filtered in a different location. Filtering client-side means these
interactions are instant, free, and require no backend changes to add more of
them later.

## Search is entirely client-side, not Text Search

A free-text search bar could have queried Google's Text Search directly, with
`includedType=restaurant` and `strictTypeFiltering=true` to constrain results.
This was deliberately rejected: Google's own documentation states
`strictTypeFiltering` **does not apply to hotel queries or geopolitical
queries**, meaning even with the strictest settings, a user searching "hotels"
would still receive real hotel results in a restaurant-only app.

The actual implementation filters restaurant names within the already-fetched
result set, entirely in the browser. This has no equivalent gap — there's no
query sent to Google to misinterpret, so it's structurally guaranteed to
never return anything but restaurants, regardless of input. It's also free
and instant, with no network cost per keystroke.

---

## Three separate Google API keys

- **`GOOGLE_PLACES_API_KEY`** (backend) — unrestricted, since server-to-server
  calls never send a `Referer` header, so referrer restriction isn't
  applicable and would break the backend if applied.
- **`VITE_GOOGLE_MAPS_API_KEY`** and **`VITE_GOOGLE_PHOTO_API_KEY`**
  (frontend) — both referrer-restricted to the deployed domain, since these
  are exposed directly in browser requests (map tiles, photo `<img>` tags)
  and must not carry broad, unrestricted access.

Kept as two separate frontend keys rather than one combined key, since they
were provisioned incrementally during development; functionally either
approach is valid, since both are equally referrer-restricted.

---

## Locations served from the backend, not duplicated in the frontend

`LOCATIONS` (city name, lat/lng) lives once, in the backend, and is exposed
via `GET /locations` for the frontend's dropdown. The backend needs this data
regardless — it builds the actual Nearby Search request — so the only real
choice was whether the frontend also hardcodes its own copy for the dropdown,
or fetches the one that already has to exist. Duplicating it would mean two
files to keep in sync by hand, with no compiler or runtime error if one was
missed when adding a city. Serving it from the backend removes that risk
entirely, at the cost of one cached (`staleTime: Infinity`) request per
session.

## Timezone: nearest-neighbor approximation, not a geo-timezone library

A restaurant's "today" needs to be computed relative to its own city's
timezone, not the viewer's. Since a restaurant's detail page only carries its
raw coordinates (not a city key), the backend determines the nearest of the
three fixed `LOCATIONS` entries by simple Euclidean distance and uses that
city's timezone.

This is intentionally a nearest-of-N-fixed-cities approximation, not a
general geographic timezone lookup — genuinely safe here because
`DEFAULT_RADIUS_METERS` (5km) guarantees every restaurant is close to exactly
one of three cities that are thousands of kilometers apart from each other.
A real geo-timezone library (e.g. `geo-tz`) or Google's Time Zone API would be
the correct choice if this app ever needed to support an open-ended,
non-curated set of cities; for the current fixed, manually-maintained
`LOCATIONS` list, the added dependency weight or extra billed API call
wouldn't be justified.

---

## Filter state lives in the URL, not component state

`ListPage`'s filters (`location`, `cuisine`, `rating`, `openNow`, `search`,
`view`) are read from and written to `useSearchParams`, not local `useState`.
This was a direct fix for filters resetting to defaults every time a user
navigated to a detail page and back — since React Router remounts `ListPage`
on that return trip, local state would reset, but URL state survives
navigation, refresh, and is bookmarkable/shareable as a side benefit.

---

## Deliberately deferred

**Shared types between frontend and backend.** `RestaurantSummary` and
`RestaurantDetail` are currently hand-typed identically in both packages.
Removing this duplication properly requires converting to an npm/pnpm
workspace monorepo, which would also require restructuring both Dockerfiles'
build contexts (currently each scoped independently to `backend/` and
`frontend/`) — real risk to an already-tested Docker setup, for two small,
stable interfaces. Deferred; worth revisiting if the API surface grows
meaningfully beyond its current 3 routes.

**Automated tests.** Given the project timeline, verification relied on
manual testing against live data, which surfaced and led to fixing several
real bugs (see commit history) that unit tests in isolation likely wouldn't
have caught, since they involved actual Places API response behavior rather
than pure logic errors. The highest-value targets for future test coverage
would be `mapToSummary`/`mapToDetail` (response mapping) and the client-side
filter logic in `ListPage` — both pure, cheap-to-test functions with no side
effects.

**Header markup duplication between `ListPage` and `DetailPage`.** Both pages
render the same logo/wordmark, but with different surrounding
padding/border/background needs (a full top bar vs. a sticky bar with a back
button). An attempt to fully unify this into one parameterized component
introduced layout regressions without a proportionate benefit; kept as two
small, independently-maintained blocks of near-identical JSX rather than risk
further breakage this close to submission.

---

## Infrastructure

**Docker: multi-stage builds for both services.** Each Dockerfile builds in a
full-tooling stage (TypeScript compiler, dev dependencies) and ships only the
compiled output in a second, minimal stage — keeping final images free of
build-time tooling that production never needs.

**Deployment: Vercel for both frontend and backend**, using its zero-config
Fastify support (backend runs as a Vercel Function) alongside its native Vite
support (frontend). This kept both sides on one platform under time pressure,
rather than splitting across two different hosts/dashboards. The Docker setup
remains fully valid and independently tested — it satisfies the assignment's
containerization requirement — and is not the deployment mechanism itself,
which is a legitimate, common split between "how it's packaged" and "how it's
hosted."

---

## On the "date" filter

The assignment lists "date, type, location" as example filter criteria.
Cuisine (type) and location map directly onto real Places API fields.
For the third filter, Rating and Open Now were implemented instead of a
literal date filter — Google's Places API has no restaurant-specific
date-availability concept to build one on, and Rating/Open Now are
directly useful, reliably implementable criteria for the same purpose:
helping a visitor narrow down where to eat.