/**
 * Datas: hoje, amanhã, dias úteis, feriado.
 * Tudo no fuso do aparelho e sem biblioteca: o Intl do navegador já escreve em português.
 * Para reaproveitar em outro projeto, leve o arquivo; ele não depende de mais nada.
 */

/** Zera a hora. Comparar datas com hora embutida erra perto da meia-noite. */
export const inicioDoDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** O construtor de Date resolve sozinho a virada de mês e de ano: dia 32 de janeiro vira 1º de fevereiro. */
export const somarDias = (d: Date, dias: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias, d.getHours(), d.getMinutes());

/** Diferença em dias de calendário: hoje = 0, amanhã = 1, ontem = -1. */
export const diasAte = (d: Date, hoje = new Date()) =>
  Math.round((inicioDoDia(d).getTime() - inicioDoDia(hoje).getTime()) / 86_400_000);

/** Como uma pessoa diria. `hoje` entra como parâmetro para o teste escolher o dia. */
export function relativo(d: Date, hoje = new Date()): string {
  const dias = diasAte(d, hoje);
  if (dias === 0) return 'hoje';
  if (dias === 1) return 'amanhã';
  if (dias === -1) return 'ontem';
  return dias > 0 ? `em ${dias} dias` : `há ${-dias} dias`;
}

const doisDigitos = (numero: number) => String(numero).padStart(2, '0');

/** Chave local AAAA-MM-DD (sem passar por UTC, que trocaria o dia à noite). */
export const chaveDia = (d: Date) => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;

/** Seis semanas começando no domingo, sempre com 42 dias. */
export function diasDoMes(mes: Date): Date[] {
  const primeiro = new Date(mes.getFullYear(), mes.getMonth(), 1);
  const inicio = somarDias(primeiro, -primeiro.getDay());
  return Array.from({ length: 42 }, (_, i) => somarDias(inicio, i));
}

const FIM_DE_SEMANA = [0, 6];

/** Segunda a sexta que não é feriado. */
export const ehDiaUtil = (d: Date, feriados: ReadonlySet<string>) =>
  !FIM_DE_SEMANA.includes(d.getDay()) && !feriados.has(chaveDia(d));

/**
 * Soma dias úteis de forma recursiva: anda um dia por vez e só desconta quando o dia é útil.
 * Os feriados vêm no formato AAAA-MM-DD.
 */
export function somarDiasUteis(d: Date, dias: number, feriados: ReadonlySet<string> = new Set()): Date {
  if (dias <= 0) return inicioDoDia(d);
  const amanha = somarDias(inicioDoDia(d), 1);
  return somarDiasUteis(amanha, ehDiaUtil(amanha, feriados) ? dias - 1 : dias, feriados);
}

/** Lê AAAA-MM-DD como dia local. */
export function lerDia(chave: string): Date {
  const [a = 1970, m = 1, d = 1] = chave.split('-').map(Number);
  return new Date(a, m - 1, d);
}
