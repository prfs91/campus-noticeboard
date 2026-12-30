import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contraste, PALETA_PADRAO, tintaSobre } from '@shared/appearance.ts';

describe('aparência escolhida pelo CA', () => {
  it('a paleta padrão é a mesma do CSS', () => {
    const css = readFileSync(new URL('../../src/styles/base.css', import.meta.url), 'utf8');
    for (const [nome, claro] of Object.entries(PALETA_PADRAO.claro)) {
      const linha = new RegExp(`^  --${nome}: (.+);$`, 'm').exec(css)![1]!.replaceAll(/#fff\b/g, '#ffffff');
      const [noClaro, noEscuro] = linha.match(/#[0-9a-f]{6}/g)!;
      expect([nome, noClaro, noEscuro]).toEqual([nome, claro, PALETA_PADRAO.escuro[nome as 'campo']]);
    }
  });

  it('calcula o contraste como a WCAG', () => {
    expect(contraste('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contraste('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });

  it('o texto dos botões se lê nos dois temas', () => {
    for (const tema of ['claro', 'escuro'] as const) {
      const p = PALETA_PADRAO[tema];
      expect(contraste(p['acao-tinta'], p.acao)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(p.link, p.suave)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tintaSobre(p.campo), p.campo)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
