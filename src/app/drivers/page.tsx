"use client";

import { useEffect, useState, type FormEvent } from "react";
import Form from "@/components/Form";
import Table from "@/components/Table";
import RequireAuth from "@/components/RequireAuth";

type Driver = {
  id: string;
  name: string;
  email: string;
  phone: string;
  license: string;
};

const emptyDriver = {
  name: "",
  email: "",
  phone: "",
  license: "",
};

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [formState, setFormState] = useState(emptyDriver);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadDrivers = async () => {
    const response = await fetch("/api/drivers");
    const payload = await response.json();
    setDrivers(payload?.data ?? []);
  };

  useEffect(() => {
    loadDrivers();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const method = editingId ? "PUT" : "POST";
    const body = editingId
      ? { id: editingId, ...formState }
      : { ...formState };

    await fetch("/api/drivers", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setFormState(emptyDriver);
    setEditingId(null);
    setLoading(false);
    loadDrivers();
  };

  const handleEdit = (driver: Driver) => {
    setEditingId(driver.id);
    setFormState({
      name: driver.name,
      email: driver.email,
      phone: driver.phone,
      license: driver.license,
    });
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/drivers", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadDrivers();
  };

  return (
    <RequireAuth>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Drivers</h1>
          <p className="text-sm text-slate-500">
            Manage driver profiles, credentials, and safety records.
          </p>
        </div>

        <Form
          title={editingId ? "Edit driver" : "Add driver"}
          description="Store driver contact details and license information."
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Driver name"
              value={formState.name}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Email"
              type="email"
              value={formState.email}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, email: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="Phone"
              value={formState.phone}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, phone: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none"
              placeholder="License #"
              value={formState.license}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, license: event.target.value }))
              }
              required
            />
          </div>
          <div className="flex gap-3">
            <button
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              type="submit"
              disabled={loading}
            >
              {editingId ? "Save changes" : "Create driver"}
            </button>
            {editingId && (
              <button
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-blue-400"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormState(emptyDriver);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </Form>

        <Table headers={["Name", "Email", "Phone", "License", "Actions"]}>
          {drivers.map((driver) => (
            <tr key={driver.id}>
              <td className="px-5 py-4 font-medium text-slate-900">{driver.name}</td>
              <td className="px-5 py-4 text-slate-600">{driver.email}</td>
              <td className="px-5 py-4 text-slate-600">{driver.phone}</td>
              <td className="px-5 py-4 text-slate-600">{driver.license}</td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <button
                    className="text-sm font-semibold text-blue-600 hover:text-blue-500"
                    type="button"
                    onClick={() => handleEdit(driver)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-sm font-semibold text-rose-500 hover:text-rose-400"
                    type="button"
                    onClick={() => handleDelete(driver.id)}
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
