import { useState } from "react";
import type { CSSProperties } from "react";

const CORES = ["#ffc93c", "#ff7aa8", "#3fcf9f", "#4b4fe0", "#ffffff"];

interface Peca {
  cor: string;
  estilo: CSSProperties;
}

function gerar(qtd: number): Peca[] {
  return Array.from({ length: qtd }, () => {
    const estilo = {
      "--dx": `${(Math.random() - 0.5) * 340}px`,
      "--up": `${-(90 + Math.random() * 150)}px`,
      "--down": `${120 + Math.random() * 220}px`,
      "--rot": `${(Math.random() - 0.5) * 900}deg`,
      "--dur": `${1.6 + Math.random() * 0.9}s`,
      "--delay": `${0.35 + Math.random() * 0.2}s`,
      backgroundColor: CORES[Math.floor(Math.random() * CORES.length)],
    } as CSSProperties;
    return { cor: String(estilo.backgroundColor), estilo };
  });
}

/** Só é montado depois do clique, então Math.random() não causa diferença na hidratação. */
export default function Confetti({ quantidade = 48 }: { quantidade?: number }) {
  const [pecas] = useState(() => gerar(quantidade));

  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[35%] z-50 block">
      {pecas.map((p, i) => (
        <span key={i} className="confetti-piece" style={p.estilo} />
      ))}
    </span>
  );
}
