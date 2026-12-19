import { describe, expect, it } from 'vitest';
import { calculateAutomaticSessionCharge, calculateBilling } from '@/lib/athleteBilling';

describe('algoritmo personalizado de pagamentos', () => {
  it('calcula meio mês e adiciona a boleia sem lhe aplicar desconto', () => {
    expect(calculateBilling(50, 1, 1, 10, [{ name: 'Boleia', rate: 5, quantity: 2 }])).toEqual({ base: 50, adjusted: 45, extrasTotal: 10, total: 55 });
  });
  it('cobra uma marcação pelo preço do treino, independentemente da duração', () => {
    expect(calculateAutomaticSessionCharge('session', 25, 40, 90, 1, 0).total).toBe(25);
  });
  it('cobra uma marcação à hora proporcionalmente à duração', () => {
    expect(calculateAutomaticSessionCharge('hour', 25, 40, 90, 1, 0).total).toBe(60);
  });
  it('aplica multiplicador e desconto ao valor automático', () => {
    expect(calculateAutomaticSessionCharge('session', 20, 40, 60, 1.5, 10).total).toBe(27);
  });
  it('recusa durações impossíveis', () => {
    expect(() => calculateAutomaticSessionCharge('hour', 20, 40, 0, 1, 0)).toThrow('Duração inválida');
  });
});
