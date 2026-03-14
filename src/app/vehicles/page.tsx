"use client";

import { useEffect, useState, type FormEvent } from "react";
import Form from "@/components/Form";
import Table from "@/components/Table";
import RequireAuth from "@/components/RequireAuth";

type Vehicle = {
  id: string;
  name: string;
  type: string;
  plate: string;
  status: string;
};

const emptyVehicle = {
  name: "",
  type: "",
  plate: "",
  status: "Active",
};

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [formState, setFormState] = useState(emptyVehicle);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadVehicles = async () => {
    const response = await fetch("/api/vehicles");
    const payload = await response.json();
    setVehicles(payload?.data ?? []);
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const method = editingId ? "PUT" : "POST";
    const body = editingId
      ? { id: editingId, ...formState }
      : { ...formState };

    await fetch("/api/vehicles", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setFormState(emptyVehicle);
    setEditingId(null);
    setLoading(false);
    loadVehicles();
  };

  const handleEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setFormState({
      name: vehicle.name,
      type: vehicle.type,
      plate: vehicle.plate,
      status: vehicle.status,
    });
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/vehicles", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadVehicles();
  };

  return (
    <RequireAuth>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Vehicles</h1>
          <p className="text-sm text-slate-500">
            Track fleet assets, status, and registration details.
          </p>
        </div>

        <Form
          title={editingId ? "Edit vehicle" : "Add vehicle"}
          description="Keep your fleet inventory accurate and up to date."
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Vehicle name"
              value={formState.name}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Vehicle type"
              value={formState.type}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, type: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Plate number"
              value={formState.plate}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, plate: event.target.value }))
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
              <option>Active</option>
              <option>In Maintenance</option>
              <option>Inactive</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              type="submit"
              disabled={loading}
            >
              {editingId ? "Save changes" : "Add vehicle"}
            </button>
            {editingId && (
              <button
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-blue-400"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormState(emptyVehicle);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </Form>

        <Table headers={["Vehicle", "Type", "Plate", "Status", "Actions"]}>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.id}>
              <td className="px-5 py-4 font-medium text-slate-900">{vehicle.name}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.type}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.plate}</td>
              <td className="px-5 py-4 text-slate-600">{vehicle.status}</td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <button
                    className="text-sm font-semibold text-blue-600 hover:text-blue-500"
                    type="button"
                    onClick={() => handleEdit(vehicle)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-sm font-semibold text-rose-500 hover:text-rose-400"
                    type="button"
                    onClick={() => handleDelete(vehicle.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </div>
    </RequireAuth>
  );
}
