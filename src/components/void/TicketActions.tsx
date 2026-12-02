import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ACTION_STATUS, ticketActions, type TicketAction } from "@/lib/void/tickets";

const LABEL: Record<TicketAction, string> = { claim: "Revendică", close: "Închide", transfer: "Transferă", accept: "Acceptat", testing: "Acceptat în teste", reject: "Refuzat", withdraw: "Retrage reclamația" };
const STYLE: Record<TicketAction, string> = {
  claim: "bg-grad text-primary-foreground", close: "border border-border bg-secondary", transfer: "border border-primary/40 bg-primary/15",
  accept: "bg-earth/20 text-earth border border-earth/40", testing: "bg-rank-gold/20 text-rank-gold border border-rank-gold/40", reject: "bg-destructive/20 text-destructive border border-destructive/40",
  withdraw: "border border-destructive/40 text-destructive",
};

type T = { id: string; owner_id: string; category: string; status: string; claimed_by?: string | null };

/** Staff and owner action buttons for one ticket (claim, close, transfer, application decisions, complaint withdrawal). */
export function TicketActions({ ticket, userId, isStaff, staffIds, nameOf }: { ticket: T; userId: string; isStaff: boolean; staffIds: Set<string>; nameOf: (id: string) => string }) {
  const qc = useQueryClient();
  const [picking, setPicking] = useState(false);
  const actions = ticketActions(ticket, userId, isStaff);
  const run = useMutation({
    mutationFn: async ({ a, to }: { a: TicketAction; to?: string }) => {
      const patch: { status: string; claimed_by?: string | null } = { status: ACTION_STATUS[a] };
      if (a === "claim") patch.claimed_by = userId;
      if (a === "transfer") patch.claimed_by = to ?? null;
      const { error } = await supabase.from("tickets").update(patch).eq("id", ticket.id);
      if (error) throw error;
    },
    onSuccess: (_d, { a }) => { setPicking(false); toast.success(a === "withdraw" ? "Reclamația a fost retrasă." : "Tichet actualizat."); void qc.invalidateQueries({ queryKey: ["panel"] }); },
    onError: (e: unknown) => {
      const msg = (e as { message?: string })?.message ?? "";
      toast.error(/claimed_by|column|schema cache|check constraint/i.test(msg) ? "Actualizarea bazei de date (0005) nu a fost rulată." : `Acțiunea nu a putut fi efectuată${msg ? `: ${msg}` : "."}`);
    },
  });
  if (!actions.length) return null;
  const others = [...staffIds].filter((id) => id !== ticket.claimed_by);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((a) => (
        <button key={a} disabled={run.isPending}
          onClick={() => (a === "transfer" ? setPicking((p) => !p) : a === "withdraw" && !confirm("Sigur vrei să retragi reclamația?") ? undefined : run.mutate({ a }))}
          className={`rounded-xl px-3 py-1.5 text-xs font-bold disabled:opacity-50 ${STYLE[a]}`}>{LABEL[a]}</button>
      ))}
      {picking && (
        <select aria-label="Transferă către" defaultValue="" onChange={(e) => e.target.value && run.mutate({ a: "transfer", to: e.target.value })} className="rounded-lg border border-input bg-background px-2 py-1 text-xs">
          <option value="" disabled>Alege membrul staff…</option>
          {others.map((id) => <option key={id} value={id}>{nameOf(id)}</option>)}
        </select>
      )}
    </div>
  );
}
