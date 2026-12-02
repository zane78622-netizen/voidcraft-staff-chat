import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Send, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Particles } from "@/components/void/Particles";
import { skinHead } from "@/lib/void/ranks";
import { isFinalStatus } from "@/lib/void/tickets";
import { TicketActions } from "@/components/void/TicketActions";

type Msg = { id: string; author_id: string; body: string; created_at: string };
type Ticket = { id: string; owner_id: string; category: string; claimed_by?: string | null; title: string; body: string; status: string; created_at: string };

/** Chat window for one ticket (applications, complaints, unban, support), drawn over void particles. */
export function TicketChat({ ticket, label, userId, isStaff, nameOf, staffIds, onClose }: {
  ticket: Ticket; label: string; userId: string; isStaff: boolean;
  nameOf: (id: string) => string; staffIds: Set<string>; onClose: () => void;
}) {
  const qc = useQueryClient();
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const key = ["ticket-messages", ticket.id];
  const { data: msgs = [] } = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase.from("ticket_messages").select("id,author_id,body,created_at").eq("ticket_id", ticket.id).order("created_at");
      if (error) throw error;
      return data as Msg[];
    },
    refetchInterval: 4000,
  });
  const send = useMutation({
    mutationFn: async (body: string) => {
      const { error } = await supabase.from("ticket_messages").insert({ ticket_id: ticket.id, body, author_id: userId });
      if (error) throw error;
    },
    onSuccess: () => { setText(""); void qc.invalidateQueries({ queryKey: key }); },
    onError: () => toast.error("Mesajul nu a putut fi trimis."),
  });
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const closed = isFinalStatus(ticket.status);
  const canWrite = !closed && (isStaff || ticket.owner_id === userId);
  const all: Msg[] = [{ id: "first", author_id: ticket.owner_id, body: ticket.body, created_at: ticket.created_at }, ...msgs];

  function submit(e: FormEvent) {
    e.preventDefault();
    const b = text.trim();
    if (b) send.mutate(b.slice(0, 2000));
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={`Chat: ${ticket.title}`} className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-3 backdrop-blur-md" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="relative flex h-[min(720px,92vh)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-primary/30 bg-card/70 glow">
        <Particles />
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-primary-glow/20 blur-[100px]" />
        <header className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border/60 bg-background/40 px-5 py-4">
          <div className="min-w-0">
            <span className="mr-2 rounded-md bg-secondary px-2 py-0.5 text-[11px] font-bold">{label}</span>
            <span className="truncate font-bold">{ticket.title}</span>
            <p className="mt-0.5 text-xs text-muted-foreground">deschis de {nameOf(ticket.owner_id)}{ticket.claimed_by && ` · revendicat de ${nameOf(ticket.claimed_by)}`}</p>
            <div className="mt-2"><TicketActions ticket={ticket} userId={userId} isStaff={isStaff} staffIds={staffIds} nameOf={nameOf} /></div>
          </div>
          <button onClick={onClose} aria-label="Închide chat" className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"><X className="h-5 w-5" /></button>
        </header>
        <div className="relative z-10 flex-1 space-y-3 overflow-y-auto px-4 py-5">
          {all.map((m) => {
            const mine = m.author_id === userId;
            const staff = staffIds.has(m.author_id) && m.author_id !== ticket.owner_id;
            const name = nameOf(m.author_id);
            return (
              <div key={m.id} className={`flex items-end gap-2 animate-in fade-in slide-in-from-bottom-2 ${mine ? "flex-row-reverse" : ""}`}>
                <img src={skinHead(name, 32)} alt="" className="h-8 w-8 shrink-0 rounded-lg" />
                <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${mine ? "rounded-br-sm bg-grad text-primary-foreground" : staff ? "rounded-bl-sm border border-primary/40 bg-primary/15" : "rounded-bl-sm border border-border bg-background/70"}`}>
                  <p className={`mb-0.5 text-[11px] font-bold ${mine ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{name}{staff && " · Staff"}</p>
                  <p className="whitespace-pre-wrap break-words">{m.body}</p>
                  <p className={`mt-1 text-[10px] ${mine ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{new Date(m.created_at).toLocaleString("ro-RO")}</p>
                </div>
              </div>
            );
          })}
          <div ref={end} />
        </div>
        {canWrite ? (
          <form onSubmit={submit} className="relative z-10 flex gap-2 border-t border-border/60 bg-background/40 p-3">
            <input aria-label="Scrie un mesaj" value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder={isStaff ? "Răspunde ca staff…" : "Scrie un mesaj…"} className="min-w-0 flex-1 rounded-xl border border-input bg-background/80 px-4 py-2.5 text-sm" />
            <button disabled={send.isPending || !text.trim()} aria-label="Trimite" className="flex shrink-0 items-center gap-2 rounded-xl bg-grad px-4 text-sm font-bold text-primary-foreground disabled:opacity-50"><Send className="h-4 w-4" /></button>
          </form>
        ) : (
          <p className="relative z-10 border-t border-border/60 bg-background/40 p-4 text-center text-sm text-muted-foreground">{closed ? "Tichetul este închis sau finalizat." : "Nu poți scrie aici."}</p>
        )}
      </div>
    </div>
  );
}
