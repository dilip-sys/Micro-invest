import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export function useAdminSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [isStaff, setIsStaff] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s) checkStaff(s.user.id);
      else { setIsStaff(false); setLoading(false); }
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) checkStaff(data.session.user.id);
      else { setIsStaff(false); setLoading(false); }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const checkStaff = async (uid: string) => {
    const { data } = await supabase.from("user_roles").select("role").eq("user_id", uid);
    setIsStaff(!!data?.some((r) => r.role === "admin" || r.role === "reviewer"));
    setLoading(false);
  };

  return { session, isStaff, loading };
}
