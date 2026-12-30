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
