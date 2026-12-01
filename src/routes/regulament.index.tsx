import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { categoryLook, categoryVars } from "@/components/regulament/category-style";
import { RulesShell } from "@/components/regulament/RulesShell";
import { ruleCategories, type RuleCategory } from "@/data/regulament";

const title = "Regulament — VoidCraft Network";
const description =
  "Regulamentul VoidCraft Network pe categorii: Global, BoxPvP, Survival Earth, Discord, Staff și Tickete.";

export const Route = createFileRoute("/regulament/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RegulamentIndex,
});

function CategoryBox({ category }: { category: RuleCategory }) {
  const Icon = categoryLook(category.slug).icon;
  return (
    <Link
      to="/regulament/$categorie"
      params={{ categorie: category.slug }}
      style={categoryVars(category.slug)}
      className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-cat focus-visible:border-cat focus-visible:outline-hidden"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-cat/15 text-cat">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
          {category.ruleCount} reguli
        </span>
      </div>
      <h2 className="mt-5 font-display text-xl font-black text-foreground">{category.name}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {category.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cat">
        Citește regulile
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

function CategoryGroup({ heading, categories }: { heading: string; categories: RuleCategory[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        {heading}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryBox key={category.slug} category={category} />
        ))}
      </div>
    </section>
  );
}

function RegulamentIndex() {
  const players = ruleCategories.filter((c) => c.audience === "jucatori");
  const staff = ruleCategories.filter((c) => c.audience === "staff");

  return (
    <RulesShell>
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:py-16">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
          VoidCraft Network
        </p>
        <h1 className="mt-3 font-display text-4xl font-black sm:text-5xl">Regulament</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Alege o categorie ca să vezi regulile și sancțiunile ei. Regulamentul este obligatoriu
          pentru toți jucătorii.
        </p>
        <CategoryGroup heading="Pentru jucători" categories={players} />
        <CategoryGroup heading="Pentru Staff" categories={staff} />
      </div>
    </RulesShell>
  );
}
