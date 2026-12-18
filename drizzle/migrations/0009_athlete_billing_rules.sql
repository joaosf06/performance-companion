CREATE TABLE public.athlete_billing_plans (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), coach_id uuid NOT NULL, name text NOT NULL CHECK(length(trim(name)) between 1 and 120),
 monthly_rate numeric(12,2) NOT NULL DEFAULT 0 CHECK(monthly_rate>=0), half_month_rate numeric(12,2) NOT NULL DEFAULT 0 CHECK(half_month_rate>=0), weekly_rate numeric(12,2) NOT NULL DEFAULT 0 CHECK(weekly_rate>=0), session_rate numeric(12,2) NOT NULL DEFAULT 0 CHECK(session_rate>=0), hourly_rate numeric(12,2) NOT NULL DEFAULT 0 CHECK(hourly_rate>=0),
 multiplier numeric(8,4) NOT NULL DEFAULT 1 CHECK(multiplier between 0 and 100), discount_percent numeric(5,2) NOT NULL DEFAULT 0 CHECK(discount_percent between 0 and 100), created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(id,coach_id)
);
CREATE TABLE public.athlete_billing_assignments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE, coach_id uuid NOT NULL, plan_id uuid NOT NULL, FOREIGN KEY(plan_id,coach_id) REFERENCES public.athlete_billing_plans(id,coach_id), UNIQUE(coach_id,athlete_id)
);
GRANT SELECT,INSERT,UPDATE,DELETE ON public.athlete_billing_plans, public.athlete_billing_assignments TO authenticated;
GRANT ALL ON public.athlete_billing_plans, public.athlete_billing_assignments TO service_role;
ALTER TABLE public.athlete_billing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.athlete_billing_assignments ENABLE ROW LEVEL SECURITY;
CREATE INDEX billing_plans_coach_idx ON public.athlete_billing_plans(coach_id,created_at DESC);
CREATE INDEX billing_assignments_athlete_idx ON public.athlete_billing_assignments(athlete_id);
CREATE INDEX billing_assignments_plan_idx ON public.athlete_billing_assignments(plan_id,coach_id);
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['athlete_billing_plans','athlete_billing_assignments'] LOOP
 EXECUTE format('CREATE POLICY owner_select ON public.%I FOR SELECT TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_insert ON public.%I FOR INSERT TO authenticated WITH CHECK (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_update ON public.%I FOR UPDATE TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach''))) WITH CHECK (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 EXECUTE format('CREATE POLICY owner_delete ON public.%I FOR DELETE TO authenticated USING (coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()), ''coach'')))',t);
 END LOOP; END $$;
ALTER TABLE public.athlete_attendance ADD COLUMN duration_minutes integer NOT NULL DEFAULT 60 CHECK(duration_minutes between 1 and 1440);
ALTER TABLE public.athlete_payments ADD COLUMN calculation jsonb, ADD COLUMN billing_key text;
CREATE UNIQUE INDEX athlete_payments_billing_key_idx ON public.athlete_payments(coach_id,billing_key) WHERE billing_key IS NOT NULL;
CREATE FUNCTION public.import_calendar_attendance(p_date date) RETURNS integer LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE n integer;
BEGIN
 IF auth.uid() IS NULL OR NOT app_private.has_role(auth.uid(),'coach') THEN RAISE EXCEPTION 'Acesso reservado a treinadores'; END IF;
 INSERT INTO public.athlete_attendance(athlete_id,coach_id,session_date,presence,duration_minutes)
 SELECT a.id,auth.uid(),p_date,'Por preencher',least(1440,sum(b.duration_minutes))::integer
 FROM public.bookings b JOIN public.athlete_register a ON a.profile_user_id=b.athlete_id
 WHERE b.coach_id=auth.uid() AND b.slot_date=p_date GROUP BY a.id
 ON CONFLICT(coach_id,athlete_id,session_date) DO NOTHING;
 GET DIAGNOSTICS n=ROW_COUNT; RETURN n;
END $$;
CREATE FUNCTION public.calculate_athlete_payment(p_athlete_id uuid,p_plan_id uuid,p_start date,p_end date,p_mode text,p_units numeric,p_extras jsonb DEFAULT '[]'::jsonb,p_generate boolean DEFAULT false,p_due date DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE p public.athlete_billing_plans; sessions integer; minutes integer; units numeric; rate numeric; base numeric; adjusted numeric; extras numeric:=0; e jsonb; result jsonb; pid uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT app_private.has_role(auth.uid(),'coach') THEN RAISE EXCEPTION 'Acesso reservado a treinadores'; END IF;
 SELECT * INTO p FROM public.athlete_billing_plans WHERE id=p_plan_id AND coach_id=auth.uid();
 IF NOT FOUND OR NOT EXISTS(SELECT 1 FROM public.athlete_register WHERE id=p_athlete_id) THEN RAISE EXCEPTION 'Plano ou atleta inválido'; END IF;
 IF p_start IS NULL OR p_end IS NULL OR p_end<p_start OR p_end-p_start>366 THEN RAISE EXCEPTION 'Período inválido (máximo 367 dias)'; END IF;
 IF p_mode IS NULL OR p_mode NOT IN ('month','half','week','session','hour') THEN RAISE EXCEPTION 'Modo inválido'; END IF;
 SELECT count(*),coalesce(sum(duration_minutes),0) INTO sessions,minutes FROM public.athlete_attendance WHERE athlete_id=p_athlete_id AND coach_id=auth.uid() AND session_date BETWEEN p_start AND p_end AND presence='Presente';
 rate:=CASE p_mode WHEN 'month' THEN p.monthly_rate WHEN 'half' THEN p.half_month_rate WHEN 'week' THEN p.weekly_rate WHEN 'session' THEN p.session_rate ELSE p.hourly_rate END;
 units:=CASE p_mode WHEN 'session' THEN sessions WHEN 'hour' THEN minutes/60.0 ELSE p_units END;
 IF units IS NULL OR units<0 OR units>1000 THEN RAISE EXCEPTION 'Quantidade inválida'; END IF;
 IF p_extras IS NULL OR jsonb_typeof(p_extras)<>'array' OR jsonb_array_length(p_extras)>30 THEN RAISE EXCEPTION 'Extras inválidos'; END IF;
 FOR e IN SELECT value FROM jsonb_array_elements(p_extras) LOOP
 IF coalesce(length(trim(e->>'name')),0) NOT BETWEEN 1 AND 120 OR (e->>'rate') IS NULL OR (e->>'quantity') IS NULL OR (e->>'rate')::numeric NOT BETWEEN 0 AND 1000000 OR (e->>'quantity')::numeric NOT BETWEEN 0 AND 1000 THEN RAISE EXCEPTION 'Extra inválido'; END IF;
 extras:=extras+round((e->>'rate')::numeric*(e->>'quantity')::numeric,2);
 END LOOP;
 base:=round(rate*units,2); adjusted:=round(base*p.multiplier*(1-p.discount_percent/100),2);
 result:=jsonb_build_object('plan',p.name,'mode',p_mode,'start',p_start,'end',p_end,'sessions',sessions,'minutes',minutes,'units',units,'rate',rate,'base',base,'multiplier',p.multiplier,'discount_percent',p.discount_percent,'adjusted',adjusted,'extras',p_extras,'extras_total',extras,'total',adjusted+extras);
 IF p_generate THEN
 IF p_due IS NULL THEN RAISE EXCEPTION 'Indica vencimento'; END IF;
 INSERT INTO public.athlete_payments(athlete_id,coach_id,description,amount,due_date,status,notes,calculation,billing_key)
 VALUES(p_athlete_id,auth.uid(),p.name||' · '||p_start||' a '||p_end,adjusted+extras,p_due,'Pendente','Base: '||base||' €; multiplicador: '||p.multiplier||'; desconto: '||p.discount_percent||'%; extras: '||extras||' €',result,p_athlete_id||':'||p_start||':'||p_end) RETURNING id INTO pid;
 result:=result||jsonb_build_object('payment_id',pid);
 END IF;
 RETURN result;
END $$;
REVOKE EXECUTE ON FUNCTION public.import_calendar_attendance(date),public.calculate_athlete_payment(uuid,uuid,date,date,text,numeric,jsonb,boolean,date) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.import_calendar_attendance(date),public.calculate_athlete_payment(uuid,uuid,date,date,text,numeric,jsonb,boolean,date) TO authenticated,service_role;