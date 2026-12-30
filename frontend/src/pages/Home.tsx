import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Home() {
  const [status, setStatus] = useState("Memeriksa koneksi API...");

  useEffect(() => {
    api
      .get("/health")
      .then(() => setStatus("API dan database terhubung"))
      .catch(() => setStatus("API tidak bisa dihubungi"));
  }, []);

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100">
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <h1 className="text-3xl font-bold text-slate-800">Escofy</h1>
        <p className="mt-2 text-slate-500">{status}</p>
      </div>
    </main>
  );
}
