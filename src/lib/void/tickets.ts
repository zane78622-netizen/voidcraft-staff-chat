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

/** Statuses after which nobody can act on the ticket or write in its chat. */
export const FINAL_STATUSES = ["Closed", "Accepted", "Testing", "Rejected", "Withdrawn"];
export const isFinalStatus = (s: string) => FINAL_STATUSES.includes(s);

export type TicketAction = "claim" | "close" | "transfer" | "accept" | "testing" | "reject" | "withdraw";
export const ACTION_STATUS: Record<TicketAction, string> = { claim: "In progress", close: "Closed", transfer: "In progress", accept: "Accepted", testing: "Testing", reject: "Rejected", withdraw: "Withdrawn" };

/** Which buttons a user sees on a ticket. Staff applications get decisions; tickets and complaints get claim/close/transfer; only a complaint's author can withdraw it. */
export function ticketActions(t: { owner_id: string; category: string; status: string; claimed_by?: string | null }, userId: string, isStaff: boolean): TicketAction[] {
  if (isFinalStatus(t.status)) return [];
  const out: TicketAction[] = [];
  if (isStaff && t.category === "Staff apply") out.push("accept", "testing", "reject");
  if (isStaff && !APPLICATION_CATEGORIES.includes(t.category) && t.category !== "Unban") {
    if (t.claimed_by !== userId) out.push("claim");
    out.push("close", "transfer");
  }
  if (t.category === "Complaint" && t.owner_id === userId) out.push("withdraw");
  return out;
}
