import { useState } from "react";
import type { MouseEvent } from "react";
import TextoGlitch from "./TextoGlitch";
import {
  CHAMADA,
  FRASES_DESPEDIDA,
  FRASES_PAPEL,
  FRASES_PARAGRAFO_1,
  FRASES_PARAGRAFO_2,
  LINHA_LEGIVEL,
  saudacao,
} from "../data/glitch";

const DESTINO = "/enigmas/1";

interface Props {
  destinatario: string;
}

export default function CartaGlitch({ destinatario }: Props) {
  const [estourando, setEstourando] = useState(false);
  const estouro = estourando ? "glitch-estouro" : "";

  function abrir(e: MouseEvent<HTMLAnchorElement>) {
    // cliques com Ctrl/Cmd/Shift ou botão do meio seguem o comportamento normal do link
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // com "reduzir movimento", vai direto para o enigma
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (estourando) return;
    setEstourando(true);
    window.setTimeout(() => window.location.assign(DESTINO), 450);
  }

  return (
    <a
      href={DESTINO}
      onClick={abrir}
      aria-label="Abrir a carta e ir para o primeiro enigma"
      className="mt-8 block w-full max-w-2xl rounded-2xl focus-visible:outline-4 focus-visible:outline-offset-8 focus-visible:outline-ink"
    >
      {/* envelope aberto e torto */}
      <div className={`distorcido-a ${estouro}`}>
        <div className="envelope-wrap mx-auto">
          <div className="relative block aspect-[4/3] w-full [perspective:900px]">
            <span className="absolute inset-0 z-0 rounded-xl bg-iris-deep shadow-xl shadow-iris/30" />
            <span data-open="true" className="envelope-flap absolute inset-x-0 top-0 block h-[55%] rounded-t-xl bg-iris-soft" />
            <span className="absolute inset-x-[7%] top-[8%] z-10 block h-[78%] -translate-y-[36%] overflow-hidden rounded-md bg-white p-3 font-glitch text-[10px] leading-tight text-ink/60 shadow-md">
              {FRASES_PAPEL.slice(0, 3).map((_, i) => (
                <TextoGlitch
                  key={i}
                  frases={FRASES_PAPEL}
                  intervalo={1800 + i * 500}
                  nivel={0.45}
                  className="mb-1"
                />
              ))}
            </span>
            <span className="envelope-pocket absolute inset-0 z-20 block rounded-xl bg-iris" />
            <span className="absolute inset-x-0 bottom-[12%] z-40 block px-4 text-center font-glitch text-lg font-semibold text-white sm:text-xl">
              <TextoGlitch frases={[`Para ${destinatario}`]} nivel={0} />
            </span>
          </div>
        </div>
      </div>

      {/* chamada legível */}
      <p className="mt-8 text-center">
        <span className="cta-pulso inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-glitch text-base font-semibold text-white sm:text-lg">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
            <path d="M5 3l14 7-6 2-2 6z" />
          </svg>
          {CHAMADA}
        </span>
      </p>

      {/* carta corrompida, com um trecho legível */}
      <div className={`distorcido-b mt-10 ${estouro}`}>
        <article className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-ink/5 ring-1 ring-ink/10">
          <div className="flex h-1.5" aria-hidden="true">
            <span className="flex-1 bg-sun" />
            <span className="flex-1 bg-petal" />
            <span className="flex-1 bg-mint" />
            <span className="flex-1 bg-iris" />
          </div>

          <div className="px-6 py-8 font-glitch text-base leading-7 text-ink sm:px-12 sm:py-12 sm:text-lg sm:leading-8">
            <h2 className="min-h-[1.4em] text-2xl font-bold tracking-tight sm:text-3xl">
              <TextoGlitch frases={[saudacao(destinatario)]} intervalo={2600} nivel={0.12} />
            </h2>

            <div className="mt-6 space-y-5">
              <p className="font-semibold">
                <TextoGlitch frases={[LINHA_LEGIVEL]} nivel={0} />
              </p>
              <TextoGlitch frases={FRASES_PARAGRAFO_1} intervalo={3200} nivel={0.65} className="min-h-[8.5rem] sm:min-h-[6rem]" />
              <TextoGlitch frases={FRASES_PARAGRAFO_2} intervalo={3800} nivel={0.65} className="min-h-[8.5rem] sm:min-h-[6rem]" />
            </div>

            <p className="mt-8 min-h-7">
              <TextoGlitch frases={FRASES_DESPEDIDA} intervalo={2400} nivel={0.5} />
            </p>
          </div>
        </article>
      </div>
    </a>
  );
}
