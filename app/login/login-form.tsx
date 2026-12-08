"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) throw signInError;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role,is_active")
        .maybeSingle();

      if (profileError || !profile || !profile.is_active) {
        await supabase.auth.signOut();
        throw new Error("This account has not been authorised for the agency workspace. Contact the administrator.");
      }

      router.replace("/agency");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return <form className="agencyLoginForm" onSubmit={submit}>
    <label htmlFor="agency-email">Email address</label>
    <input id="agency-email" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" />
    <label htmlFor="agency-password">Password</label>
    <input id="agency-password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} placeholder="Your password" />
    {error && <p className="agencyLoginError" role="alert">{error}</p>}
    <button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in securely"}</button>
    <small>Access is invitation-only. Public registration is disabled.</small>
  </form>;
}
