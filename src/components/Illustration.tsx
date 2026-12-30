/**
 * Desenho da tela de entrada, feito em SVG dentro do React.
 * Não é imagem baixada: pesa pouco, não perde nitidez e muda por código.
 */

/** Um cabo chato sai de um conector e chega a três lugares: celular, computador e agenda. */
export function Ilustracao() {
  const cores = ['#fca200', '#fca200', '#6a45ff', '#6a45ff', '#1fd696', '#1fd696'];
  const L = 15;
  const topo = (i: number) => 320 + (i - 2.5) * L;
  // Destinos: celular (à esquerda), computador (à direita), agenda (no centro).
  const fim: [number, number][] = [
    [168, 452],
    [183, 452],
    [312, 520],
    [327, 520],
    [478, 440],
    [493, 440],
  ];
  const caminho = (i: number) => {
    const [x, y] = fim[i]!;
    return `M${topo(i)} 96V230C${topo(i)} 330 ${x} 300 ${x} 400V${y}`;
  };
  return (
    <svg
      className="ilustracao"
      viewBox="0 40 640 700"
      role="img"
      aria-label="Um cabo com fios coloridos leva o mesmo aviso ao celular, ao computador e à agenda"
    >
      <g fill="none" strokeWidth={L} transform="translate(10 12)" stroke="#0c000f" opacity=".8">
        {cores.map((_, i) => (
          <path key={i} d={caminho(i)} />
        ))}
      </g>
      <g fill="none" strokeWidth={L}>
        {cores.map((c, i) => (
          <path key={i} d={caminho(i)} stroke={c} />
        ))}
      </g>
      <g fill="none" strokeWidth="2" stroke="#fff" opacity=".45">
        {cores.map((_, i) => (
          <path key={i} d={caminho(i)} transform="translate(-4 0)" />
        ))}
      </g>

      {/* sombras: todas embaixo, para não cair sobre outro objeto */}
      <g fill="#0c000f" opacity=".8">
        <path d="M244 60h170v64H244z" />
        <path d="M392 452h224v154H392z" />
        <path d="M252 532h164v176H252z" />
        <path d="M112 456h134v256H112z" />
      </g>

      {/* conector */}
      <path d="M232 48h176v64H232z" fill="#46305a" />
      <path d="M232 48h176v10H232z" fill="#6a5080" />
      <path d="M296 104h48v14h-48z" fill="#46305a" />
      <g fill="#fca200">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${253 + i * 20} 70h10v8h-10zM${253 + i * 20} 88h10v8h-10z`} />
        ))}
      </g>

      {/* computador */}
      <rect x="376" y="434" width="224" height="150" rx="10" fill="#46305a" />
      <rect x="386" y="444" width="204" height="130" rx="3" fill="#fff" />
      <path d="M352 584h272l-14 20H366z" fill="#6a5080" />
      <path d="M396 456h52v106h-52z" fill="#3a1048" />
      <g strokeWidth="3">
        <path d="M462 456v106" stroke="#d97800" />
        <path d="M471 456v106" stroke="#5a35f0" />
        <path d="M480 456v106" stroke="#0c9d72" />
      </g>
      <g fill="#46305a">
        <circle cx="471" cy="474" r="5" />
        <circle cx="462" cy="506" r="5" />
        <circle cx="480" cy="538" r="5" />
        <path d="M494 468h78v6h-78zM494 500h64v6h-64zM494 532h72v6h-72z" />
      </g>
      <path d="M494 479h54v4h-54zM494 511h76v4h-76zM494 543h40v4h-40z" fill="#c3b8cc" />

      {/* agenda */}
      <rect x="236" y="514" width="164" height="176" rx="8" fill="#fff" />
      <path d="M236 522a8 8 0 0 1 8-8h148a8 8 0 0 1 8 8v32H236z" fill="#5028fa" />
      <g fill="#46305a">
        <rect x="268" y="504" width="10" height="24" rx="5" />
        <rect x="358" y="504" width="10" height="24" rx="5" />
      </g>
      <g fill="#e6dfec">
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x={250 + (i % 5) * 28} y={570 + Math.floor(i / 5) * 36} width="22" height="26" rx="3" />
        ))}
      </g>
      <rect x="306" y="570" width="22" height="26" rx="3" fill="#5a35f0" />
      <rect x="278" y="606" width="22" height="26" rx="3" fill="#d97800" />
      <rect x="334" y="642" width="22" height="26" rx="3" fill="#0c9d72" />

      {/* celular */}
      <rect x="94" y="440" width="136" height="256" rx="20" fill="#46305a" />
      <rect x="102" y="450" width="120" height="236" rx="12" fill="#fff" />
      <path d="M102 462a12 12 0 0 1 12-12h96a12 12 0 0 1 12 12v28H102z" fill="#3a1048" />
      <rect x="112" y="466" width="46" height="8" rx="2" fill="#46305a" />
      <g strokeWidth="4">
        <path d="M116 490v168" stroke="#d97800" />
        <path d="M128 490v168" stroke="#5a35f0" />
        <path d="M140 490v168" stroke="#0c9d72" />
      </g>
      <path d="M116 516h24" stroke="#46305a" strokeWidth="4" />
      <g fill="#46305a">
        <circle cx="116" cy="516" r="6" />
        <circle cx="128" cy="516" r="6" />
        <circle cx="140" cy="516" r="6" />
        <circle cx="128" cy="566" r="6" />
        <circle cx="116" cy="616" r="6" />
      </g>
      <g fill="#46305a">
        <path d="M154 508h54v7h-54zM154 558h46v7h-46zM154 608h52v7h-52z" />
      </g>
      <path d="M154 520h42v5h-42zM154 570h56v5h-56zM154 620h34v5h-34z" fill="#c3b8cc" />
      <path d="M102 658h120v16a12 12 0 0 1-12 12h-96a12 12 0 0 1-12-12z" fill="#f6f3f8" />
      <g fill="#46305a">
        <rect x="118" y="666" width="16" height="8" rx="2" />
        <rect x="154" y="666" width="16" height="8" rx="2" fill="#c3b8cc" />
        <rect x="190" y="666" width="16" height="8" rx="2" fill="#c3b8cc" />
      </g>
    </svg>
  );
}
