import { describe, expect, it } from 'vitest';
import { chaveDia, diasDoMes, lerDia, relativo, somarDiasUteis } from '../../src/utils/dates.ts';

const agora = new Date(2027, 2, 10, 9); // quarta, 10/03/2027

describe('datas', () => {
  it('fala como gente', () => {
    expect([0, 1, -1, 3, -4].map((n) => relativo(new Date(2027, 2, 10 + n, 23), agora))).toEqual([
      'hoje',
      'amanhã',
      'ontem',
      'em 3 dias',
      'há 4 dias',
    ]);
  });
  it('soma dias úteis pulando fim de semana e feriado', () => {
    const feriados = new Set(['2026-12-31', '2027-01-01']);
    expect(chaveDia(somarDiasUteis(lerDia('2026-12-30'), 2, feriados))).toBe('2027-01-05');
    expect(chaveDia(somarDiasUteis(lerDia('2027-03-12'), 1))).toBe('2027-03-15');
    expect(chaveDia(somarDiasUteis(lerDia('2027-03-13'), 0))).toBe('2027-03-13');
  });
  it('monta o mês sem repetir nem pular dia', () => {
    const chaves = diasDoMes(new Date(2027, 1, 1)).map(chaveDia);
    expect(new Set(chaves).size).toBe(42);
    expect(chaves[0]).toBe('2027-01-31');
  });
});
