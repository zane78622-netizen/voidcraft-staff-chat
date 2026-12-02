import {
  Earth,
  Globe,
  MessagesSquare,
  ShieldCheck,
  Swords,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

type CategoryLook = { icon: LucideIcon; color: string };

const looks: Record<string, CategoryLook> = {
  global: { icon: Globe, color: "var(--rank-violet)" },
  boxpvp: { icon: Swords, color: "var(--rank-pink)" },
  "survival-earth": { icon: Earth, color: "var(--rank-green)" },
  discord: { icon: MessagesSquare, color: "var(--rank-blue)" },
  staff: { icon: ShieldCheck, color: "var(--rank-gold)" },
  tickete: { icon: Ticket, color: "var(--rank-cyan)" },
};

const fallback: CategoryLook = { icon: Globe, color: "var(--primary)" };

export function categoryLook(slug: string): CategoryLook {
  return looks[slug] ?? fallback;
}

/** Sets the --cat colour that the `cat` Tailwind colour reads inside this element. */
export function categoryVars(slug: string): CSSProperties {
  return { "--cat": categoryLook(slug).color } as CSSProperties;
}
