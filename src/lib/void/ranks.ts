/** Rank color names stored in the database → semantic text/border classes. */
export const rankColor: Record<string, string> = {
  violet: "text-rank-violet border-rank-violet/50 bg-rank-violet/10",
  gold: "text-rank-gold border-rank-gold/50 bg-rank-gold/10",
  pink: "text-rank-pink border-rank-pink/50 bg-rank-pink/10",
  cyan: "text-rank-cyan border-rank-cyan/50 bg-rank-cyan/10",
  red: "text-rank-red border-rank-red/50 bg-rank-red/10",
  blue: "text-rank-blue border-rank-blue/50 bg-rank-blue/10",
  green: "text-rank-green border-rank-green/50 bg-rank-green/10",
  mint: "text-rank-mint border-rank-mint/50 bg-rank-mint/10",
};
export const rankClass = (c?: string | null) => rankColor[c ?? ""] ?? "text-muted-foreground border-border bg-secondary";

export const PUBLIC_RANKS = [
  { name: "Fondator", color: "violet", d: "Fondatorul serverului" },
  { name: "Co-Fondator", color: "gold", d: "Conduce rețeaua" },
  { name: "T-Manager", color: "pink", d: "Coordonează managerii" },
  { name: "Developer", color: "cyan", d: "Dezvoltă pluginurile și site-ul" },
  { name: "Manager", color: "pink", d: "Coordonează echipa staff" },
  { name: "Secretar", color: "cyan", d: "Gestionează aplicațiile și documentele staff" },
  { name: "Admin", color: "red", d: "Aplică sancțiuni și administrează serverul" },
  { name: "Moderator", color: "blue", d: "Păstrează chat-ul și jocurile corecte" },
  { name: "Helper", color: "green", d: "Ajută jucătorii și răspunde la tichete" },
  { name: "T-Helper", color: "mint", d: "Helper în probă" },
];

export const MC_NAME = /^[A-Za-z0-9_]{3,16}$/;
export const skinHead = (name: string, size = 64) => `https://mc-heads.net/avatar/${encodeURIComponent(name)}/${size}`;

export const COLOR_NAMES = ["violet", "gold", "pink", "cyan", "red", "blue", "green", "mint"] as const;
export const colorLabel: Record<string, string> = { violet: "Mov", gold: "Auriu", pink: "Roz", cyan: "Turcoaz", red: "Roșu", blue: "Albastru", green: "Verde", mint: "Mentă" };
/** CSS color for a palette name, used for section colors chosen in the panel. */
export const colorVar = (c?: string | null) => `var(--rank-${COLOR_NAMES.includes((c ?? "") as never) ? c : "violet"})`;
export const SITE_COLOR_DEFAULTS: Record<string, string> = { boxpvp: "pink", earth: "violet" };
