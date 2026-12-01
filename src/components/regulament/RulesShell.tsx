import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Particles } from "@/components/void/Particles";

/** Header and footer shared by the rules pages, matching the home page's bar. */
export function RulesShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-hidden bg-background font-sans text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Particles className="opacity-60" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur-xl">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3"
        >
          <Link to="/" className="font-display text-lg font-black tracking-wider">
            VOID<span className="text-gradient">CRAFT</span>
          </Link>
          <div className="flex items-center gap-2 text-sm font-bold">
            <Link
              to="/regulament"
              className="rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              Regulament
            </Link>
            <Link
              to="/panel"
              className="rounded-xl border border-border px-4 py-2 hover:border-primary"
            >
              Intră în panou
            </Link>
          </div>
        </nav>
      </header>
      <main className="relative z-10 flex-1">{children}</main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        VoidCraft · Nu este afiliat cu Mojang sau Microsoft.
      </footer>
    </div>
  );
}
