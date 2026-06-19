import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { ThemeLangControls } from "@/components/site/ThemeLangControls";
import { useAdminSession } from "@/hooks/use-admin";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Loader2 } from "lucide-react";

export default function AdminLayout() {
  const { session, isStaff, loading } = useAdminSession();
  const nav = useNavigate();

  if (loading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>;
  if (!session) return <Navigate to="/admin/login" replace />;
  if (!isStaff) return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card-elevated max-w-md p-8 text-center">
        <h1 className="font-display text-2xl font-semibold">No access</h1>
        <p className="mt-2 text-sm text-muted-foreground">Your account doesn't have admin or reviewer role yet. Ask an existing admin to grant it.</p>
        <Button variant="ghost" className="mt-6" onClick={async () => { await supabase.auth.signOut(); nav("/admin/login"); }}>Sign out</Button>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen bg-background-alt">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Logo />
            <nav className="flex gap-1 text-sm">
              <Link to="/admin" className="rounded-lg px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">Inbox</Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeLangControls compact />
            <Button variant="ghost" size="sm" onClick={async () => { await supabase.auth.signOut(); nav("/admin/login"); }}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>
      <main className="container-page py-8"><Outlet /></main>
    </div>
  );
}
