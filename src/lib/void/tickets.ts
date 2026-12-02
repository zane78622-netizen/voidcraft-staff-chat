export const SUPPORT_CATEGORIES = ["General", "Bugs", "Payment", "Panel", "Alte probleme"];
export const APPLICATION_CATEGORIES = ["Staff apply", "Media apply", "PCC apply"];
export const TICKET_SECTIONS = ["S-Earth", "BoxPvP"];
export const emptyTicketExtra = { rank: "T-Helper", availability: "", discord: "", channel: "", target: "", account: "", section: "S-Earth" };

export function composeTicketBody(cat: string, e: typeof emptyTicketExtra, body: string) {
  const lines: string[] = [`Secțiune: ${e.section}`];
  if (cat === "Staff apply") lines.push(`Rank aplicat: ${e.rank}`, `Disponibilitate: ${e.availability || "—"}`, `Discord: ${e.discord || "—"}`);
  if (cat === "PCC apply") lines.push(`Disponibilitate: ${e.availability || "—"}`, `Discord: ${e.discord || "—"}`);
  if (cat === "Media apply") lines.push(`Canal: ${e.channel || "—"}`);
  if (cat === "Complaint") lines.push(`Reclamat: ${e.target || "—"}`);
  if (cat === "Unban") lines.push(`Cont: ${e.account || "—"}`);
  return `${lines.join("\n")}\n\n${body}`;
}