import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const STATUSES = ["new", "reviewing", "accepted", "rejected", "archived"] as const;

export default function AdminDetail() {
  const { id } = useParams();
  const [app, setApp] = useState<any>(null);
  const [files, setFiles] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    if (!id) return;
    const [{ data: a }, { data: f }, { data: n }] = await Promise.all([
      supabase.from("applications").select("*").eq("id", id).single(),
      supabase.from("application_files").select("*").eq("application_id", id),
      supabase.from("application_notes").select("*").eq("application_id", id).order("created_at", { ascending: false }),
    ]);
    setApp(a); setFiles(f ?? []); setNotes(n ?? []);
  };

  useEffect(() => { load(); }, [id]);

  type AppStatus = "new" | "reviewing" | "accepted" | "rejected" | "archived";
  const changeStatus = async (status: AppStatus) => {
    if (!app) return;
    const from = app.status as AppStatus;
    const { error } = await supabase.from("applications").update({ status }).eq("id", app.id);
    if (error) return toast({ title: error.message, variant: "destructive" });
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("application_status_events").insert([{ application_id: app.id, from_status: from, to_status: status, changed_by: user?.id }]);
    load();
  };

  const addNote = async () => {
    if (!note.trim() || !app) return;
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from("application_notes").insert({ application_id: app.id, body: note.trim(), author_id: user?.id });
    setSaving(false);
    if (error) return toast({ title: error.message, variant: "destructive" });
    setNote(""); load();
  };

  const downloadFile = async (path: string, name: string) => {
    const { data, error } = await supabase.storage.from("application-files").createSignedUrl(path, 60);
    if (error || !data) return toast({ title: "Could not generate link", variant: "destructive" });
    const a = document.createElement("a"); a.href = data.signedUrl; a.download = name; a.click();
  };

  if (!app) return <div className="flex justify-center py-20"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm"><Link to="/admin"><ArrowLeft className="mr-1.5 h-4 w-4" /> Back to inbox</Link></Button>

      <div className="card-elevated p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs text-muted-foreground">{app.reference}</div>
            <h1 className="mt-1 font-display text-2xl font-semibold">{app.full_name} · {app.company_name}</h1>
            <div className="mt-1 text-sm text-muted-foreground">{app.email} · {app.phone} · {app.country.toUpperCase()}</div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline">{app.status}</Badge>
            <Select value={app.status} onValueChange={(v) => changeStatus(v as AppStatus)}>
              <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
              <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Company">
            <Row k="Stage" v={app.company_stage} />
            <Row k="CVR" v={app.cvr || "—"} />
            <Row k="Description" v={app.description} pre />
          </Section>
          <Section title="Needs & ownership">
            <Row k="Needs" v={(app.needs ?? []).join(", ")} />
            <Row k="Ownership" v={app.ownership_pref} />
          </Section>
          <Section title="Funding">
            <Row k="Amount" v={`${Number(app.amount_requested).toLocaleString("da-DK")} kr.`} />
            <Row k="Repayment plan" v={app.repayment_plan} pre />
          </Section>
          <Section title="Files">
            {files.length === 0 ? <p className="text-sm text-muted-foreground">No files uploaded.</p> : (
              <ul className="space-y-2">
                {files.map((f) => (
                  <li key={f.id} className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2 text-sm">
                    <span><span className="text-xs uppercase tracking-wider text-muted-foreground">{f.kind}</span> · {f.file_name}</span>
                    <Button size="sm" variant="ghost" onClick={() => downloadFile(f.storage_path, f.file_name)}><Download className="h-3.5 w-3.5" /></Button>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-lg font-semibold">Internal notes</h3>
          <Textarea rows={3} placeholder="Add a note…" value={note} onChange={(e) => setNote(e.target.value)} />
          <Button size="sm" onClick={addNote} disabled={saving || !note.trim()} className="rounded-xl">Add note</Button>
          <ul className="mt-4 space-y-2">
            {notes.map((n) => (
              <li key={n.id} className="rounded-lg border border-border/60 bg-muted/30 p-3 text-sm">
                <p className="whitespace-pre-wrap">{n.body}</p>
                <div className="mt-1 text-[11px] text-muted-foreground">{new Date(n.created_at).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}
function Row({ k, v, pre }: { k: string; v: string; pre?: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-4 text-sm">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className={`col-span-2 ${pre ? "whitespace-pre-wrap" : ""}`}>{v}</div>
    </div>
  );
}
