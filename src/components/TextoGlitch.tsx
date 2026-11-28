import { useEffect, useState } from "react";

const GLIFOS = Array.from("█▓▒░▚▞#@%&$?!/\\<>[]{}=+*~0123456789ÆØÞßΩΣΔ");
const TICK = 110;

function glifo(): string {
  return GLIFOS[Math.floor(Math.random() * GLIFOS.length)];
}

/** Troca cada letra por um símbolo aleatório com probabilidade `nivel` (0 a 1). Espaços ficam. */
function corromper(frase: string, nivel: number): string {
  return Array.from(frase)
    .map((c) => (c === " " ? c : Math.random() < nivel ? glifo() : c))
    .join("");
}

/** Versão fixa (sem aleatoriedade) usada na renderização inicial, para evitar diferença na hidratação. */
function mascarar(frase: string): string {
  return Array.from(frase)
    .map((c) => (c === " " ? c : "▒"))
    .join("");
}

interface Props {
  frases: string[];
  /** Texto lido por leitores de tela no lugar do texto corrompido. */
  rotulo?: string;
  /** Tempo, em ms, entre uma frase e a próxima. */
  intervalo?: number;
  /** Quanto do texto é corrompido (0 a 1). Com 0, o texto fica legível (só com o efeito de cor). */
  nivel?: number;
  className?: string;
}

export default function TextoGlitch({ frases, rotulo, intervalo = 3000, nivel = 0.6, className = "" }: Props) {
  // Com nivel 0 o texto já nasce legível; nos outros casos começa mascarado (igual no servidor e no cliente).
  const [texto, setTexto] = useState(() =>
    nivel <= 0 && frases.length > 0 ? frases[0] : mascarar(frases[0] ?? ""),
  );
  const chave = frases.join("\u0001");

  useEffect(() => {
    if (frases.length === 0) return;

    // Uma única frase sem corrupção: não precisa animar nada.
    if (nivel <= 0 && frases.length === 1) {
      setTexto(frases[0]);
      return;
    }

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let atual = Math.floor(Math.random() * frases.length);

    // Com "reduzir movimento": a frase muda devagar e sem tremer.
    if (reduzir) {
      setTexto(corromper(frases[atual], nivel));
      const id = window.setInterval(() => {
        atual = (atual + 1) % frases.length;
        setTexto(corromper(frases[atual], nivel));
      }, Math.max(intervalo, 4000));
      return () => window.clearInterval(id);
    }

    const ticksPorFrase = Math.max(1, Math.round(intervalo / TICK));
    let ticks = 0;
    const id = window.setInterval(() => {
      ticks += 1;
      if (ticks % ticksPorFrase === 0 && frases.length > 1) {
        let proxima = atual;
        while (proxima === atual) proxima = Math.floor(Math.random() * frases.length);
        atual = proxima;
      }
      // de vez em quando o texto quase se revela, por um instante
      const vislumbre = Math.random() < 0.04;
      setTexto(corromper(frases[atual], vislumbre ? Math.min(nivel, 0.1) : nivel));
    }, TICK);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, intervalo, nivel]);

  return (
    <>
      {rotulo && <span className="sr-only">{rotulo}</span>}
      <span aria-hidden="true" data-texto={texto} className={`glitch ${className}`}>
        {texto}
      </span>
    </>
  );
}
