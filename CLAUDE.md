# PinYeah — Pineapple Grading & Sorting Dashboard

Industrial IoT dashboard for a pineapple production line. Weighs pineapples, classifies them into weight grades (A/B/C), routes them into crates, and tracks order fulfillment with real-time telemetry via MQTT.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript ~6.0, Vite 8, Tailwind CSS v4, Base UI (shadcn-style), React Router v7 |
| Backend | Express 5, TypeScript ~5.7, Prisma 6 (PostgreSQL via Supabase) |
| Realtime | MQTT (mqtt.js v5 client) |
| Database | Supabase PostgreSQL (`tpwsjshucrjyaghcgqme`, region `ap-northeast-2`) |
| Runtime | tsx (backend dev), Vite dev server (:5173), backend API (:3001) |

## Directory Structure

```
PinYeah/
├── frontend/                   # React SPA
│   └── src/
│       ├── pages/              # Dashboard, Orders, OrderDetails, CreateOrder, Classes, SystemLogs, ProcessingLogs, Crates, CompletedOrders
│       ├── components/         # ui/, layout/, dashboard/, orders/, chart/, shared/
│       ├── lib/                # api.ts (fetch wrapper → Vite proxy → backend), logStore.ts, pageContext.tsx, useWatch.ts, classes.ts, utils.ts
│       ├── data/               # mockData.ts (DEPRECATED — kept for reference, not used at runtime)
│       └── types.ts            # Order, DeviceReading, WeighLog, SystemLog, AuditLogEntry, CrateInfo, ConveyorStation
├── backend/                    # Express API + MQTT client
│   ├── prisma/
│   │   ├── schema.prisma       # 7 models: Order, Device, SystemLog, ProcessingLog, Crate, ConveyorStation, WeightClass
│   │   └── seed.ts             # Test data seeder
│   ├── generated/client/       # Custom Prisma client output (avoids node_modules caching)
│   └── src/
│       ├── index.ts            # Entry: HTTP + MQTT startup (BigInt JSON patch)
│       ├── app.ts              # Express app factory (cors, json, morgan, routes)
│       ├── config.ts           # Env vars (PORT, DATABASE_URL, MQTT_BROKER_URL)
│       ├── lib/
│       │   ├── prisma.ts       # PrismaClient singleton (imports from ../../generated/client/)
│       │   ├── mqtt.ts         # MQTT client, watchState cache, persistReading() with crate matching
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

## Database

- **Provider**: Supabase PostgreSQL at `aws-0-ap-northeast-2.pooler.supabase.com:5432` (session mode)
- **Project**: `tpwsjshucrjyaghcgqme`
- **Prisma client**: Generated to `backend/generated/client/` (custom output). Imported as `../../generated/client/index.js` from `src/lib/prisma.ts`.
- **Seed**: `npx tsx prisma/seed.ts` populates all 7 tables

### Models (7)

| Model | Table | Key fields |
|---|---|---|
| Order | `orders` | id, company, classKey (A/B/C), qtyProcessed, qtyTarget, dueLabel, status, urgent |
| Device | `devices` | id, classKey, grams, timestamp |
| SystemLog | `system_logs` | id (BigInt), timestamp, source, classKey, payload, status |
| ProcessingLog | `processing_logs` | id (BigInt), classIndexId, classKey, measuredWeight, weightRange, assignedCrate, crateId, conveyorStation, sensorStatus, processingStatus |
| Crate | `crates` | crateId, classKey, orderId (FK→Order), pineappleCount, maxCapacity, status |
| ConveyorStation | `conveyor_stations` | stationId, name, status, currentWeight, currentClass |
| WeightClass | `weight_classes` | name, minWeight, maxWeight |

## Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Liveness probe |
| GET | `/api/orders` | List orders (filters: `status`, `search`, `urgent`) |
| GET/POST | `/api/orders/:id` | Single order CRUD |
| PATCH/DELETE | `/api/orders/:id` | Update/delete order |
| GET | `/api/orders/:id/activities` | Activity feed (from processing_logs filtered by order's classKey) |
| GET | `/api/devices` | Device readings |
| PATCH | `/api/devices/:id` | Update device reading |
| GET | `/api/system-logs` | Telemetry feed (filters: `limit`, `status`) |
| GET | `/api/processing-logs` | Per-pineapple audit trail (filters: `limit`, `classKey`, `status`) |
| GET | `/api/crates` | Crate status (filters: `classKey`, `status`, `stationId`, `orderId`) |
| GET | `/api/conveyor-stations` | Conveyor line telemetry (filter: `status`) |
| GET/POST/PATCH/DELETE | `/api/classes` | Weight class CRUD (from `weight_classes` table) |
| POST | `/api/crates` | Create a new crate |
| GET | `/api/weigh-logs` | Weigh log feed (from processing_logs, includes `fullTimestamp`) |
| GET | `/api/watch` | Live MQTT state snapshot (all 17 topics) |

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

### `data/reading` processing flow

When a `data/reading` message arrives, `persistReading()` in `mqtt.ts`:

1. Loads weight ranges from `weight_classes` table
2. Matches measured weight against ranges to determine effective class
3. Generates `classIndexId` (`{class}-{auto-increment counter}`)
4. Finds the best crate: filters filling crates by classKey, sorts by bound order's urgency (urgent first), then by createdAt
5. Creates a `ProcessingLog` entry with all fields
6. Increments the order's `qtyProcessed` and the crate's `pineappleCount`/`totalWeightGrams`
7. Auto-marks order as "processing" and crate as "full" when capacity reached

## Frontend Pages

| Route | Page | Data Source |
|---|---|---|
| `/` | DashboardPage | `/api/orders`, `/api/conveyor-stations`, `/api/watch` (live via `useWatch` hook) |
| `/orders` | OrdersPage | `/api/orders`, `/api/weigh-logs` |
| `/orders/new` | CreateOrderPage | POST `/api/orders` |
| `/orders/:orderId` | OrderDetailsPage | `/api/orders/:id`, `/api/orders/:id/activities`, `/api/weigh-logs` |
| `/classes` | ClassesPage | `/api/classes`, `/api/weigh-logs` |
| `/logs` | SystemLogsPage | `logStore` (seeded from `/api/system-logs` on app mount) |
| `/processing-logs` | ProcessingLogsPage | `/api/processing-logs`, `/api/conveyor-stations` |
| `/crates` | CratesPage | `/api/crates` |
| `/completed-orders` | CompletedOrdersPage | `/api/orders` |
| `/settings` | PlaceholderPage | — |

## Key Architecture Decisions

- **All data flows through the backend API** — no direct Supabase calls from the frontend. The Vite dev server proxies `/api` → `http://localhost:3001`.
- **Frontend data fetching**: Pages import `api` from `@/lib/api` (fetch wrapper), call endpoints in `useEffect`, store in local state. Mock data (`mockData.ts`) is deprecated and not imported anywhere.
- **Right panel (LogsPanel)**: Shared via `pageContext`. Each page calls `setLogs(WeighLog[])` to populate it.
- **System logs stream**: `logStore.ts` is a module-level pub/sub singleton. Seeded from `/api/system-logs` via `LogSeeder` in `AppLayout`. Shared between Dashboard and SystemLogs page.
- **Live device readings**: `useWatch` hook polls `/api/watch` every 2s. Dashboard builds `DeviceReading[]` from `a/b/c_current_weight`.
- **BigInt handling**: PostgreSQL `bigint` columns are converted to Number via `BigInt.prototype.toJSON` monkey-patch in `index.ts`.
- **No auth**: API is fully open. CORS restricted.

## Important Gotchas

1. **Use session-mode port 5432**, not transaction-mode 6543. Pooled mode breaks Prisma's prepared statements.
2. **`prisma db pull`** reconciles local schema with Supabase after manual DB changes.
3. **Windows DLL lock**: The backend server locks `generated/client/query_engine-windows.dll.node`. Kill Node processes before `prisma generate`: `Get-Process -Name "node" | Stop-Process -Force`
4. **`npm run dev`, not `npx dev`**: Use `npm run` to execute package.json scripts.
5. **Prisma client path**: Custom output at `backend/generated/client/`. Imported as `../../generated/client/index.js`.
6. **Seed file** wipes and recreates all data. Run when crates fill up or data gets stale.
7. **Crates must have `status: "filling"`** for `data/reading` to assign them. Full/shipped crates are skipped.
