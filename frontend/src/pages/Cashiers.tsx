import { useCallback, useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { api, errorMessage } from "../lib/api";

type Cashier = { id: number; name: string; username: string; isActive: boolean };

const name = z.string().trim().min(1, "Name is required");
const username = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters")
  .regex(/^[a-zA-Z0-9._-]+$/, "Username can only contain letters, numbers, dots, hyphens, and underscores");
const password = z.string().min(8, "Password must be at least 8 characters");

const createSchema = z.object({ name, username, password });
const editSchema = z.object({ name, username, password: password.or(z.literal("")) });

const input = "rounded border border-slate-300 p-2";

export default function Cashiers() {
  const [cashiers, setCashiers] = useState<Cashier[]>([]);
  const [editing, setEditing] = useState<Cashier | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      api
        .get<{ users: Cashier[] }>("/users")
        .then((res) => setCashiers(res.data.users))
        .catch((err) => setError(errorMessage(err))),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const schema = editing ? editSchema : createSchema;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) return setError(result.error.issues[0].message);

    const { password, ...data } = result.data;
    try {
      if (editing) await api.patch(`/users/${editing.id}`, { ...data, ...(password && { password }) });
      else await api.post("/users", { ...data, password });
      setError("");
      setEditing(null);
      form.reset();
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function toggleActive(cashier: Cashier) {
    try {
      await api.patch(`/users/${cashier.id}`, { isActive: !cashier.isActive });
      setError("");
      await load();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-bold text-slate-800">Cashier Accounts</h1>

      <form key={editing?.id ?? "new"} onSubmit={handleSubmit} className="grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-3">
        <input name="name" aria-label="Name" placeholder="Name" defaultValue={editing?.name} className={input} />
        <input name="username" aria-label="Username" placeholder="Username" defaultValue={editing?.username} className={input} />
        <input name="password" type="password" aria-label="Password" autoComplete="new-password" placeholder={editing ? "New password (optional)" : "Password"} className={input} />
        {error && <p role="alert" className="text-sm text-red-600 sm:col-span-3">{error}</p>}
        <div className="flex gap-2 sm:col-span-3">
          <button className="rounded bg-slate-800 px-4 py-2 text-white">{editing ? "Save" : "Add cashier"}</button>
          {editing && (
            <button type="button" onClick={() => { setEditing(null); setError(""); }} className="px-4 py-2 text-slate-600">
              Cancel
            </button>
          )}
        </div>
      </form>

      <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow">
        {cashiers.length === 0 && <li className="p-4 text-slate-500">No cashier accounts yet.</li>}
        {cashiers.map((cashier) => (
          <li key={cashier.id} className="flex flex-wrap items-center gap-3 p-4">
            <div>
              <p className="font-medium text-slate-800">{cashier.name}</p>
              <p className="text-sm text-slate-500">
                @{cashier.username} · {cashier.isActive ? "Active" : "Inactive"}
              </p>
            </div>
            <button onClick={() => { setEditing(cashier); setError(""); }} className="ml-auto text-sm text-slate-700 underline">
              Edit
            </button>
            <button onClick={() => toggleActive(cashier)} className="text-sm text-slate-700 underline">
              {cashier.isActive ? "Deactivate" : "Activate"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}