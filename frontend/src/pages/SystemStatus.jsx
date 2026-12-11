import { useEffect, useState } from "react";
import { Pill } from "lucide-react";
import { getHealth } from "../services/api.js";
import StatusRow from "../components/StatusRow.jsx";

// Phase 1 page: proves the React app can reach the Django API and PostgreSQL.
export default function SystemStatus() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch((err) => setError(err.response?.data || { message: err.message }));
  }, []);

  const loading = !health && !error;
  const apiState = loading ? "loading" : health || error?.service ? "ok" : "error";
  const dbStatus = health?.database || error?.database;
  const dbState = loading ? "loading" : dbStatus === "connected" ? "ok" : "error";

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-navy-900 p-2.5 text-white">
          <Pill className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">MediFind</h1>
          <p className="text-sm text-slate-500">Development environment check</p>
        </div>
      </div>
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <StatusRow label="React frontend" state="ok" detail="Running" />
        <StatusRow
          label="Django REST API"
          state={apiState}
          detail={apiState === "error" ? error?.message || "Unreachable" : health?.service || error?.service}
        />
        <StatusRow label="PostgreSQL database" state={dbState} detail={dbStatus || "Unknown"} />
      </section>
      <p className="mt-4 text-center text-xs text-slate-400">
        All pharmacy and stock data in this build is simulated for demonstration.
      </p>
    </main>
  );
}
