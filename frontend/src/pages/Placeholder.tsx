import { useAuth } from "../context/AuthContext";

export default function Placeholder({ title }: { title: string }) {
  const { user, logout } = useAuth();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="my-2">Logged in as {user?.name}</p>
      <button onClick={logout} className="rounded bg-slate-800 px-4 py-2 text-white">
        Log out
      </button>
    </main>
  );
}