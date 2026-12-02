CREATE FUNCTION public.grant_initial_founder() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE f uuid;
BEGIN
  SELECT id INTO f FROM ranks WHERE system_key = 'founder';
  IF lower(NEW.minecraft_username) = 'grandpakai'
     AND NOT EXISTS (SELECT 1 FROM user_roles WHERE rank_id = f) THEN
    INSERT INTO user_roles(user_id, rank_id) VALUES (NEW.id, f);
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.grant_initial_founder() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER grant_initial_founder AFTER INSERT ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.grant_initial_founder();
DELETE FROM public.tickets WHERE title = 'Test ticket';