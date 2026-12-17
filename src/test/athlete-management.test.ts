import { describe, expect, it } from 'vitest';
import { paymentState, sessionBalance } from '@/lib/athleteManagement';
describe('controlo de sessões', () => {
  it('desconta as sessões realizadas das adquiridas', () => expect(sessionBalance(10,3)).toEqual({remaining:7,extra:0}));
  it('identifica sessões extra sem apresentar saldo negativo', () => expect(sessionBalance(4,6)).toEqual({remaining:0,extra:2}));
});
describe('estado dos pagamentos', () => {
  it('mantém um pagamento liquidado como pago', () => expect(paymentState('Pago','2026-01-01','2026-12-17')).toBe('Pago'));
  it('identifica um pagamento pendente com vencimento ultrapassado', () => expect(paymentState('Pendente','2026-12-16','2026-12-17')).toBe('Em atraso'));
  it('não considera atraso no próprio dia de vencimento', () => expect(paymentState('Pendente','2026-12-17','2026-12-17')).toBe('Pendente'));
});
