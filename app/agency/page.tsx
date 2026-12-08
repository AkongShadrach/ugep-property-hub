import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AgencyWorkspace from "./workspace";

export const metadata = {
  title: "Agency workspace | Ugep Property Hub",
  robots: { index: false, follow: false },
};

export default async function AgencyPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) redirect("/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name,role,is_active")
    .eq("id", userId)
    .maybeSingle();

  if (error || !profile || !profile.is_active) redirect("/login?reason=unauthorised");

  return <AgencyWorkspace staffName={profile.full_name} staffRole={profile.role} />;
}
