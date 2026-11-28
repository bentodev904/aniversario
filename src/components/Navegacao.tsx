import { useEffect, useState } from "react";
import { PAGINAS } from "../data/paginas";
import { EVENTO, estaResolvido, idRota, normalizarRota } from "../lib/progresso";

interface Props {
  /** Passe Astro.url.pathname. */
  rota: string;
}

const base =
  "inline-flex items-center gap-1 rounded-full px-4 py-2 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function Seta({ lado }: { lado: "esq" | "dir" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={lado === "esq" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

/** Voltar fica sempre livre. Avançar só libera depois que o ProximoPasso da página foi desbloqueado. */
export default function Navegacao({ rota }: Props) {
  const indice = PAGINAS.indexOf(normalizarRota(rota));
  const anterior = indice > 0 ? PAGINAS[indice - 1] : null;
  const proxima = indice >= 0 && indice < PAGINAS.length - 1 ? PAGINAS[indice + 1] : null;
  const [liberado, setLiberado] = useState(false);

  useEffect(() => {
    if (!proxima) return;
    const checar = () => setLiberado(estaResolvido(idRota(proxima)));
    checar();
    window.addEventListener(EVENTO, checar);
    return () => window.removeEventListener(EVENTO, checar);
  }, [proxima]);

  if (indice < 0 || (!anterior && !proxima)) return null;

  return (
    <nav aria-label="Navegação entre páginas" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-page/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {anterior ? (
          <a href={anterior} className={`${base} hover:bg-ink/5`}>
            <Seta lado="esq" />
            Voltar
          </a>
        ) : (
          <span />
        )}

        {proxima ? (
          liberado ? (
            <a href={proxima} className={`${base} bg-iris text-white hover:bg-iris-deep`}>
              Avançar
              <Seta lado="dir" />
            </a>
          ) : (
            <span className={`${base} text-ink/40`}>
              Avançar
              <Seta lado="dir" />
              <span className="sr-only"> (bloqueado até resolver os desafios desta página)</span>
            </span>
          )
        ) : (
          <span />
        )}
      </div>
    </nav>
  );
}
