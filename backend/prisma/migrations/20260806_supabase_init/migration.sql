warn The configuration property `package.json#prisma` is deprecated and will be removed in Prisma 7. Please migrate to a Prisma config file (e.g., `prisma.config.ts`).
For more information, see: https://pris.ly/prisma-config

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "orders" (
    "id" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "class_key" TEXT NOT NULL,
    "qty_processed" INTEGER NOT NULL DEFAULT 0,
    "qty_target" INTEGER NOT NULL,
    "due_label" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'due',
    "urgent" BOOLEAN NOT NULL DEFAULT false,
    "title" TEXT,
    "started_label" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "devices" (
    "id" TEXT NOT NULL,
    "class_key" TEXT NOT NULL,
    "grams" INTEGER NOT NULL,
    "timestamp" TEXT NOT NULL,

    CONSTRAINT "devices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_logs" (
    "id" BIGSERIAL NOT NULL,
    "timestamp" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "class_key" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "system_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "processing_logs" (
    "id" BIGSERIAL NOT NULL,
    "class_index_id" TEXT,
    "class_key" TEXT NOT NULL,
    "measured_weight" INTEGER NOT NULL,
    "weight_range" TEXT,
    "assigned_crate" TEXT,
    "crate_id" TEXT,
    "timestamp" TEXT NOT NULL,
    "conveyor_station" TEXT,
    "sensor_status" TEXT,
    "processing_status" TEXT NOT NULL,

    CONSTRAINT "processing_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crates" (
    "crate_id" TEXT NOT NULL,
    "class_key" TEXT NOT NULL,
    "pineapple_count" INTEGER NOT NULL DEFAULT 0,
    "max_capacity" INTEGER NOT NULL DEFAULT 60,
    "total_weight_grams" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'filling',
    "last_updated" TEXT NOT NULL,
    "station_id" TEXT NOT NULL,

    CONSTRAINT "crates_pkey" PRIMARY KEY ("crate_id")
);

-- CreateTable
CREATE TABLE "conveyor_stations" (
    "station_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'operational',
    "pineapples_processed" INTEGER NOT NULL DEFAULT 0,
    "current_weight" INTEGER,
    "current_class" TEXT,
    "last_event_time" TEXT NOT NULL,
    "sensor_health" TEXT NOT NULL DEFAULT 'OK',

    CONSTRAINT "conveyor_stations_pkey" PRIMARY KEY ("station_id")
);

