import { Ilustracao } from '../components/Illustration.tsx';
import { Marca } from '../components/Primitives.tsx';

/** Vitrine provisória: confere cores, letra e botões nos dois temas antes de existir tela de verdade. */
export function App() {
  return (
    <main>
      <p>
        <Marca />
      </p>
      <h1>Um aviso, o curso inteiro sabendo</h1>
      <div className="acoes">
        <button type="button" className="principal">
          Botão principal
        </button>
        <button type="button">Botão comum</button>
      </div>
      <Ilustracao />
    </main>
  );
}
