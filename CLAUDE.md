# PinYeah — Pineapple Grading & Sorting Dashboard

Industrial IoT dashboard for a pineapple production line. Weighs pineapples, classifies them into weight grades (A/B/C), and tracks conveyor telemetry in real-time via MQTT.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, TypeScript ~6.0, Vite 8, Tailwind CSS v4, Base UI (shadcn-style), React Router v7, react-konva |
| Backend | Express 5, TypeScript ~5.7, Prisma 6 (SQLite dev), mqtt.js v5 |
| Runtime | tsx (backend dev), Vite dev server (:5173), backend API (:3001) |

## Directory Structure

```
PinYeah/
├── frontend/               # React SPA
│   └── src/
│       ├── pages/           # Dashboard, Orders, Watch, Classes, SystemLogs, OrderDetails
│       ├── components/
│       │   ├── ui/          # shadcn primitives (button, card, input, badge, table, dropdown-menu)
│       │   │   └── layout/Sidebar/  # Sidebar, SidebarItem, SidebarHeader, navigation
│       │   ├── layout/      # AppLayout, TopBar, LogsPanel
│       │   ├── dashboard/   # DashboardOrderCard, DeviceCard
│       │   ├── orders/      # OrderCard
│       │   ├── watch/       # ConveyorModel (react-konva 2D canvas)
│       │   ├── chart/       # WeightDistributionChart
│       │   └── shared/      # StatTile, PageHeader, PlaceholderPage, ClassPill, StatusPill, EventChip
│       ├── lib/             # utils (cn), classes (class color config), api (fetch wrapper), pageContext
│       ├── data/            # mockData.ts (legacy mock; backend now serves real data)
│       └── types.ts         # Order, DeviceReading, WeighLog, ClassRow, OrderActivity, SystemLog
├── backend/                 # Express API + MQTT client
│   ├── prisma/
│   │   ├── schema.prisma    # 7 models: Order, OrderClass, OrderActivity, Device, WeighLog, ClassDefinition, SystemLog
│   │   └── seed.ts          # Canonicalized mock data
│   └── src/
│       ├── index.ts         # Entry: HTTP + MQTT startup
│       ├── app.ts           # Express app factory
│       ├── config.ts        # Env vars (PORT, DATABASE_URL, MQTT_BROKER_URL, CORS_ORIGIN)
│       ├── lib/
│       │   ├── prisma.ts    # PrismaClient singleton
│       │   ├── mqtt.ts      # MQTT client singleton, watchState cache, publish/subscribe
│       │   └── topics.ts    # 16 MQTT topic constants + Topic type
│       ├── routes/          # orders, devices, weighLogs, classes, systemLogs, watch
│       └── middleware/      # errorHandler (ApiError class), notFound
├── DESIGN.md                # Design system doc (tokens, spacing, typography, anti-patterns)
├── issues.md                # Known issues (ConveyorModel animation stutter)
├── .mcp.json                # Konva documentation MCP server
└── docs/                    # Empty placeholder
```

## MQTT Topics (root: `data/`)

| Topic | Purpose |
|-------|---------|
| `weight_threshold` | Min weight to trigger classification |
| `class_a`, `class_b`, `class_c` | Weight upper-bounds (pineapple ≤ class_n → grade n) |
| `max_conveyor_speed` | Current conveyor speed (m/s) |
| `a/b/c_current_weight` | Live weight reading per lane |
| `a/b/c_bin_weight` | Weight of collection bin per lane |
| `a/b/c_counter` | Pineapples sorted per class |
| `entry_counter` | Total pineapples entering line |
| `reading` | Structured JSON: `{device_id, weight, weight-class, timestamp, ...}` |

The MQTT client (`backend/src/lib/mqtt.ts`) subscribes to all 16 topics on startup, caches latest values in `watchState` (in-memory Map), and exposes them via `GET /api/watch`.

## Backend API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Liveness probe |
| GET/POST | `/api/orders` | List / create orders |
| GET/PATCH/DELETE | `/api/orders/:id` | Single order CRUD |
| GET/POST | `/api/orders/:id/activities` | Order activity feed |
| GET | `/api/devices` | Live device readings |
| PATCH | `/api/devices/:id` | Update device reading |
| GET/POST | `/api/weigh-logs` | Global weigh log feed |
| GET/POST | `/api/classes` | Class definitions (create-only) |
| GET | `/api/system-logs` | Telemetry feed |
| GET | `/api/watch` | Snapshot of all MQTT cached values |

## Frontend Pages

| Route | Page | Features |
|-------|------|----------|
| `/` | Dashboard | Order cards (horizontal scroll), device cards, alert banner |
| `/orders` | OrdersPage | Grid/list toggle, search, filter placeholder, order cards |
| `/orders/:id` | OrderDetailsPage | Progress bar, stat tiles, class requirements, weight chart, activity table |
| `/watch` | WatchPage | ConveyorModel (Konva 2D), parameters, weights, bins, counters, latest reading |
| `/classes` | ClassesPage | Table (create-only, no edit/delete) |
| `/logs` | SystemLogsPage | Dense telemetry feed with class-colored left borders |
| `/completed-orders` | PlaceholderPage | Coming soon |
| `/settings` | PlaceholderPage | Coming soon |

## Design System (see DESIGN.md)

- **Spacing**: 4px grid — use `1` (4px), `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px). No `p-5`, `p-2.5`, `p-1.5`.
- **Cards**: `rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm p-6` or `p-4`
- **Typography**: `text-label-mono` (12px mono), `text-body-base` (14px sans), `text-title-sm` (18px), `text-headline-md` (24px), `text-display-lg` (30px). No raw `text-[10px]`, `text-[13px]`.
- **Class colors**: A=emerald `#10b981`, B=amber `#f59e0b`, C=blue `#3b82f6`
- **Section headings**: 12px mono uppercase labels (`font-mono text-label-mono uppercase tracking-wider text-on-surface-variant`) — consistent across Watch, Orders, SystemLogs

## Known Issues (see issues.md)

1. **ConveyorModel animation stutter** — react-konva reconciliation kills the Konva.Animation when data changes. Workaround: shallow comparison in WatchPage fetch skips re-render on identical data. Root fix: imperative Konva.Layer for animated elements.
2. **`useState(() => { setTitle(...) })` anti-pattern** in several pages — setter called during render initializer. Works incidentally but should be `useEffect`.
3. **DashboardOrderCard** has `cursor-pointer` but is not a link (no `onClick`, not wrapped in `<Link>`).
4. **Dead buttons**: TopBar Bell/Settings, SystemLogs "Pause Logs" have no handlers.
