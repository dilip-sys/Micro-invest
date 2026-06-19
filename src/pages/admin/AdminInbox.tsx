import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

type Row = {
  id: string; reference: string; status: string; full_name: string; email: string;
  country: string; company_name: string; amount_requested: number; created_at: string;
};

const STATUS_COLOR: Record<string, string> = {
  new: "bg-primary/15 text-primary border-primary/30",
  reviewing: "bg-warning/15 text-warning border-warning/30",
  accepted: "bg-success/15 text-success border-success/30",
  rejected: "bg-destructive/15 text-destructive border-destructive/30",
  archived: "bg-muted text-muted-foreground border-border",
};

export default function AdminInbox() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    supabase.from("applications").select("id,reference,status,full_name,email,country,company_name,amount_requested,created_at").order("created_at", { ascending: false }).then(({ data }) => setRows((data as Row[]) ?? []));
  }, []);

  if (!rows) return <div className="flex justify-center py-20"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>;

  const filtered = rows.filter((r) => !q || `${r.full_name} ${r.email} ${r.company_name} ${r.reference}`.toLowerCase().includes(q.toLowerCase()));
  const counts = rows.reduce<Record<string, number>>((a, r) => ({ ...a, [r.status]: (a[r.status] ?? 0) + 1 }), {});

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-5">
        {(["new", "reviewing", "accepted", "rejected", "archived"] as const).map((s) => (
          <div key={s} className="card-elevated p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s}</div>
            <div className="mt-1 font-display text-2xl font-semibold">{counts[s] ?? 0}</div>
          </div>
        ))}
      </div>

      <div className="card-elevated overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 p-4">
          <h2 className="font-display text-lg font-semibold">Applications</h2>
          <Input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Founder</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-t border-border/60 hover:bg-muted/30">
                  <td className="px-4 py-3 font-mono text-xs"><Link to={`/admin/${r.id}`} className="text-primary hover:underline">{r.reference}</Link></td>
                  <td className="px-4 py-3"><div className="font-medium">{r.full_name}</div><div className="text-xs text-muted-foreground">{r.email}</div></td>
                  <td className="px-4 py-3">{r.company_name}</td>
                  <td className="px-4 py-3 uppercase">{r.country}</td>
                  <td className="px-4 py-3">{r.amount_requested.toLocaleString("da-DK")} kr.</td>
                  <td className="px-4 py-3"><Badge variant="outline" className={STATUS_COLOR[r.status]}>{r.status}</Badge></td>
                  <td className="px-4 py-3 text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">No applications yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
