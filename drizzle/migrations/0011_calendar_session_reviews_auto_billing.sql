ALTER TABLE public.athlete_billing_assignments
 ADD COLUMN auto_charge boolean NOT NULL DEFAULT true,
 ADD COLUMN auto_mode text NOT NULL DEFAULT 'session' CHECK(auto_mode IN ('session','hour'));

ALTER TABLE public.athlete_payments
 ADD COLUMN booking_id uuid REFERENCES public.bookings(id) ON DELETE SET NULL;
CREATE UNIQUE INDEX athlete_payments_booking_idx ON public.athlete_payments(coach_id,booking_id) WHERE booking_id IS NOT NULL;
CREATE INDEX athlete_payments_booking_lookup_idx ON public.athlete_payments(booking_id);

CREATE TABLE public.session_reviews (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 booking_id uuid UNIQUE REFERENCES public.bookings(id) ON DELETE SET NULL,
 coach_id uuid NOT NULL,
 athlete_id uuid NOT NULL REFERENCES public.athlete_register(id) ON DELETE CASCADE,
 session_date date NOT NULL,
 start_time time NOT NULL,
 duration_minutes integer NOT NULL CHECK(duration_minutes BETWEEN 1 AND 1440),
 occurred boolean NOT NULL,
 physical_condition integer CHECK(physical_condition BETWEEN 1 AND 5),
 finishing integer CHECK(finishing BETWEEN 1 AND 5),
 weak_foot integer CHECK(weak_foot BETWEEN 1 AND 5),
 passing integer CHECK(passing BETWEEN 1 AND 5),
 mobility integer CHECK(mobility BETWEEN 1 AND 5),
 notes text NOT NULL DEFAULT '' CHECK(length(notes)<=2000),
 payment_id uuid REFERENCES public.athlete_payments(id) ON DELETE SET NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT,INSERT ON public.session_reviews TO authenticated;
GRANT ALL ON public.session_reviews TO service_role;
ALTER TABLE public.session_reviews ENABLE ROW LEVEL SECURITY;
CREATE INDEX session_reviews_coach_date_idx ON public.session_reviews(coach_id,created_at DESC);
CREATE INDEX session_reviews_athlete_idx ON public.session_reviews(athlete_id,created_at DESC);
CREATE INDEX session_reviews_payment_idx ON public.session_reviews(payment_id);
CREATE POLICY owner_select ON public.session_reviews FOR SELECT TO authenticated
 USING(coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()),'coach')));
CREATE POLICY owner_insert ON public.session_reviews FOR INSERT TO authenticated
 WITH CHECK(coach_id=(select auth.uid()) AND (select app_private.has_role((select auth.uid()),'coach')));

CREATE VIEW public.coach_session_review_queue WITH (security_invoker=true) AS
SELECT b.id AS booking_id,b.coach_id,a.id AS athlete_id,a.full_name,b.athlete_id AS profile_user_id,
 b.slot_date,b.start_time,b.duration_minutes
FROM public.bookings b
JOIN public.athlete_register a ON a.profile_user_id=b.athlete_id
LEFT JOIN public.session_reviews r ON r.booking_id=b.id
WHERE b.coach_id=auth.uid() AND r.id IS NULL
 AND ((b.slot_date+b.start_time) AT TIME ZONE 'Europe/Lisbon'+make_interval(mins=>b.duration_minutes))<=now();
GRANT SELECT ON public.coach_session_review_queue TO authenticated,service_role;

CREATE FUNCTION public.review_calendar_booking(
 p_booking_id uuid,p_occurred boolean,p_physical_condition integer DEFAULT NULL,
 p_finishing integer DEFAULT NULL,p_weak_foot integer DEFAULT NULL,p_passing integer DEFAULT NULL,
 p_mobility integer DEFAULT NULL,p_notes text DEFAULT '',p_due date DEFAULT NULL
) RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE b public.bookings; a public.athlete_register; assignment public.athlete_billing_assignments;
 p public.athlete_billing_plans; overall integer; units numeric; rate numeric; base numeric;
 amount numeric; payment uuid; result jsonb;
BEGIN
 IF auth.uid() IS NULL OR NOT app_private.has_role(auth.uid(),'coach') THEN
  RAISE EXCEPTION 'Acesso reservado a treinadores';
 END IF;
 IF p_occurred IS NULL OR p_notes IS NULL OR length(p_notes)>2000 THEN
  RAISE EXCEPTION 'Confirmação ou observações inválidas';
 END IF;
 IF (SELECT bool_or(v IS NOT NULL AND v NOT BETWEEN 1 AND 5) FROM unnest(ARRAY[p_physical_condition,p_finishing,p_weak_foot,p_passing,p_mobility]) AS ratings(v)) THEN
  RAISE EXCEPTION 'As avaliações devem estar entre 1 e 5';
 END IF;
 SELECT * INTO b FROM public.bookings WHERE id=p_booking_id AND coach_id=auth.uid();
 IF NOT FOUND THEN RAISE EXCEPTION 'Marcação não encontrada'; END IF;
 IF EXISTS(SELECT 1 FROM public.session_reviews WHERE booking_id=b.id) THEN
  RAISE EXCEPTION 'Este treino já foi confirmado';
 END IF;
 IF ((b.slot_date+b.start_time) AT TIME ZONE 'Europe/Lisbon'+make_interval(mins=>b.duration_minutes))>now() THEN
  RAISE EXCEPTION 'O treino ainda não terminou';
 END IF;
 SELECT * INTO a FROM public.athlete_register WHERE profile_user_id=b.athlete_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'O atleta não tem ficha na Base de Dados'; END IF;
 IF p_occurred THEN
  overall:=(SELECT round(avg(v))::integer FROM unnest(ARRAY[p_physical_condition,p_finishing,p_weak_foot,p_passing,p_mobility]) AS ratings(v) WHERE v IS NOT NULL);
 END IF;
 INSERT INTO public.athlete_attendance(athlete_id,coach_id,session_date,presence,rating,notes,duration_minutes)
 VALUES(a.id,auth.uid(),b.slot_date,CASE WHEN p_occurred THEN 'Presente' ELSE 'Faltou' END,overall,p_notes,b.duration_minutes)
 ON CONFLICT(coach_id,athlete_id,session_date) DO UPDATE SET
  presence=EXCLUDED.presence,rating=EXCLUDED.rating,duration_minutes=EXCLUDED.duration_minutes,
  notes=CASE WHEN EXCLUDED.notes<>'' THEN EXCLUDED.notes ELSE athlete_attendance.notes END;
 IF p_occurred THEN
  SELECT * INTO assignment FROM public.athlete_billing_assignments
   WHERE athlete_id=a.id AND coach_id=auth.uid() AND auto_charge;
  IF FOUND THEN
   SELECT * INTO p FROM public.athlete_billing_plans WHERE id=assignment.plan_id AND coach_id=auth.uid();
   rate:=CASE assignment.auto_mode WHEN 'session' THEN p.session_rate ELSE p.hourly_rate END;
   units:=CASE assignment.auto_mode WHEN 'session' THEN 1 ELSE b.duration_minutes/60.0 END;
   base:=round(rate*units,2);
   amount:=round(base*p.multiplier*(1-p.discount_percent/100),2);
   INSERT INTO public.athlete_payments(athlete_id,coach_id,description,amount,due_date,status,notes,calculation,billing_key,booking_id)
   VALUES(a.id,auth.uid(),'Treino · '||b.slot_date||' · '||to_char(b.start_time,'HH24:MI'),amount,
    coalesce(p_due,current_date),'Pendente',
    p.name||': '||units||' × '||rate||' €; multiplicador: '||p.multiplier||'; desconto: '||p.discount_percent||'%',
    jsonb_build_object('plan',p.name,'mode',assignment.auto_mode,'source','booking','session_date',b.slot_date,
     'start_time',b.start_time,'minutes',b.duration_minutes,'units',units,'rate',rate,'base',base,
     'multiplier',p.multiplier,'discount_percent',p.discount_percent,'adjusted',amount,
     'extras',jsonb_build_array(),'extras_total',0,'total',amount),
    'booking:'||b.id,b.id) RETURNING id INTO payment;
  END IF;
 END IF;
 INSERT INTO public.session_reviews(booking_id,coach_id,athlete_id,session_date,start_time,duration_minutes,
  occurred,physical_condition,finishing,weak_foot,passing,mobility,notes,payment_id)
 VALUES(b.id,auth.uid(),a.id,b.slot_date,b.start_time,b.duration_minutes,p_occurred,
  CASE WHEN p_occurred THEN p_physical_condition END,CASE WHEN p_occurred THEN p_finishing END,
  CASE WHEN p_occurred THEN p_weak_foot END,CASE WHEN p_occurred THEN p_passing END,
  CASE WHEN p_occurred THEN p_mobility END,p_notes,payment);
 result:=jsonb_build_object('athlete_id',a.id,'athlete_name',a.full_name,'occurred',p_occurred,
  'payment_created',payment IS NOT NULL,'payment_id',payment,'amount',amount);
 RETURN result;
END $$;
REVOKE EXECUTE ON FUNCTION public.review_calendar_booking(uuid,boolean,integer,integer,integer,integer,integer,text,date) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.review_calendar_booking(uuid,boolean,integer,integer,integer,integer,integer,text,date) TO authenticated,service_role;