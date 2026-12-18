export const managementSections = [
  { key: 'atletas', label: 'Atletas' }, { key: 'presencas', label: 'Presenças' },
  { key: 'sessoes', label: 'Sessões & Pacotes' }, { key: 'pagamentos', label: 'Pagamentos' },
  { key: 'equipamentos', label: 'Equipamentos' }, { key: 'avaliacoes', label: 'Avaliações' },
  { key: 'planos', label: 'Planos & Cálculo' },
] as const;
export type ManagementSection = typeof managementSections[number]['key'];
export function sessionBalance(purchased: number, used: number) {
  return { remaining: Math.max(0, purchased - used), extra: Math.max(0, used - purchased) };
}
export function paymentState(status: string, dueDate: string, today: string) {
  return status === 'Pago' ? 'Pago' : dueDate < today ? 'Em atraso' : 'Pendente';
}
export function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export const euro = (value: number) => value.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
export const displayDate = (value?: string | null) => value ? new Date(value.slice(0,10)+'T12:00:00').toLocaleDateString('pt-PT') : '—';
