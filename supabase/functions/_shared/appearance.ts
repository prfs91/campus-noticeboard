/**
 * Aparência do app: nome, frases, cores e imagens.
 * Tudo aqui é valor padrão, e o CA pode trocar em Gestão > Configurações.
 * Fica em _shared porque o servidor também usa: o e-mail de resumo sai com o nome e as cores escolhidas.
 */

export interface Aparencia {
  nomeApp: string;
  chamada: string;
  descricao: string;
  /** Cores em #rrggbb. As demais são calculadas a partir destas três. */
  corFundo: string;
  corAcao: string;
  corDestaque: string;
  /** Imagens em data:image. Nulo usa o desenho que já vem no app. */
  logo: string | null;
  capa: string | null;
  banner: string | null;
  /** O que o banner diz, para quem usa leitor de tela. */
  bannerTexto: string | null;
  bannerLink: string | null;
}

export const APARENCIA_PADRAO: Readonly<Aparencia> = {
  nomeApp: 'Mural FECOMP',
  chamada: 'Um aviso, o curso inteiro sabendo',
  descricao: 'Mural, agenda e ajuda da Engenharia de Computação de Tucuruí em um lugar só, para alunos e professores.',
  corFundo: '#1e0024',
  corAcao: '#4a22e0',
  corDestaque: '#fca200',
  logo: null,
  capa: null,
  banner: null,
  bannerTexto: null,
  bannerLink: null,
};

// Contraste (WCAG 2.2) ---------------------------------------------------------

/** Texto comum pede 4,5; botões e desenhos, 3. */
export const CONTRASTE_TEXTO = 4.5;
export const CONTRASTE_DESENHO = 3;

/** Separa #rrggbb em três números de 0 a 255. */
const canais = (cor: string) => [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));

/** Quanto a cor brilha para o olho humano, de 0 a 1. A fórmula é da WCAG: o verde pesa mais do que o azul. */
function luminancia(cor: string): number {
  const [r, g, b] = canais(cor).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** De 1 (iguais) a 21 (preto no branco). */
export function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro! + 0.05) / (escuro! + 0.05);
}

/** Cor de texto que se lê em cima desta. */
export const tintaSobre = (cor: string): string =>
  ['#ffffff', APARENCIA_PADRAO.corFundo].find((tinta) => contraste(tinta, cor) >= CONTRASTE_TEXTO) ?? '#000000';

export type Tema = 'claro' | 'escuro';
type NomeDaCor = 'campo' | 'campo-tinta' | 'destaque' | 'destaque-tinta' | 'acao' | 'acao-tinta' | 'suave' | 'link';

/** Os mesmos valores de src/styles/base.css. O teste compara os dois. */
export const PALETA_PADRAO: Record<Tema, Record<NomeDaCor | 'fundo' | 'tinta', string>> = {
  claro: {
    fundo: '#ffffff',
    tinta: '#1e0024',
    campo: '#1e0024',
    'campo-tinta': '#ffffff',
    destaque: '#fca200',
    'destaque-tinta': '#1e0024',
    acao: '#4a22e0',
    'acao-tinta': '#ffffff',
    suave: '#ebe6ff',
    link: '#4a22e0',
  },
  escuro: {
    fundo: '#170a1c',
    tinta: '#f5f0f7',
    campo: '#2a1136',
    'campo-tinta': '#ffffff',
    destaque: '#fca200',
    'destaque-tinta': '#1e0024',
    acao: '#fca200',
    'acao-tinta': '#1e0024',
    suave: '#34235c',
    link: '#b9a8ff',
  },
};
