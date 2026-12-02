import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Fragment } from "react";

import { categoryLook, categoryVars } from "@/components/regulament/category-style";
import { RulesShell } from "@/components/regulament/RulesShell";
import { findRuleCategory, ruleCategories, type RuleBlock } from "@/data/regulament";

export const Route = createFileRoute("/regulament/$categorie")({
  loader: ({ params }) => {
    const category = findRuleCategory(params.categorie);
    if (!category) throw notFound();
    return { name: category.name, description: category.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Regulament — VoidCraft Network" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `Regulament ${loaderData.name} — VoidCraft Network`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
  errorComponent: CategoryError,
});

function CategoryNotFound() {
  return (
    <RulesShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">Categoria nu există</h1>
        <p className="mt-3 text-muted-foreground">Nu am găsit acest regulament.</p>
        <Link
          to="/regulament"
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Toate categoriile
        </Link>
      </div>
    </RulesShell>
  );
}

function CategoryError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <RulesShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Regulamentul nu s-a încărcat
        </h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Încearcă din nou
        </button>
      </div>
    </RulesShell>
  );
}

/** Makes the bracketed penalties, such as [ BAN 7 ZILE ], stand out. */
function RuleText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") ? (
          <strong key={i} className="font-bold text-foreground">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: RuleBlock }) {
  if (block.kind === "heading") {
    return (
      <h2 className="pt-6 font-display text-xl font-black text-foreground first:pt-0">
        {block.text}
      </h2>
    );
  }
  if (block.kind === "note") {
    return (
      <p className="rounded-lg border border-border/60 bg-muted/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        <RuleText text={block.text} />
      </p>
    );
  }
  return (
    <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-cat/15 px-2 font-display text-sm font-bold text-cat">
        {block.num}
      </span>
      <div className="min-w-0 space-y-2">
        {block.lines.map((line, i) =>
          line.sanction ? (
            <p
              key={i}
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm leading-relaxed text-destructive"
            >
              <RuleText text={line.text} />
            </p>
          ) : (
            <p
              key={i}
              className={
                i === 0
                  ? "pt-1.5 text-base leading-relaxed font-medium text-foreground"
                  : "text-sm leading-relaxed text-muted-foreground"
              }
            >
              <RuleText text={line.text} />
            </p>
          ),
        )}
      </div>
    </article>
  );
}

function CategoryPage() {
  const { categorie } = Route.useParams();
  const category = findRuleCategory(categorie);
  if (!category) return <CategoryNotFound />;
  const Icon = categoryLook(category.slug).icon;

  return (
    <RulesShell>
      <div
        className="mx-auto w-full max-w-4xl px-4 py-10 sm:py-14"
        style={categoryVars(category.slug)}
      >
        <Link
          to="/regulament"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Toate categoriile
        </Link>

        <nav aria-label="Categorii regulament" className="mt-6 flex flex-wrap gap-2">
          {ruleCategories.map((c) => (
            <Link
              key={c.slug}
              to="/regulament/$categorie"
              params={{ categorie: c.slug }}
              className="rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "border-cat bg-cat/15 text-foreground" }}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <header className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-cat/15 text-cat">
            <Icon className="size-7" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-black text-foreground sm:text-3xl">
              Regulament {category.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {category.ruleCount} reguli · {category.description}
            </p>
          </div>
        </header>

        <div className="mt-8 space-y-3">
          {category.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </div>
    </RulesShell>
  );
}
