"use client";

import { useEffect, useState, type FormEvent } from "react";
import Form from "@/components/Form";
import Table from "@/components/Table";
import RequireAuth from "@/components/RequireAuth";

type Trip = {
  id: string;
  route: string;
  driver: string;
  vehicle: string;
  status: string;
};

const emptyTrip = {
  route: "",
  driver: "",
  vehicle: "",
  status: "In Transit",
};

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [formState, setFormState] = useState(emptyTrip);
  const [loading, setLoading] = useState(false);

  const loadTrips = async () => {
    const response = await fetch("/api/trips");
    const payload = await response.json();
    setTrips(payload?.data ?? []);
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    await fetch("/api/trips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState),
    });

    setFormState(emptyTrip);
    setLoading(false);
    loadTrips();
  };

  return (
    <RequireAuth>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Trips</h1>
          <p className="text-sm text-slate-500">
            Plan and monitor trip execution across your fleet.
          </p>
        </div>

        <Form
          title="Create trip"
          description="Assign drivers and vehicles to new routes."
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Route name"
              value={formState.route}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, route: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Driver"
              value={formState.driver}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, driver: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Vehicle"
              value={formState.vehicle}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, vehicle: event.target.value }))
              }
              required
            />
            <select
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              value={formState.status}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, status: event.target.value }))
              }
            >
              <option>In Transit</option>
              <option>Completed</option>
              <option>Delayed</option>
            </select>
          </div>
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create trip"}
          </button>
        </Form>

        <Table headers={["Route", "Driver", "Vehicle", "Status"]}>
          {trips.map((trip) => (
            <tr key={trip.id}>
              <td className="px-5 py-4 font-medium text-slate-900">{trip.route}</td>
              <td className="px-5 py-4 text-slate-600">{trip.driver}</td>
              <td className="px-5 py-4 text-slate-600">{trip.vehicle}</td>
              <td className="px-5 py-4 text-slate-600">{trip.status}</td>
            </tr>
          ))}
        </Table>
      </div>
    </RequireAuth>
  );
}
