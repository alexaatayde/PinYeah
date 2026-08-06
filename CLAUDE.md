# PinYeah — Pineapple Grading & Sorting Dashboard

Industrial IoT dashboard for a pineapple production line. Weighs pineapples, classifies them into weight grades (A/B/C), routes them into crates, and tracks order fulfillment with real-time telemetry via MQTT.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript ~6.0, Vite 8, Tailwind CSS v4, Base UI (shadcn-style), React Router v7 |
| Backend | Express 5, TypeScript ~5.7, Prisma 6 (PostgreSQL via Supabase) |
| Realtime | MQTT (mqtt.js v5 client), Supabase Realtime |
| Database | Supabase PostgreSQL (`tpwsjshucrjyaghcgqme`, region `ap-northeast-2`) |
| Runtime | tsx (backend dev), Vite dev server (:5173), backend API (:3001) |

## Directory Structure

```
PinYeah/
├── frontend/                   # React SPA
│   └── src/
│       ├── pages/              # Dashboard, Orders, OrderDetails, Classes, SystemLogs, ProcessingLogs, Crates
│       ├── components/         # ui/, layout/, dashboard/, orders/, chart/, shared/
│       ├── lib/                # api.ts (fetch wrapper), logStore.ts, pageContext.tsx, useWatch.ts, classes.ts, utils.ts
│       ├── data/               # mockData.ts (DEPRECATED — kept for reference, not used at runtime)
│       └── types.ts            # Order, DeviceReading, WeighLog, SystemLog, AuditLogEntry, CrateInfo, ConveyorStation
├── backend/                    # Express API + MQTT client
│   ├── prisma/
│   │   ├── schema.prisma       # 6 models: Order, Device, SystemLog, ProcessingLog, Crate, ConveyorStation
│   │   └── seed.ts             # Test data seeder
│   └── src/
│       ├── index.ts            # Entry: HTTP + MQTT startup
│       ├── app.ts              # Express app factory (cors, json, morgan, routes)
│       ├── config.ts           # Env vars (PORT, DATABASE_URL, MQTT_BROKER_URL, CORS_ORIGIN)
│       ├── lib/
│       │   ├── prisma.ts       # PrismaClient singleton (generated to ../generated/client/)
│       │   ├── mqtt.ts         # MQTT client, watchState cache, persistReading()
│       │   └── topics.ts       # 17 MQTT topic constants
│       ├── routes/             # orders, devices, systemLogs, processingLogs, crates, conveyorStations, classes, weighLogs, watch
│       └── middleware/         # errorHandler (ApiError class), notFound
└── shared/                     # Empty placeholder (unused)
```

## How to Run

```bash
# Backend (port 3001)
cd backend
cp .env.example .env           # fill in Supabase credentials
npm install
npx prisma generate
npx prisma db push             # sync schema to Supabase
npx tsx prisma/seed.ts         # seed test data
npm run dev                     # starts on :3001

# Frontend (port 5173, proxies /api → :3001)
cd frontend
npm install
npm run dev
```

## Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Liveness probe |
| GET | `/api/orders` | List orders (filters: `status`, `search`, `urgent`) |
| GET/POST | `/api/orders/:id` | Single order CRUD |
| PATCH/DELETE | `/api/orders/:id` | Update/delete order |
| GET | `/api/orders/:id/activities` | Order activity feed (from processing_logs) |
| GET | `/api/devices` | Device readings |
| PATCH | `/api/devices/:id` | Update device reading |
| POST | `/api/devices/:id/readings` | Create device reading |
| GET | `/api/system-logs` | Telemetry feed (filters: `limit`, `status`) |
| GET | `/api/processing-logs` | Per-pineapple audit trail (filters: `limit`, `classKey`, `status`) |
| GET | `/api/crates` | Crate status (filters: `classKey`, `status`, `stationId`, `orderId`) |
| GET | `/api/conveyor-stations` | Conveyor line telemetry (filter: `status`) |
| GET | `/api/classes` | Static class definitions (A/B/C weight ranges) |
| GET | `/api/weigh-logs` | Weigh log feed (from processing_logs, for right panel) |
| GET | `/api/watch` | Live MQTT state snapshot |

## MQTT Topics (root: `data/`)

| Topic | Purpose |
|---|---|
| `weight_threshold` | Min weight to trigger classification |
| `class_a`, `class_b`, `class_c` | Weight upper-bounds per class |
| `max_conveyor_speed` | Current conveyor speed (m/s) |
| `entry_diffuser` | Entry diffuser state (boolean) |
| `a/b/c_current_weight` | Live weight reading per lane |
| `a/b/c_bin_weight` | Weight of collection bin per lane |
| `a/b/c_counter` | Pineapples sorted per class |
| `entry_counter` | Total pineapples entering line |
| `reading` | Structured JSON: `{device_id, weight, weight_class, timestamp, sensor_status?}` |

The `reading` topic triggers `persistReading()` which:
1. Determines the effective class from weight range
2. Generates a `classIndexId` (`{class}-{counter}`)
3. Finds the first open order + filling crate for that class
4. Creates a `ProcessingLog` entry
5. Increments the order's `qtyProcessed` and the crate's `pineappleCount`/`totalWeightGrams`

## Frontend Pages

| Route | Page | Data Source |
|---|---|---|
| `/` | DashboardPage | `/api/orders`, `/api/conveyor-stations`, `/api/watch` (live), `logStore` (shared) |
| `/orders` | OrdersPage | `/api/orders`, `/api/weigh-logs` |
| `/orders/new` | PlaceholderPage | — |
| `/orders/:orderId` | OrderDetailsPage | `/api/orders/:id`, `/api/orders/:id/activities`, `/api/weigh-logs` |
| `/classes` | ClassesPage | `/api/classes`, `/api/weigh-logs` |
| `/logs` | SystemLogsPage | `logStore` (seeded from `/api/system-logs` on app mount) |
| `/processing-logs` | ProcessingLogsPage | `/api/processing-logs`, `/api/conveyor-stations` |
| `/crates` | CratesPage | `/api/crates` |
| `/completed-orders` | PlaceholderPage | — |
| `/settings` | PlaceholderPage | — |

## Key Architecture Decisions

- **Frontend data flow**: Pages import `api` from `@/lib/api` (fetch wrapper), call endpoints in `useEffect`, store in local state. No mock data at runtime.
- **Right panel (LogsPanel)**: Shared via `pageContext`. Each page calls `setLogs(WeighLog[])` to populate it.
- **System logs stream**: `logStore.ts` is a module-level pub/sub singleton. Seeded from `/api/system-logs` on app mount via `LogSeeder` in `AppLayout`. Shared between Dashboard and SystemLogs page.
- **Live device readings**: `useWatch` hook polls `/api/watch` every 2s. Dashboard builds `DeviceReading[]` from `a/b/c_current_weight`.
- **Prisma client**: Generated to `backend/generated/client/` (custom output) to avoid `node_modules` caching issues. Imported as `../../generated/client/index.js` from `src/lib/prisma.ts`.
- **BigInt handling**: PostgreSQL `bigint` columns (system_logs.id, processing_logs.id) are converted to Number via a BigInt.prototype.toJSON monkey-patch in `index.ts`.
- **No auth**: API is fully open. CORS restricted to `localhost:5173`.
- **Frontend proxy**: Vite proxies `/api` → `http://localhost:3001`.

## Database

- **Provider**: Supabase PostgreSQL at `aws-0-ap-northeast-2.pooler.supabase.com:5432` (session mode)
- **Project**: `tpwsjshucrjyaghcgqme`
- **Models**: Order, Device, SystemLog, ProcessingLog, Crate, ConveyorStation — all with `@@map` snake_case table names
- **Seed**: `npx tsx prisma/seed.ts` populates all 6 tables with test data

## Known Issues

1. Transaction-mode pooler (port 6543) breaks Prisma's prepared statements — use session mode (port 5432)
2. `prisma db pull` must be run after schema changes to reconcile with Supabase
3. Some pages have placeholder routes (Orders/new, Completed Orders, Settings)
4. Order.classes[] (requirements editor) is read-only — no backend persistence
