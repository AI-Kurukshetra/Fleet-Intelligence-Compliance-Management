"use client";

import { useEffect, useState } from "react";
import Card from "@/components/Card";
import RequireAuth from "@/components/RequireAuth";

export default function Dashboard() {
  const [stats, setStats] = useState({
    drivers: 0,
    vehicles: 0,
    trips: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      const [driversRes, vehiclesRes, tripsRes] = await Promise.all([
        fetch("/api/drivers"),
        fetch("/api/vehicles"),
        fetch("/api/trips"),
      ]);

      const driversPayload = await driversRes.json();
      const vehiclesPayload = await vehiclesRes.json();
      const tripsPayload = await tripsRes.json();

      setStats({
        drivers: driversPayload?.data?.length ?? 0,
        vehicles: vehiclesPayload?.data?.length ?? 0,
        trips: tripsPayload?.data?.length ?? 0,
      });
    };

    loadStats();
  }, []);

  return (
    <RequireAuth>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Fleet Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor your fleet performance, safety, and compliance at a glance.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Active Drivers" value={String(stats.drivers)} />
          <Card title="Vehicles" value={String(stats.vehicles)} />
          <Card title="Trips Today" value={String(stats.trips)} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title="Compliance Snapshot"
            description="Stay ahead of inspections and ensure ELD logs are current."
          />
          <Card
            title="Safety Events"
            description="Monitor high-risk events and coaching opportunities."
          />
        </div>
      </div>
    </RequireAuth>
  );
}
