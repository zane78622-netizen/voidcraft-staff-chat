-- Revendică / Transferă: who from staff currently handles the ticket.
ALTER TABLE public.tickets ADD COLUMN IF NOT EXISTS claimed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL;
--> statement-breakpoint
-- New statuses: application decisions and complaint withdrawal.
ALTER TABLE public.tickets DROP CONSTRAINT IF EXISTS tickets_status_check;
--> statement-breakpoint
ALTER TABLE public.tickets ADD CONSTRAINT tickets_status_check CHECK (status IN ('Open','In progress','Closed','Accepted','Testing','Rejected','Withdrawn'));
--> statement-breakpoint
-- The author may only withdraw their own open complaint.
DROP POLICY IF EXISTS tickets_withdraw_owner ON public.tickets;
--> statement-breakpoint
CREATE POLICY tickets_withdraw_owner ON public.tickets FOR UPDATE TO authenticated
  USING (owner_id = auth.uid() AND category = 'Complaint' AND status IN ('Open','In progress'))
  WITH CHECK (owner_id = auth.uid() AND category = 'Complaint' AND status = 'Withdrawn');
--> statement-breakpoint
-- Non-staff may change nothing but the status; a ticket can only be claimed by / transferred to staff.
CREATE OR REPLACE FUNCTION public.tickets_guard_update() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_perm(auth.uid(), 'tickets') AND (NEW.title IS DISTINCT FROM OLD.title OR NEW.body IS DISTINCT FROM OLD.body
     OR NEW.category IS DISTINCT FROM OLD.category OR NEW.owner_id IS DISTINCT FROM OLD.owner_id OR NEW.claimed_by IS DISTINCT FROM OLD.claimed_by) THEN
    RAISE EXCEPTION 'Permission denied';
  END IF;
  IF NEW.claimed_by IS NOT NULL AND NEW.claimed_by IS DISTINCT FROM OLD.claimed_by AND NOT public.has_perm(NEW.claimed_by, 'tickets') THEN
    RAISE EXCEPTION 'Tichetul poate fi dat doar unui membru staff';
  END IF;
  RETURN NEW;
END $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION public.tickets_guard_update() FROM PUBLIC, anon, authenticated;
--> statement-breakpoint
DROP TRIGGER IF EXISTS tickets_guard_update ON public.tickets;
--> statement-breakpoint
CREATE TRIGGER tickets_guard_update BEFORE UPDATE ON public.tickets FOR EACH ROW EXECUTE FUNCTION public.tickets_guard_update();
--> statement-breakpoint
-- No new chat messages once a ticket is closed, decided or withdrawn.
DROP POLICY IF EXISTS ticket_messages_insert ON public.ticket_messages;
--> statement-breakpoint
CREATE POLICY ticket_messages_insert ON public.ticket_messages FOR INSERT TO authenticated WITH CHECK (
  author_id = auth.uid() AND EXISTS (SELECT 1 FROM public.tickets t WHERE t.id = ticket_id AND t.status IN ('Open','In progress')
    AND (t.owner_id = auth.uid() OR public.has_perm(auth.uid(),'tickets'))));
