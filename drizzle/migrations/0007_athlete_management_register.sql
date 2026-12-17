CREATE TABLE public.athlete_register (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 profile_user_id uuid UNIQUE REFERENCES public.profiles(user_id) ON DELETE CASCADE,
 full_name text NOT NULL DEFAULT '', birth_date date, phone text, guardian_phone text, instagram text, position text, age_group text, current_club text,
 created_by uuid, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX athlete_register_created_by_idx ON public.athlete_register(created_by);
GRANT SELECT,INSERT,UPDATE,DELETE ON public.athlete_register TO authenticated;
GRANT ALL ON public.athlete_register TO service_role;
ALTER TABLE public.athlete_register ENABLE ROW LEVEL SECURITY;
CREATE POLICY register_select ON public.athlete_register FOR SELECT TO authenticated USING ((select app_private.has_role((select auth.uid()), 'coach')));
CREATE POLICY register_insert ON public.athlete_register FOR INSERT TO authenticated WITH CHECK ((select app_private.has_role((select auth.uid()), 'coach')) AND created_by=(select auth.uid()) AND profile_user_id IS NULL);
CREATE POLICY register_update ON public.athlete_register FOR UPDATE TO authenticated USING ((select app_private.has_role((select auth.uid()), 'coach')) AND profile_user_id IS NULL AND created_by=(select auth.uid())) WITH CHECK ((select app_private.has_role((select auth.uid()), 'coach')) AND profile_user_id IS NULL AND created_by=(select auth.uid()));
INSERT INTO public.athlete_register(profile_user_id) SELECT user_id FROM public.profiles;
CREATE FUNCTION app_private.register_new_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN INSERT INTO public.athlete_register(profile_user_id) VALUES(NEW.user_id) ON CONFLICT(profile_user_id) DO NOTHING; RETURN NEW; END $$;
REVOKE EXECUTE ON FUNCTION app_private.register_new_profile() FROM public,anon,authenticated;
CREATE TRIGGER register_profile AFTER INSERT ON public.profiles FOR EACH ROW EXECUTE FUNCTION app_private.register_new_profile();
CREATE VIEW public.athlete_directory WITH (security_invoker=true) AS SELECT r.id, r.profile_user_id, COALESCE(p.full_name,r.full_name) AS full_name, COALESCE(p.birth_date,r.birth_date) AS birth_date, COALESCE(p.phone,r.phone) AS phone, COALESCE(p.guardian_phone,r.guardian_phone) AS guardian_phone, COALESCE(p.instagram,r.instagram) AS instagram, COALESCE(p.position,r.position) AS position, COALESCE(p.age_group,r.age_group) AS age_group, COALESCE(p.current_club,r.current_club) AS current_club, p.short_id,p.avatar_url,r.created_by,r.created_at FROM public.athlete_register r LEFT JOIN public.profiles p ON p.user_id=r.profile_user_id WHERE r.profile_user_id IS NULL OR NOT EXISTS(SELECT 1 FROM public.user_roles u WHERE u.user_id=r.profile_user_id AND u.role='coach');
GRANT SELECT ON public.athlete_directory TO authenticated,service_role;
CREATE TABLE public.athlete_attendance (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE, coach_id uuid NOT NULL, session_date date NOT NULL, presence text NOT NULL DEFAULT 'Por preencher' CHECK(presence IN ('Por preencher','Presente','Faltou','Justificada')), rating integer CHECK(rating BETWEEN 1 AND 5), notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(coach_id,athlete_id,session_date)
);
CREATE TABLE public.athlete_session_packages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE, coach_id uuid NOT NULL, title text NOT NULL, purchased_sessions integer NOT NULL CHECK(purchased_sessions>0), start_date date NOT NULL, notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.athlete_payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE, coach_id uuid NOT NULL, description text NOT NULL, amount numeric(10,2) NOT NULL CHECK(amount>=0), due_date date NOT NULL, paid_date date, status text NOT NULL DEFAULT 'Pendente' CHECK(status IN ('Pago','Pendente')), notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), CHECK((status='Pago' AND paid_date IS NOT NULL) OR (status='Pendente' AND paid_date IS NULL))
);
CREATE TABLE public.athlete_equipment_purchases (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE, coach_id uuid NOT NULL, item text NOT NULL, size text NOT NULL DEFAULT '', quantity integer NOT NULL DEFAULT 1 CHECK(quantity>0), amount numeric(10,2) NOT NULL DEFAULT 0 CHECK(amount>=0), purchase_date date NOT NULL, delivered boolean NOT NULL DEFAULT false, notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now()
);
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['athlete_attendance','athlete_session_packages','athlete_payments','athlete_equipment_purchases'] LOOP
 EXECUTE format('GRANT SELECT,INSERT,UPDATE,DELETE ON public.%I TO authenticated',t);
 EXECUTE format('GRANT ALL ON public.%I TO service_role',t);
 EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',t);
 EXECUTE format('CREATE INDEX %I ON public.%I(athlete_id)',t||'_athlete_idx',t);
 EXECUTE format('CREATE INDEX %I ON public.%I(coach_id,created_at DESC)',t||'_coach_idx',t);
 EXECUTE format('CREATE POLICY owner_select ON public.%I FOR SELECT TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_insert ON public.%I FOR INSERT TO authenticated WITH CHECK (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_update ON public.%I FOR UPDATE TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach''))) WITH CHECK (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_delete ON public.%I FOR DELETE TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
END LOOP; END $$;
CREATE FUNCTION public.athlete_register_metrics() RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$ SELECT jsonb_build_object('athletes',(SELECT count(*) FROM public.athlete_directory),'present_today',(SELECT count(*) FROM public.athlete_attendance WHERE coach_id=auth.uid() AND session_date=current_date AND presence='Presente'),'pending_payments',(SELECT COALESCE(sum(amount),0) FROM public.athlete_payments WHERE coach_id=auth.uid() AND status='Pendente'),'undelivered',(SELECT count(*) FROM public.athlete_equipment_purchases WHERE coach_id=auth.uid() AND NOT delivered)) $$;
REVOKE EXECUTE ON FUNCTION public.athlete_register_metrics() FROM public,anon;
GRANT EXECUTE ON FUNCTION public.athlete_register_metrics() TO authenticated,service_role;