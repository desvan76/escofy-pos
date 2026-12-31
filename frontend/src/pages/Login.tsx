import { useState, type FormEvent } from "react";
import { Navigate } from "react-router";
import { z } from "zod";
import { homeFor, useAuth } from "../context/AuthContext";
import { errorMessage } from "../lib/api";

const schema = z.object({
  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { user, login } = useAuth();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  if (user) return <Navigate to={homeFor(user.role)} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) return setError(result.error.issues[0].message);

    setError("");
    setSending(true);
    try {
      await login(result.data.username, result.data.password);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8 shadow">
        <h1 className="text-center text-3xl font-bold text-slate-800">Escofy</h1>
        <label className="block text-sm text-slate-600">
          Username
          <input name="username" autoComplete="username" className="mt-1 w-full rounded border border-slate-300 p-2" />
        </label>
        <label className="block text-sm text-slate-600">
          Password
          <input name="password" type="password" autoComplete="current-password" className="mt-1 w-full rounded border border-slate-300 p-2" />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={sending} className="w-full rounded bg-slate-800 p-2 text-white disabled:opacity-50">
          {sending ? "Processing..." : "Log in"}
        </button>
      </form>
    </main>
  );
}