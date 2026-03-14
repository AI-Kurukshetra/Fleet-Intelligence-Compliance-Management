"use client";

import { useEffect, useState, type FormEvent } from "react";
import Form from "@/components/Form";
import Table from "@/components/Table";
import RequireAuth from "@/components/RequireAuth";

type Load = {
  id: string;
  reference: string;
  origin: string;
  destination: string;
  status: string;
};

const emptyLoad = {
  reference: "",
  origin: "",
  destination: "",
  status: "Scheduled",
};

export default function LoadsPage() {
  const [loads, setLoads] = useState<Load[]>([]);
  const [formState, setFormState] = useState(emptyLoad);
  const [loading, setLoading] = useState(false);

  const loadLoads = async () => {
    const response = await fetch("/api/loads");
    const payload = await response.json();
    setLoads(payload?.data ?? []);
  };

  useEffect(() => {
    loadLoads();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    await fetch("/api/loads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState),
    });

    setFormState(emptyLoad);
    setLoading(false);
    loadLoads();
  };

  return (
    <RequireAuth>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Loads</h1>
          <p className="text-sm text-slate-500">
            Coordinate shipments, pickups, and delivery performance.
          </p>
        </div>

        <Form
          title="Create load"
          description="Capture load references and delivery lanes."
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Reference"
              value={formState.reference}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, reference: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Origin"
              value={formState.origin}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, origin: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Destination"
              value={formState.destination}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, destination: event.target.value }))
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
              <option>Scheduled</option>
              <option>In Transit</option>
              <option>Delivered</option>
            </select>
          </div>
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create load"}
          </button>
        </Form>

        <Table headers={["Reference", "Origin", "Destination", "Status"]}>
          {loads.map((load) => (
            <tr key={load.id}>
              <td className="px-5 py-4 font-medium text-slate-900">{load.reference}</td>
              <td className="px-5 py-4 text-slate-600">{load.origin}</td>
              <td className="px-5 py-4 text-slate-600">{load.destination}</td>
              <td className="px-5 py-4 text-slate-600">{load.status}</td>
            </tr>
          ))}
        </Table>
      </div>
    </RequireAuth>
  );
}
