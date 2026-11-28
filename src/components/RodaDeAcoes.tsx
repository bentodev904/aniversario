import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

export type Acao = "brilho+" | "brilho-" | "saturacao+" | "saturacao-" | "reset";

interface Setor {
  acao: Exclude<Acao, "reset">;
  inicio: number;
  fim: number;
  linha: string;
  sinal: string;
  rotulo: string;
  fill: string;
  texto: string;
}

const CX = 100;
const CY = 100;
const R_EXT = 96;
const R_INT = 38;
const FOLGA = 3;

const SETORES: Setor[] = [
  { acao: "brilho+", inicio: -135, fim: -45, linha: "Brilho", sinal: "+", rotulo: "Aumentar brilho", fill: "fill-sun", texto: "fill-ink" },
  { acao: "saturacao+", inicio: -45, fim: 45, linha: "Saturação", sinal: "+", rotulo: "Aumentar saturação", fill: "fill-iris", texto: "fill-white" },
  { acao: "brilho-", inicio: 45, fim: 135, linha: "Brilho", sinal: "−", rotulo: "Diminuir brilho", fill: "fill-sun", texto: "fill-ink" },
  { acao: "saturacao-", inicio: 135, fim: 225, linha: "Saturação", sinal: "−", rotulo: "Diminuir saturação", fill: "fill-iris", texto: "fill-white" },
];

function ponto(raio: number, graus: number): [number, number] {
  const rad = (graus * Math.PI) / 180;
  return [CX + raio * Math.cos(rad), CY + raio * Math.sin(rad)];
}

function caminho(inicio: number, fim: number): string {
  const [x1, y1] = ponto(R_EXT, inicio + FOLGA);
  const [x2, y2] = ponto(R_EXT, fim - FOLGA);
  const [x3, y3] = ponto(R_INT, fim - FOLGA);
  const [x4, y4] = ponto(R_INT, inicio + FOLGA);
  return `M ${x1} ${y1} A ${R_EXT} ${R_EXT} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${R_INT} ${R_INT} 0 0 0 ${x4} ${y4} Z`;
}

interface Props {
  onAcao: (acao: Acao) => void;
}

/** Roda com 4 setores (brilho ±, saturação ±) e botão central de restaurar. Segurar repete a ação. */
export default function RodaDeAcoes({ onAcao }: Props) {
  const onAcaoRef = useRef(onAcao);
  const espera = useRef<number | null>(null);
  const repeticao = useRef<number | null>(null);

  useEffect(() => {
    onAcaoRef.current = onAcao;
  });

  const parar = useCallback(() => {
    if (espera.current !== null) {
      window.clearTimeout(espera.current);
      espera.current = null;
    }
    if (repeticao.current !== null) {
      window.clearInterval(repeticao.current);
      repeticao.current = null;
    }
  }, []);

  const iniciar = useCallback(
    (acao: Acao) => {
      parar();
      onAcaoRef.current(acao);
      espera.current = window.setTimeout(() => {
        repeticao.current = window.setInterval(() => onAcaoRef.current(acao), 90);
      }, 400);
    },
    [parar],
  );

  useEffect(() => parar, [parar]);

  function teclar(e: KeyboardEvent<SVGGElement>, acao: Acao) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onAcaoRef.current(acao);
    }
  }

  return (
    <svg
      viewBox="0 0 200 200"
      role="group"
      aria-label="Roda de ações da imagem"
      className="h-auto w-full select-none [touch-action:none]"
      onContextMenu={(e) => e.preventDefault()}
    >
      {SETORES.map((s) => {
        const [tx, ty] = ponto(67, (s.inicio + s.fim) / 2);
        return (
          <g
            key={s.acao}
            role="button"
            tabIndex={0}
            aria-label={s.rotulo}
            className="roda-acao"
            onPointerDown={(e) => {
              if (e.button === 0) iniciar(s.acao);
            }}
            onPointerUp={parar}
            onPointerLeave={parar}
            onPointerCancel={parar}
            onKeyDown={(e) => teclar(e, s.acao)}
          >
            <path d={caminho(s.inicio, s.fim)} className={`roda-forma ${s.fill}`} />
            <text
              x={tx}
              y={ty - 2}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              className={`pointer-events-none ${s.texto}`}
            >
              {s.linha}
            </text>
            <text
              x={tx}
              y={ty + 12}
              textAnchor="middle"
              fontSize="15"
              fontWeight="700"
              className={`pointer-events-none ${s.texto}`}
            >
              {s.sinal}
            </text>
          </g>
        );
      })}

      <g
        role="button"
        tabIndex={0}
        aria-label="Restaurar imagem original"
        className="roda-acao"
        onClick={() => onAcaoRef.current("reset")}
        onKeyDown={(e) => teclar(e, "reset")}
      >
        <circle cx={CX} cy={CY} r={32} className="roda-forma fill-white stroke-ink/15" />
        <text x={CX} y={CY - 1} textAnchor="middle" fontSize="16" fontWeight="700" className="pointer-events-none fill-ink">
          ↺
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" fontSize="7.5" fontWeight="600" className="pointer-events-none fill-ink">
          Restaurar
        </text>
      </g>
    </svg>
  );
}
