import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, CalendarCheck, Clock, RotateCcw } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { displayDate, euro, localDate } from '@/lib/athleteManagement';
import { formatTime, slotEndTime } from '@/lib/bookings';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

type QueueItem = Tables<'coach_session_review_queue'>;
type RatingKey = 'physical_condition' | 'finishing' | 'weak_foot' | 'passing' | 'mobility';
type ReviewResult = { occurred: boolean; payment_created: boolean; amount: number | null; athlete_name: string };
const ratingFields: { key: RatingKey; label: string }[] = [
  { key: 'physical_condition', label: 'Condição física' },
  { key: 'finishing', label: 'Finalização' },
  { key: 'weak_foot', label: 'Pior pé' },
  { key: 'passing', label: 'Passe' },
  { key: 'mobility', label: 'Mobilidade' },
];
const blankRatings: Record<RatingKey, string> = { physical_condition: '', finishing: '', weak_foot: '', passing: '', mobility: '' };
const selectStyle = 'h-10 w-full rounded-md border border-input bg-background px-3 text-sm';

export default function SessionReviewNotifications() {
  const { user, role } = useAuth();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<QueueItem | null>(null);
  const [occurred, setOccurred] = useState('yes');
  const [ratings, setRatings] = useState({ ...blankRatings });
  const [notes, setNotes] = useState('');
  const [due, setDue] = useState(localDate());
  const enabled = !!user && role === 'coach';
  const queue = useQuery({
    queryKey: ['session-review-queue', user?.id],
    enabled,
    refetchInterval: 60_000,
    queryFn: async () => {
      const r = await supabase.from('coach_session_review_queue').select('*', { count: 'exact' })
        .order('slot_date', { ascending: false }).order('start_time', { ascending: false }).limit(30);
      if (r.error) throw r.error;
      return { rows: r.data || [], count: r.count || 0 };
    },
  });
  const review = useMutation({
    mutationFn: async () => {
      if (!selected?.booking_id) throw new Error('Marcação em falta');
      const r = await supabase.rpc('review_calendar_booking', {
        p_booking_id: selected.booking_id,
        p_occurred: occurred === 'yes',
        p_physical_condition: ratings.physical_condition ? Number(ratings.physical_condition) : undefined,
        p_finishing: ratings.finishing ? Number(ratings.finishing) : undefined,
        p_weak_foot: ratings.weak_foot ? Number(ratings.weak_foot) : undefined,
        p_passing: ratings.passing ? Number(ratings.passing) : undefined,
        p_mobility: ratings.mobility ? Number(ratings.mobility) : undefined,
        p_notes: notes.trim(),
        p_due: due,
      });
      if (r.error) throw r.error;
      return r.data as unknown as ReviewResult;
    },
    onSuccess: (result) => {
      setSelected(null);
      void qc.invalidateQueries({ queryKey: ['session-review-queue', user?.id] });
      void qc.invalidateQueries({ queryKey: ['athlete-register', user?.id] });
      if (!result.occurred) toast.success('Falta registada. Não foi criado qualquer pagamento.');
      else if (result.payment_created) toast.success(`Treino confirmado. ${euro(Number(result.amount))} adicionados a Pagamentos.`);
      else toast.success('Treino confirmado, sem cobrança automática. Verifica o plano associado ao atleta.');
    },
    onError: () => toast.error('Não foi possível guardar a confirmação. Se já estiver registada, atualiza os avisos.'),
  });
  if (!enabled) return null;
  const begin = (item: QueueItem) => {
    setSelected(item);
    setOccurred('yes');
    setRatings({ ...blankRatings });
    setNotes('');
    setDue(localDate());
    setOpen(false);
  };
  const count = queue.data?.count || 0;
  return <>
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={count ? `Avisos de treinos terminados: ${count}` : 'Avisos de treinos terminados'}>
          <Bell className="h-5 w-5" />
          {count > 0 && <Badge className="absolute -right-1 -top-1 min-w-5 justify-center px-1" aria-hidden="true">{count > 99 ? '99+' : count}</Badge>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] p-0">
        <div className="border-b p-4">
          <h2 className="font-semibold">Treinos por confirmar</h2>
          <p className="mt-1 text-xs text-muted-foreground">Aparecem aqui quando termina o horário agendado.</p>
        </div>
        {queue.error ? <div className="p-4 text-sm"><p>Não foi possível carregar os avisos.</p><Button variant="outline" size="sm" className="mt-3" onClick={() => void queue.refetch()}><RotateCcw className="mr-2 h-4 w-4" />Tentar novamente</Button></div>
          : queue.isPending ? <p className="p-4 text-sm text-muted-foreground">A carregar avisos…</p>
          : !queue.data?.rows.length ? <p className="p-4 text-sm text-muted-foreground">Não há treinos terminados por confirmar.</p>
          : <div className="max-h-[55vh] overflow-y-auto p-2">{queue.data.rows.map(item => <div key={item.booking_id} className="space-y-3 rounded-lg p-3 hover:bg-secondary/40">
            <div><p className="font-medium">{item.full_name || 'Atleta'}</p><p className="mt-1 text-sm text-muted-foreground">{displayDate(item.slot_date)} · {item.start_time ? formatTime(item.start_time) : ''}{item.start_time && item.duration_minutes ? `–${slotEndTime(item.start_time, item.duration_minutes)}` : ''}</p></div>
            <Button size="sm" className="w-full" onClick={() => begin(item)}><CalendarCheck className="mr-2 h-4 w-4" />Confirmar treino</Button>
          </div>)}</div>}
      </PopoverContent>
    </Popover>
    <Dialog open={!!selected} onOpenChange={value => { if (!value && !review.isPending) setSelected(null); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader><DialogTitle>Confirmar treino de {selected?.full_name}</DialogTitle><DialogDescription>{displayDate(selected?.slot_date)} · {selected?.start_time ? formatTime(selected.start_time) : ''} · {selected?.duration_minutes} minutos</DialogDescription></DialogHeader>
        <form className="space-y-5" onSubmit={event => { event.preventDefault(); review.mutate(); }}>
          <RadioGroup value={occurred} onValueChange={setOccurred} className="grid gap-3 sm:grid-cols-2">
            <Label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4"><RadioGroupItem value="yes" />O treino foi realizado</Label>
            <Label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4"><RadioGroupItem value="no" />O treino não foi realizado</Label>
          </RadioGroup>
          {occurred === 'yes' && <>
            <fieldset><legend className="text-sm font-medium">Avaliação do treino <span className="font-normal text-muted-foreground">(opcional, de 1 a 5)</span></legend><div className="mt-3 grid gap-3 sm:grid-cols-2">{ratingFields.map(field => <Label key={field.key} className="space-y-2 text-sm"><span>{field.label}</span><select aria-label={field.label} className={selectStyle} value={ratings[field.key]} onChange={event => setRatings(old => ({ ...old, [field.key]: event.target.value }))}><option value="">Sem avaliação</option>{[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{value} / 5</option>)}</select></Label>)}</div></fieldset>
            <Label className="block space-y-2 text-sm"><span>Vencimento do pagamento automático</span><Input type="date" required value={due} onChange={event => setDue(event.target.value)} /></Label>
            <p className="text-xs text-muted-foreground">Se o plano associado tiver cobrança automática ativa, é criado um pagamento pendente. A mesma marcação nunca é cobrada duas vezes.</p>
          </>}
          <Label className="block space-y-2 text-sm"><span>Observações <span className="text-muted-foreground">(opcional)</span></span><Textarea maxLength={2000} value={notes} onChange={event => setNotes(event.target.value)} placeholder="Regista o trabalho realizado, dificuldades ou outros detalhes…" /></Label>
          <DialogFooter><Button type="button" variant="outline" disabled={review.isPending} onClick={() => setSelected(null)}>Cancelar</Button><Button disabled={review.isPending}>{review.isPending ? 'A guardar…' : occurred === 'yes' ? 'Confirmar realização' : 'Registar falta'}</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </>;
}
