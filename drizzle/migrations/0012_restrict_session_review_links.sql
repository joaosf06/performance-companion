DROP POLICY owner_insert ON public.session_reviews;
CREATE POLICY owner_insert ON public.session_reviews FOR INSERT TO authenticated
 WITH CHECK(
  coach_id=(select auth.uid())
  AND (select app_private.has_role((select auth.uid()),'coach'))
  AND (booking_id IS NULL OR EXISTS(SELECT 1 FROM public.bookings b WHERE b.id=booking_id AND b.coach_id=(select auth.uid())))
  AND (payment_id IS NULL OR EXISTS(SELECT 1 FROM public.athlete_payments p WHERE p.id=payment_id AND p.coach_id=(select auth.uid()) AND p.athlete_id=session_reviews.athlete_id))
 );