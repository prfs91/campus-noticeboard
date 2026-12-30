/**
 * Peças que aparecem em todas as telas: marca, janela, opções, aviso de lista vazia e tabela que rola.
 * Cada uma já resolve teclado e leitor de tela, para nenhuma tela precisar pensar nisso de novo.
 */

import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** O desenho do app. */
export const Marca = () => <DesenhoDaMarca />;

/** Três fios ligados por um: as turmas recebendo o mesmo aviso. `currentColor` copia a cor do texto em volta. */
export function DesenhoDaMarca() {
  return (
    <svg className="marca" viewBox="0 0 32 32" aria-hidden="true">
      <g strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M7 3v26" stroke="var(--fio-1)" />
        <path d="M16 3v26" stroke="var(--fio-2)" />
        <path d="M25 3v26" stroke="var(--fio-3)" />
        <path d="M7 16h18" stroke="currentColor" />
      </g>
      <g fill="currentColor">
        <circle cx="7" cy="16" r="4" />
        <circle cx="16" cy="16" r="4" />
        <circle cx="25" cy="16" r="4" />
      </g>
    </svg>
  );
}

interface DialogoProps {
  titulo: string;
  aoFechar: () => void;
  children: ReactNode;
  lateral?: boolean;
}

/** Janela por cima da tela. O <dialog> do navegador já prende o foco dentro dela e fecha com Esc. */
export function Dialogo({ titulo, aoFechar, children, lateral }: DialogoProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    // Clicar fora fecha; pelo teclado, a tecla Esc faz o mesmo (evento cancel).
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={lateral ? 'dialogo lateral' : 'dialogo'}
      aria-labelledby="titulo-dialogo"
      onCancel={(e) => {
        e.preventDefault();
        aoFechar();
      }}
      onClick={(e) => e.target === ref.current && aoFechar()}
    >
      <div className="dialogo-caixa">
        <header>
          <h2 id="titulo-dialogo">{titulo}</h2>
          <button type="button" className="discreto" onClick={aoFechar}>
            <X aria-hidden="true" /> Fechar
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

interface OpcoesProps<T extends string> {
  nome: string;
  rotulo: string;
  valor: T;
  opcoes: readonly { valor: T; texto: ReactNode; detalhe?: string }[];
  aoMudar: (valor: T) => void;
  escondeRotulo?: boolean;
  blocos?: boolean;
}

/** Grupo de opções em que só uma vale: funciona por teclado e leitor de tela como rádio. */
export function Opcoes<T extends string>({
  nome,
  rotulo,
  valor,
  opcoes,
  aoMudar,
  escondeRotulo,
  blocos,
}: OpcoesProps<T>) {
  return (
    <fieldset className={blocos ? 'opcoes blocos' : 'opcoes'}>
      <legend className={escondeRotulo ? 'so-leitor' : undefined}>{rotulo}</legend>
      <div>
        {opcoes.map((o) => (
          <label key={o.valor}>
            <input
              type="radio"
              name={nome}
              id={`${nome}-${o.valor || 'todos'}`}
              checked={valor === o.valor}
              onChange={() => aoMudar(o.valor)}
            />
            <span>
              {o.texto}
              {o.detalhe && <small>{o.detalhe}</small>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Mostrado quando uma lista não tem itens: diz o que aconteceu e o que fazer. */
export function Vazio({ titulo, children }: { titulo: string; children?: ReactNode }) {
  return (
    <div className="vazio">
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}

/** Tabela larga rola dentro da própria caixa, também pelo teclado. */
export function Rolagem({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <section className="rolagem" aria-label={rotulo} tabIndex={0}>
      {children}
    </section>
  );
}
