import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Particles } from "@/components/void/Particles";
import { MC_NAME, skinHead } from "@/lib/void/ranks";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Conectare — Panou VoidCraft" },
      { name: "description", content: "Conectează-te sau creează-ți contul VoidCraft cu numele de Minecraft." },
      { property: "og:title", content: "Conectare — Panou VoidCraft" },
      { property: "og:description", content: "Accesează panoul comunității VoidCraft." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [mc, setMc] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "up" && !MC_NAME.test(mc)) {
      setError("Numele de Minecraft trebuie să aibă 3–16 litere, cifre sau _");
      return;
    }
    setBusy(true);
    const res =
      mode === "up"
        ? await supabase.auth.signUp({
            email, password,
            options: { emailRedirectTo: window.location.origin, data: { minecraft_username: mc } },
          })
        : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (res.error) {
      setError(res.error.message.includes("Database error") ? "Acest nume de Minecraft este deja folosit." : res.error.message);
      return;
    }
    if (!res.data.session) { toast.success("Cont creat — confirmă adresa de email, apoi conectează-te."); setMode("in"); return; }
    toast.success(mode === "up" ? `Bine ai venit pe VoidCraft, ${mc}!` : "Bine ai revenit!");
    void navigate({ to: "/panel" });
  }

  const input = "w-full rounded-xl border border-input bg-background/70 px-4 py-3 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/30";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 font-sans text-foreground">
      <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <Particles />
      <div className="relative z-10 w-full max-w-md">
        <Link to="/" className="mb-8 block text-center font-display text-2xl font-black tracking-wider">
          VOID<span className="text-gradient">CRAFT</span>
        </Link>
        <form onSubmit={(e) => void submit(e)} className="rounded-3xl border border-border bg-card/80 p-8 backdrop-blur-xl glow">
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-secondary p-1 text-sm font-bold">
            {(["in", "up"] as const).map((m) => (
              <button key={m} type="button" onClick={() => { setMode(m); setError(""); }}
                className={`rounded-lg py-2 transition ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {m === "in" ? "Conectare" : "Creează cont"}
              </button>
            ))}
          </div>
          {mode === "up" && (
            <div className="mb-4">
              <label htmlFor="mc" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Nume Minecraft</label>
              <div className="flex items-center gap-3">
                <img src={skinHead(MC_NAME.test(mc) ? mc : "Steve", 48)} alt="" className="h-12 w-12 shrink-0 rounded-lg" />
                <input id="mc" className={input} value={mc} onChange={(e) => setMc(e.target.value.trim())} placeholder="Notch" maxLength={16} required />
              </div>
            </div>
          )}
          <div className="mb-4">
            <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
            <input id="email" type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Parolă</label>
            <input id="password" type="password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
              autoComplete={mode === "up" ? "new-password" : "current-password"} />
          </div>
          {error && <p role="alert" className="mb-4 text-sm text-destructive">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-grad py-3 font-bold text-primary-foreground transition hover:brightness-110 disabled:opacity-60">
            {busy ? "Se încarcă…" : mode === "in" ? "Conectare" : "Creează cont"}
          </button>
        </form>
      </div>
    </div>
  );
}
