import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function StatusRow({ label, state, detail }) {
  const icon = {
    loading: <Loader2 className="h-5 w-5 animate-spin text-slate-400" />,
    ok: <CheckCircle2 className="h-5 w-5 text-teal-600" />,
    error: <XCircle className="h-5 w-5 text-red-600" />,
  }[state];
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0">
      <span className="font-medium">{label}</span>
      <span className="flex items-center gap-2 text-sm text-slate-600">
        {detail}
        {icon}
      </span>
    </div>
  );
}
