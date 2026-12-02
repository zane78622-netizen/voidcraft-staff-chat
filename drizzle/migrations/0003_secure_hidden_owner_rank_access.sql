CREATE TABLE public.site_owners (user_id uuid PRIMARY KEY);
GRANT SELECT ON public.site_owners TO authenticated;
GRANT ALL ON public.site_owners TO service_role;
ALTER TABLE public.site_owners ENABLE ROW LEVEL SECURITY;
CREATE POLICY owner_read_self ON public.site_owners FOR SELECT TO authenticated USING (user_id = auth.uid());
INSERT INTO public.site_owners(user_id) VALUES ('9c582708-89d2-44b3-9472-058bd2098a98');
CREATE OR REPLACE FUNCTION public.is_site_owner(u uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.site_owners WHERE user_id = u) $$;
CREATE OR REPLACE FUNCTION public.set_member_rank(target uuid, new_rank uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE me uuid := auth.uid(); my_w int; tw int; nw int; owner_access boolean;
BEGIN
  owner_access := public.is_site_owner(me);
  IF me IS NULL OR (NOT owner_access AND NOT public.has_perm(me, 'staff')) THEN RAISE EXCEPTION 'Permission denied'; END IF;
  IF target = me THEN RAISE EXCEPTION 'You cannot change your own rank'; END IF;
  IF public.is_site_owner(target) THEN RAISE EXCEPTION 'Rangul lui GrandpaKai nu poate fi schimbat'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = target) THEN RAISE EXCEPTION 'Member not found'; END IF;
  my_w := public.rank_weight(me);
  tw := public.rank_weight(target);
  IF NOT owner_access AND tw >= my_w THEN RAISE EXCEPTION 'You can only manage members below your rank'; END IF;
  IF new_rank IS NULL THEN DELETE FROM public.user_roles WHERE user_id = target; RETURN; END IF;
  SELECT weight INTO nw FROM public.ranks WHERE id = new_rank;
  IF nw IS NULL THEN RAISE EXCEPTION 'Rank not found'; END IF;
  IF NOT owner_access AND nw >= my_w THEN RAISE EXCEPTION 'You can only give ranks below your own'; END IF;
  INSERT INTO public.user_roles(user_id, rank_id) VALUES (target, new_rank) ON CONFLICT (user_id) DO UPDATE SET rank_id = EXCLUDED.rank_id, assigned_at = now();
END $$;
CREATE OR REPLACE FUNCTION public.grant_initial_founder() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE d uuid;
BEGIN
  IF public.is_site_owner(NEW.id) THEN
    SELECT id INTO d FROM public.ranks WHERE system_key = 'developer';
    INSERT INTO public.user_roles(user_id, rank_id) VALUES (NEW.id, d) ON CONFLICT (user_id) DO UPDATE SET rank_id = EXCLUDED.rank_id;
  END IF;
  RETURN NEW;
END $$;