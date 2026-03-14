"use client";

import { useEffect, useState, type FormEvent } from "react";
import Form from "@/components/Form";
import Table from "@/components/Table";
import RequireAuth from "@/components/RequireAuth";

type Inspection = {
  id: string;
  vehicle: string;
  inspector: string;
  status: string;
  date: string;
};

const emptyInspection = {
  vehicle: "",
  inspector: "",
  status: "Pending",
  date: "",
};

export default function InspectionsPage() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [formState, setFormState] = useState(emptyInspection);
  const [loading, setLoading] = useState(false);

  const loadInspections = async () => {
    const response = await fetch("/api/inspections");
    const payload = await response.json();
    setInspections(payload?.data ?? []);
  };

  useEffect(() => {
    loadInspections();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    await fetch("/api/inspections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState),
    });

    setFormState(emptyInspection);
    setLoading(false);
    loadInspections();
  };

  return (
    <RequireAuth>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Inspections</h1>
          <p className="text-sm text-slate-500">
            Track inspection status and compliance readiness.
          </p>
        </div>

        <Form
          title="Log inspection"
          description="Record vehicle inspections and outcomes."
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Vehicle"
              value={formState.vehicle}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, vehicle: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Inspector"
              value={formState.inspector}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, inspector: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              type="date"
              value={formState.date}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, date: event.target.value }))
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
              <option>Pending</option>
              <option>Passed</option>
              <option>Failed</option>
            </select>
          </div>
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            type="submit"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add inspection"}
          </button>
        </Form>

        <Table headers={["Vehicle", "Inspector", "Date", "Status"]}>
          {inspections.map((inspection) => (
            <tr key={inspection.id}>
              <td className="px-5 py-4 font-medium text-slate-900">
                {inspection.vehicle}
              </td>
              <td className="px-5 py-4 text-slate-600">{inspection.inspector}</td>
              <td className="px-5 py-4 text-slate-600">{inspection.date}</td>
              <td className="px-5 py-4 text-slate-600">{inspection.status}</td>
            </tr>
          ))}
        </Table>
      </div>
    </RequireAuth>
  );
}
