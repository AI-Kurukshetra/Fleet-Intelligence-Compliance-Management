# FleetPulse Platform

FleetPulse is a Fleet Intelligence and Compliance Management platform built with Next.js and Supabase.

## Features

- Dashboard with compliance and utilization summaries
- Drivers: add and manage driver profiles
- Vehicles: add and track fleet inventory
- Trips: create trips with compliance status

## Getting Started

```bash
npm install
npm run dev
```

Set environment variables in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Schema

Run this SQL in Supabase SQL editor to create the required tables:

```sql
create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  license_number text not null,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists vehicles (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  plate_number text not null,
  status text not null default 'Available',
  capacity integer,
  created_at timestamptz not null default now()
);

create table if not exists trips (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references drivers(id) on delete set null,
  vehicle_id uuid references vehicles(id) on delete set null,
  origin text not null,
  destination text not null,
  distance_km numeric,
  compliance_status text not null default 'Compliant',
  start_time timestamptz,
  end_time timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_name text,
  email text,
  phone text,
  address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists routes (
  id uuid primary key default gen_random_uuid(),
  name text,
  origin text not null,
  destination text not null,
  distance_km numeric,
  estimated_duration_minutes integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists loads (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete set null,
  route_id uuid references routes(id) on delete set null,
  driver_id uuid references drivers(id) on delete set null,
  vehicle_id uuid references vehicles(id) on delete set null,
  description text,
  weight_kg numeric,
  volume_cbm numeric,
  status text not null default 'Scheduled',
  pickup_time timestamptz,
  delivery_time timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists fuel_transactions (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) on delete set null,
  driver_id uuid references drivers(id) on delete set null,
  liters numeric,
  price_per_liter numeric,
  total_cost numeric,
  transaction_time timestamptz not null default now(),
  location text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists maintenance_records (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) on delete set null,
  maintenance_type text not null,
  description text,
  cost numeric,
  service_date timestamptz,
  status text not null default 'Completed',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists safety_events (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references drivers(id) on delete set null,
  vehicle_id uuid references vehicles(id) on delete set null,
  event_type text not null,
  severity text,
  occurred_at timestamptz not null default now(),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists eld_logs (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references drivers(id) on delete set null,
  log_date date not null,
  status text not null,
  start_time timestamptz,
  end_time timestamptz,
  duration_minutes integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists alerts (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid references drivers(id) on delete set null,
  vehicle_id uuid references vehicles(id) on delete set null,
  alert_type text not null,
  message text not null,
  severity text,
  status text not null default 'Open',
  triggered_at timestamptz not null default now(),
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

## Deploy on Vercel

- Push the repository to GitHub.
- Create a new Vercel project and import the repo.
- Add the same Supabase environment variables in Vercel Project Settings.
- Deploy.
