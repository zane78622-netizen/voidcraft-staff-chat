CREATE FUNCTION public.set_rank_color(target_rank uuid, new_color text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_perm(auth.uid(), '*') THEN RAISE EXCEPTION 'Doar Founder poate schimba culorile'; END IF;
  IF new_color NOT IN ('violet','gold','pink','cyan','red','blue','green','mint') THEN RAISE EXCEPTION 'Culoare invalidă'; END IF;
  UPDATE ranks SET color = new_color WHERE id = target_rank;
END $$;
REVOKE ALL ON FUNCTION public.set_rank_color(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_rank_color(uuid, text) TO authenticated;