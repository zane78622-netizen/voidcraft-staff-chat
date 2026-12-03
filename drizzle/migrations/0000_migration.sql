
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  minecraft_username text NOT NULL CHECK (minecraft_username ~ '^[A-Za-z0-9_]{3,16}$'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX profiles_mc_unique
ON public.profiles (lower(minecraft_username));

GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY profiles_read
ON public.profiles FOR SELECT TO authenticated
USING (true);

CREATE POLICY profiles_update_own
ON public.profiles FOR UPDATE TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());


-- RANKS

CREATE TABLE public.ranks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  color text NOT NULL DEFAULT 'violet',
  weight integer NOT NULL DEFAULT 0,
  permissions text[] NOT NULL DEFAULT '{}',
  system_key text UNIQUE
);

GRANT SELECT ON public.ranks TO anon, authenticated;
GRANT ALL ON public.ranks TO service_role;

ALTER TABLE public.ranks ENABLE ROW LEVEL SECURITY;

CREATE POLICY ranks_read
ON public.ranks FOR SELECT TO anon, authenticated
USING (true);

INSERT INTO public.ranks(name,color,weight,permissions,system_key) VALUES
('T-Helper','mint',10,ARRAY['tickets'],'t-helper'),
('Helper','green',20,ARRAY['tickets'],'helper'),
('Moderator','blue',30,ARRAY['tickets','punishments'],'moderator'),
('Admin','red',40,ARRAY['tickets','punishments','applications'],'admin'),
('Secretar','cyan',50,ARRAY['tickets','punishments','applications','staff'],'secretar'),
('Manager','pink',60,ARRAY['tickets','punishments','applications','staff'],'manager'),
('Developer','cyan',70,ARRAY['*'],'developer'),
('T-Manager','pink',80,ARRAY['tickets','punishments','applications','staff'],'t-manager'),
('Co-Founder','gold',90,ARRAY['*'],'co-founder'),
('Founder','violet',100,ARRAY['*'],'founder');


-- USER ROLES

CREATE TABLE public.user_roles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  rank_id uuid NOT NULL REFERENCES public.ranks(id),
  assigned_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX user_roles_rank_idx ON public.user_roles(rank_id);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY roles_read
ON public.user_roles FOR SELECT TO authenticated
USING (true);


-- RANK WEIGHT

CREATE FUNCTION public.rank_weight(u uuid)
RETURNS integer
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((
    SELECT r.weight
    FROM user_roles ur
    JOIN ranks r ON r.id = ur.rank_id
    WHERE ur.user_id = u
  ), 0)
$$;


-- PERMISSIONS

CREATE FUNCTION public.has_perm(u uuid, p text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((
    SELECT '*' = ANY(r.permissions)
      OR p = ANY(r.permissions)
    FROM user_roles ur
    JOIN ranks r ON r.id = ur.rank_id
    WHERE ur.user_id = u
  ), false)
$$;


-- CHANGE MEMBER RANK

CREATE FUNCTION public.set_member_rank(target uuid, new_rank uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  me uuid := auth.uid();
  my_w int;
  tw int;
  nw int;
BEGIN
  IF me IS NULL OR NOT public.has_perm(me, 'staff') THEN
    RAISE EXCEPTION 'Permission denied';
  END IF;

  IF target = me THEN
    RAISE EXCEPTION 'You cannot change your own rank';
  END IF;

  IF EXISTS (
    SELECT 1 FROM profiles
    WHERE id = target
    AND lower(minecraft_username) = 'grandpakai'
  ) THEN
    RAISE EXCEPTION 'Rangul lui GrandpaKai nu poate fi schimbat';
  END IF;

  my_w := public.rank_weight(me);
  tw := public.rank_weight(target);

  IF tw >= my_w THEN
    RAISE EXCEPTION 'You can only manage members below your rank';
  END IF;

  IF new_rank IS NULL THEN
    DELETE FROM user_roles WHERE user_id = target;
    RETURN;
  END IF;

  SELECT weight INTO nw
  FROM ranks
  WHERE id = new_rank;

  IF nw IS NULL THEN
    RAISE EXCEPTION 'Rank not found';
  END IF;

  IF nw >= my_w THEN
    RAISE EXCEPTION 'You can only give ranks below your own';
  END IF;

  INSERT INTO user_roles(user_id, rank_id)
  VALUES (target, new_rank)
  ON CONFLICT (user_id)
  DO UPDATE SET
    rank_id = EXCLUDED.rank_id,
    assigned_at = now();
END
$$;

REVOKE ALL ON FUNCTION public.rank_weight(uuid),
public.has_perm(uuid,text),
public.set_member_rank(uuid,uuid)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.rank_weight(uuid),
public.has_perm(uuid,text),
public.set_member_rank(uuid,uuid)
TO authenticated, service_role;


-- TICKETS

CREATE TABLE public.tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL DEFAULT auth.uid()
    REFERENCES public.profiles(id) ON DELETE CASCADE,
  category text NOT NULL DEFAULT 'General'
    CHECK (category = ANY (ARRAY[
      'General','BoxPvP','Survival Earth','Report',
      'Appeal','Staff apply','Media apply','Complaint','Unban'
    ])),
  title text NOT NULL CHECK (length(title) BETWEEN 3 AND 120),
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
  status text NOT NULL DEFAULT 'Open'
    CHECK (status IN ('Open','In progress','Closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX tickets_owner_idx
ON public.tickets(owner_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE ON public.tickets TO authenticated;
GRANT ALL ON public.tickets TO service_role;

ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY tickets_read
ON public.tickets FOR SELECT TO authenticated
USING (
  owner_id = auth.uid()
  OR public.has_perm(auth.uid(),'tickets')
);

CREATE POLICY tickets_insert
ON public.tickets FOR INSERT TO authenticated
WITH CHECK (
  owner_id = auth.uid()
  AND status = 'Open'
);

CREATE POLICY tickets_update_staff
ON public.tickets FOR UPDATE TO authenticated
USING (public.has_perm(auth.uid(),'tickets'))
WITH CHECK (public.has_perm(auth.uid(),'tickets'));


-- TICKET MESSAGES

CREATE TABLE public.ticket_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL
    REFERENCES public.tickets(id) ON DELETE CASCADE,
  author_id uuid NOT NULL DEFAULT auth.uid()
    REFERENCES public.profiles(id) ON DELETE CASCADE,
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ticket_messages_ticket_idx
ON public.ticket_messages(ticket_id, created_at);

CREATE INDEX ticket_messages_author_idx
ON public.ticket_messages(author_id);

GRANT SELECT, INSERT ON public.ticket_messages TO authenticated;
GRANT ALL ON public.ticket_messages TO service_role;

ALTER TABLE public.ticket_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY ticket_messages_read
ON public.ticket_messages FOR SELECT TO authenticated
USING (
  public.has_perm(auth.uid(),'tickets')
  OR EXISTS (
    SELECT 1 FROM public.tickets t
    WHERE t.id = ticket_id
    AND t.owner_id = auth.uid()
  )
);

CREATE POLICY ticket_messages_insert
ON public.ticket_messages FOR INSERT TO authenticated
WITH CHECK (
  author_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.tickets t
    WHERE t.id = ticket_id
    AND t.status <> 'Closed'
    AND (
      t.owner_id = auth.uid()
      OR public.has_perm(auth.uid(),'tickets')
    )
  )
);


-- NEW USER PROFILE

CREATE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles(id, minecraft_username)
  VALUES (
    NEW.id,
    COALESCE(
      NULLIF(NEW.raw_user_meta_data->>'minecraft_username',''),
      'Player_' || substr(replace(NEW.id::text,'-',''),1,8)
    )
  );

  RETURN NEW;
END
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();


-- INITIAL FOUNDER RANK

CREATE FUNCTION public.grant_initial_founder()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
DECLARE d uuid;
BEGIN
  IF lower(NEW.minecraft_username) = 'grandpakai' THEN
    SELECT id INTO d
    FROM ranks
    WHERE system_key = 'developer';

    INSERT INTO user_roles(user_id, rank_id)
    VALUES (NEW.id, d)
    ON CONFLICT (user_id)
    DO UPDATE SET rank_id = EXCLUDED.rank_id;
  END IF;

  RETURN NEW;
END
$$;

REVOKE ALL ON FUNCTION public.grant_initial_founder()
FROM PUBLIC, anon, authenticated;

CREATE TRIGGER grant_initial_founder
AFTER INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.grant_initial_founder();


-- RANK COLORS

CREATE FUNCTION public.set_rank_color(target_rank uuid, new_color text)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL
    OR NOT public.has_perm(auth.uid(), '*') THEN
    RAISE EXCEPTION 'Doar Founder poate schimba culorile';
  END IF;

  IF new_color NOT IN (
    'violet','gold','pink','cyan',
    'red','blue','green','mint'
  ) THEN
    RAISE EXCEPTION 'Culoare invalidă';
  END IF;

  UPDATE ranks
  SET color = new_color
  WHERE id = target_rank;
END
$$;

REVOKE ALL ON FUNCTION public.set_rank_color(uuid, text)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.set_rank_color(uuid, text)
TO authenticated;


-- SITE COLORS

CREATE TABLE public.site_colors (
  key text PRIMARY KEY,
  color text NOT NULL
);

GRANT SELECT ON public.site_colors TO anon, authenticated;
GRANT ALL ON public.site_colors TO service_role;

ALTER TABLE public.site_colors ENABLE ROW LEVEL SECURITY;

CREATE POLICY site_colors_read
ON public.site_colors FOR SELECT TO anon, authenticated
USING (true);

INSERT INTO public.site_colors(key,color)
VALUES ('boxpvp','pink'),('earth','violet');


-- CHANGE SITE COLORS

CREATE FUNCTION public.set_site_color(target_key text, new_color text)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL
    OR NOT public.has_perm(auth.uid(), '*') THEN
    RAISE EXCEPTION 'Doar Founder poate schimba culorile';
  END IF;

  IF new_color NOT IN (
    'violet','gold','pink','cyan',
    'red','blue','green','mint'
  ) THEN
    RAISE EXCEPTION 'Culoare invalidă';
  END IF;

  UPDATE site_colors
  SET color = new_color
  WHERE key = target_key;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Secțiune necunoscută';
  END IF;
END
$$;

REVOKE ALL ON FUNCTION public.set_site_color(text, text)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.set_site_color(text, text)
TO authenticated;
