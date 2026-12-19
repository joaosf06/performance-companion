import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck, Clock } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { displayDate, euro } from '@/lib/athleteManagement';
import { formatTime, slotEndTime } from '@/lib/bookings';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const PAGE_SIZE = 20;
const ratings = [
  ['physical_condition', 'Condição física'], ['finishing', 'Finalização'], ['weak_foot', 'Pior pé'],
  ['passing', 'Passe'], ['mobility', 'Mobilidade'],
] as const;
type ReviewRow = {
  id: string; session_date: string; start_time: string; duration_minutes: number; occurred: boolean; notes: string;
  physical_condition: number | null; finishing: number | null; weak_foot: number | null; passing: number | null; mobility: number | null;
  athlete_register: { full_name: string | null } | null;
  athlete_payments: { amount: number; status: string } | null;
};

export default function SessionReviewHistory({ coachId, selected }: { coachId: string; selected: string }) {
  const [params, setParams] = useSearchParams();
  const page = Math.max(0, Number(params.get('treinosPagina')) || 0);
  const query = useQuery({
    queryKey: ['athlete-register', coachId, 'session-reviews', selected, page],
    queryFn: async () => {
      let q = supabase.from('session_reviews').select('*, athlete_register:athlete_directory(full_name), athlete_payments(amount,status)', { count: 'exact' }).eq('coach_id', coachId);
      if (selected) q = q.eq('athlete_id', selected);
      const r = await q.order('created_at', { ascending: false }).order('id').range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (r.error) throw r.error;
      return { rows: (r.data || []) as unknown as ReviewRow[], count: r.count || 0 };
    },
  });
  const setPage = (value: number) => setParams(old => { const next = new URLSearchParams(old); if (value) next.set('treinosPagina', String(value)); else next.delete('treinosPagina'); return next; });
  return <section className="space-y-4 border-t pt-5" aria-label="Treinos do calendário avaliados">
    <div><h3 className="flex items-center gap-2 text-lg font-semibold"><CalendarCheck className="h-5 w-5 text-primary" />Treinos do calendário</h3><p className="mt-1 text-xs text-muted-foreground">Confirmações, avaliações detalhadas e cobranças automáticas.</p></div>
    {query.error ? <div role="alert" className="rounded-lg border border-destructive/40 p-4 text-sm"><p>Não foi possível carregar os treinos confirmados.</p><Button variant="outline" size="sm" className="mt-3" onClick={() => void query.refetch()}>Tentar novamente</Button></div>
      : query.isPending ? <p className="text-sm text-muted-foreground">A carregar treinos…</p>
      : !query.data.rows.length ? <p className="rounded-lg bg-secondary/30 p-4 text-sm text-muted-foreground">Ainda não há treinos do calendário confirmados.</p>
      : <>{query.data.rows.map(review => <article key={review.id} className="space-y-3 rounded-lg border border-primary/20 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h4 className="font-semibold">{review.athlete_register?.full_name || 'Atleta'}</h4><p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{displayDate(review.session_date)} · {formatTime(review.start_time)}–{slotEndTime(review.start_time, review.duration_minutes)} · {review.duration_minutes} min</p></div><Badge variant={review.occurred ? 'default' : 'secondary'}>{review.occurred ? 'Realizado' : 'Não realizado'}</Badge></div>
        {review.occurred && <div className="flex flex-wrap gap-2">{ratings.map(([key, label]) => review[key] !== null && <Badge key={key} variant="outline">{label}: {review[key]} / 5</Badge>)}</div>}
        {review.notes && <p className="whitespace-pre-wrap text-sm text-muted-foreground">{review.notes}</p>}
        {review.athlete_payments && <p className="text-sm"><strong>{euro(Number(review.athlete_payments.amount))}</strong> <span className="text-muted-foreground">· pagamento {review.athlete_payments.status.toLowerCase()}</span></p>}
      </article>)}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground"><span>{query.data.count} treinos · Página {page + 1}</span><div className="flex gap-2"><Button variant="outline" size="sm" disabled={!page} onClick={() => setPage(page - 1)}>Anterior</Button><Button variant="outline" size="sm" disabled={(page + 1) * PAGE_SIZE >= query.data.count} onClick={() => setPage(page + 1)}>Seguinte</Button></div></div></>}
  </section>;
}
