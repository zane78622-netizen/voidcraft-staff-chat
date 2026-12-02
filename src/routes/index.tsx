import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_RANKS, rankClass, colorVar, SITE_COLOR_DEFAULTS } from "@/lib/void/ranks";
import { useState, type CSSProperties } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useOnline, SERVER_IP } from "@/lib/void/online";
import {
  Swords, Globe2, ShieldCheck, Ticket, FileText, Gavel, ScrollText, Megaphone, ChevronDown, Video,
  Box, Trophy, Coins, Mountain, Users, Map, Pickaxe, Sparkles, Copy, Check, LayoutDashboard,
} from "lucide-react";
import { Particles } from "@/components/void/Particles";
import heroImg from "@/assets/void-world.jpg";
import boxImg from "@/assets/mode-boxpvp.jpg";
import earthImg from "@/assets/mode-earth.jpg";

const DISCORD = "https://discord.gg/ReBdN5bgMQ";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VoidCraft — Server Minecraft BoxPvP & Survival Earth" },
      { name: "description", content: "Intră pe VoidCraft: BoxPvP competitiv, harta Survival Earth și un panou pentru tichete, rankuri și staff." },
      { property: "og:title", content: "VoidCraft — BoxPvP & Survival Earth" },
      { property: "og:description", content: "BoxPvP competitiv, Survival Earth și o comunitate activă pe Discord." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useHomeRanks() {
  const { data } = useQuery({
    queryKey: ["home_ranks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("ranks").select("name,color,weight").order("weight", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  if (!data?.length) return PUBLIC_RANKS;
  return data.map((r) => ({ name: r.name, color: r.color, d: PUBLIC_RANKS.find((p) => p.name === r.name)?.d ?? "" }));
}

function DiscordIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2.1a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z" />
    </svg>
  );
}

function DiscordButton({ big = false }: { big?: boolean }) {
  return (
    <a
      href={DISCORD}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-xl bg-discord font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:brightness-110 ${big ? "px-7 py-4 text-base" : "px-4 py-2 text-sm"}`}
    >
      <DiscordIcon className={big ? "h-6 w-6" : "h-4 w-4"} /> Intră pe Discord
    </a>
  );
}

function CopyIp() {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => { void navigator.clipboard.writeText(SERVER_IP); setDone(true); setTimeout(() => setDone(false), 1800); }}
      className="inline-flex items-center gap-3 rounded-xl border border-primary/40 bg-card/70 px-6 py-4 font-mono text-base font-semibold backdrop-blur transition hover:border-primary hover:glow"
    >
      {done ? <Check className="h-5 w-5 text-earth" /> : <Copy className="h-5 w-5 text-primary" />}
      {done ? "Copiat!" : SERVER_IP}
    </button>
  );
}

const modes = [
  {
    id: "boxpvp", name: "BoxPvP", tag: "Rapid · Competitiv", img: boxImg, icon: Swords,
    text: "Intri în arenă, spargi cutii cu resurse, te echipezi și lupți. Fără grind lung — fiecare minut contează.",
    features: [
      { icon: Box, t: "Cutii cu resurse", d: "Spargi blocuri pe niveluri care reapar, ca să-ți faci echipament rapid." },
      { icon: Trophy, t: "Serii de kill-uri și clasamente", d: "Urcă în clasamentul săptămânal și câștigă premii." },
      { icon: Coins, t: "Economie și magazin", d: "Vinde-ți prada, cumpără enchant-uri, chei și upgrade-uri." },
      { icon: Sparkles, t: "Enchant-uri și crate-uri unice", d: "Iteme pe care nu le găsești nicăieri altundeva." },
    ],
  },
  {
    id: "earth", name: "Survival Earth", tag: "Explorează · Construiește · Cucerește", img: earthImg, icon: Globe2,
    text: "Supraviețuiește pe o hartă la scară a Pământului real. Alege o țară, fondează un oraș și crește-ți națiunea.",
    features: [
      { icon: Map, t: "Harta lumii reale", d: "Continente, munți și oceane la scară Minecraft." },
      { icon: Users, t: "Orașe și națiuni", d: "Revendică teren, invită prieteni, fă alianțe sau declară război." },
      { icon: Mountain, t: "Survival pur", d: "Gameplay clasic cu protecție a terenului împotriva grief-ului." },
      { icon: Pickaxe, t: "Economie între jucători", d: "Fă comerț cu alți jucători și construiește-ți imperiul." },
    ],
  },
];

const panel = [
  { icon: Ticket, t: "Tichete", d: "Deschide un tichet și vorbește direct cu staff-ul.", n: "Suport" },
  { icon: FileText, t: "Aplicații staff", d: "Aplică pentru un loc în echipă, începând cu T-Helper, printr-un tichet în panou.", n: "Recrutări" },
  { icon: Video, t: "Aplicații media", d: "Ai canal de YouTube, TikTok sau Twitch? Aplică pentru echipa media, printr-un tichet.", n: "Media" },
  { icon: Gavel, t: "Sancțiuni", d: "Contestă un ban sau un mute printr-un tichet de tip Contestație.", n: "Fair play" },
  { icon: ScrollText, t: "Regulament", d: "Regulile serverului, valabile pe BoxPvP și Survival Earth.", n: "Oficial" },
  { icon: Megaphone, t: "Anunțuri", d: "Află primul despre update-uri, evenimente și sezoane noi.", n: "Noutăți" },
  { icon: ShieldCheck, t: "Rankuri și permisiuni", d: "Vezi echipa staff și ce poate face fiecare rank, de la T-Helper la Founder.", n: "Staff" },
];

function useSiteColors() {
  const { data } = useQuery({
    queryKey: ["site_colors"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_colors").select("key,color");
      if (error) throw error;
      return Object.fromEntries(data.map((r) => [r.key, r.color])) as Record<string, string>;
    },
  });
  return (k: string) => colorVar(data?.[k] ?? SITE_COLOR_DEFAULTS[k]);
}

function Index() {
  const ranks = useHomeRanks();
  const col = useSiteColors();
  const online = useOnline();
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-display text-lg font-black tracking-wider">
            VOID<span className="text-gradient">CRAFT</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#modes" className="hover:text-foreground">Moduri de joc</a>
            <a href="#boxpvp" className="hover:text-foreground">BoxPvP</a>
            <a href="#earth" className="hover:text-foreground">Survival Earth</a>
            <a href="#panel" className="hover:text-foreground">Panou</a>
            <Link to="/regulament" className="hover:text-foreground">Regulament</Link>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/panel" className="hidden rounded-xl border border-border px-4 py-2 text-sm font-bold hover:border-primary sm:inline-flex">Intră în panou</Link>
            <DiscordButton />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-20">
        <img src={heroImg} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/70 to-background" />
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
        <Particles />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-earth" /> {online === "Offline" ? "Server offline" : `${online} jucători online`} · Java & Bedrock
          </span>
          <h1 className="mt-6 font-display text-6xl font-black leading-[0.95] tracking-tight sm:text-8xl">
            INTRĂ ÎN <span className="text-gradient">VOID</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Două lumi, o singură comunitate. Luptă în <b style={{ color: col("boxpvp") }}>BoxPvP</b> sau construiește-ți națiunea în{" "}
            <b style={{ color: col("earth") }}>Survival Earth</b>.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <CopyIp />
            <DiscordButton big />
          </div>
        </div>
        <a href="#modes" className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">
          Derulează în jos <ChevronDown className="h-6 w-6 animate-scroll-hint text-primary" />
        </a>
      </section>

      {/* Stats */}
      <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-5">
          {[[online, "Jucători online"], ["2", "Moduri de joc"], ["24/7", "Online"], ["1.20+", "Versiune"], ["Activ", "Echipă staff"]].map(([v, l]) => (
            <div key={l} className="bg-card p-6 text-center last:col-span-2 md:last:col-span-1">
              <div className="font-display text-3xl font-black text-gradient">{v}</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modes */}
      <section id="modes" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28">
        <p className="text-center text-sm font-bold uppercase tracking-[0.3em] text-primary">Moduri de joc</p>
        <h2 className="mt-3 text-center font-display text-4xl font-black sm:text-5xl">Alege-ți lumea</h2>
        <div className="mt-16 space-y-10">
          {modes.map((m, i) => (
            <article key={m.id} id={m.id} style={{ "--mode": col(m.id) } as CSSProperties} className="group scroll-mt-24 grid gap-10 rounded-3xl border border-border bg-card/60 p-8 transition hover:border-(--mode) md:p-12 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <img src={m.img} alt={m.name} loading="lazy" width={1024} height={640} className="mb-6 aspect-[16/9] w-full rounded-2xl border border-border object-cover transition duration-500 group-hover:scale-[1.02]" />
                <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary animate-float text-(--mode)`}>
                  <m.icon className="h-8 w-8" />
                </div>
                <p className={`mt-6 text-xs font-bold uppercase tracking-[0.25em] text-(--mode)`}>{m.tag}</p>
                <h3 className="mt-2 font-display text-4xl font-black">{m.name}</h3>
                <p className="mt-4 text-lg text-muted-foreground">{m.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-lg bg-secondary px-3 py-2 font-mono text-sm">/server {m.id}</span>
                  <a href={DISCORD} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:border-primary">Discută pe Discord →</a>
                </div>
              </div>
              <div className="grid content-start gap-4 sm:grid-cols-2">
                {m.features.map((f) => (
                  <div key={f.t} className="rounded-2xl border border-border bg-background/60 p-5 transition hover:-translate-y-1">
                    <f.icon className={`h-6 w-6 text-(--mode)`} />
                    <h4 className="mt-3 font-bold">{f.t}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Panel */}
      <section id="panel" className="relative scroll-mt-16 overflow-hidden border-y border-border bg-card/40 py-28">
        <Particles className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5">
          <p className="text-center text-sm font-bold uppercase tracking-[0.3em] text-primary">Panoul comunității</p>
          <h2 className="mt-3 text-center font-display text-4xl font-black sm:text-5xl">Totul într-un singur loc</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">Tichete, aplicații, sancțiuni și reguli — gestionate de echipa staff VoidCraft.</p>

          <div className="mt-14 overflow-hidden rounded-3xl border border-border bg-background glow">
            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-pvp" /><span className="h-3 w-3 rounded-full bg-chart-4" /><span className="h-3 w-3 rounded-full bg-earth" />
              <span className="ml-3 flex items-center gap-2 text-xs font-semibold text-muted-foreground"><LayoutDashboard className="h-4 w-4" /> Panou VoidCraft</span>
            </div>
            <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">
              {panel.map((p) => (
                <div key={p.t} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground"><p.icon className="h-5 w-5" /></div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{p.n}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{p.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-border p-6">
              <Link to="/panel" className="rounded-xl bg-grad px-6 py-3 font-bold text-primary-foreground transition hover:brightness-110">Deschide panoul</Link>
              <Link to="/auth" className="rounded-xl border border-border px-6 py-3 font-bold hover:border-primary">Creează cont</Link>
              <Link to="/regulament" className="rounded-xl border border-border px-6 py-3 font-bold hover:border-primary">Citește regulamentul</Link>
            </div>
          </div>

          <h3 className="mt-20 text-center font-display text-3xl font-black">Rankurile serverului</h3>
          <p className="mt-2 text-center text-muted-foreground">De la T-Helper la Founder — echipa care ține VoidCraft în viață.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ranks.map((r) => (
              <div key={r.name} className={`rounded-2xl border bg-card p-5 transition hover:-translate-y-1 ${rankClass(r.color)}`}>
                <p className="font-display text-xl font-black">{r.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 py-28">
        <div className="relative overflow-hidden rounded-3xl bg-grad p-12 text-center text-primary-foreground">
          <h2 className="font-display text-4xl font-black sm:text-5xl">Gata să intri?</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-90">Intră pe Discord pentru evenimente, giveaway-uri, suport și ca să cunoști comunitatea.</p>
          <div className="mt-8 flex justify-center"><DiscordButton big /></div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} VoidCraft · Nu este afiliat cu Mojang sau Microsoft.
      </footer>
    </div>
  );
}
