import { useEffect, useRef, useState } from "react";
import type { Carta } from "../data/carta";
import Envelope from "./Envelope";
import Letter from "./Letter";

interface Props {
  carta: Carta;
}

export default function CartaInterativa({ carta }: Props) {
  const [aberta, setAberta] = useState(false);
  const cartaRef = useRef<HTMLDivElement>(null);

  // Ao abrir, rola suavemente até a carta (sem animação se o usuário preferir menos movimento)
  useEffect(() => {
    if (!aberta) return;
    const id = window.setTimeout(() => {
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cartaRef.current?.scrollIntoView({
        behavior: reduzir ? "auto" : "smooth",
        block: "start",
      });
    }, 800);
    return () => window.clearTimeout(id);
  }, [aberta]);

  return (
    <section className="mt-8 flex w-full flex-col items-center" aria-label="Carta de aniversário">
      <Envelope
        aberta={aberta}
        destinatario={carta.destinatario}
        controls="carta"
        onToggle={() => setAberta((v) => !v)}
      />

      <p aria-live="polite" className="mt-6 text-center text-base text-ink/70">
        {aberta ? "Toque no envelope para fechar" : "Toque no envelope para abrir"}
      </p>

      <div
        id="carta"
        ref={cartaRef}
        className={`mt-10 grid w-full max-w-2xl scroll-mt-6 transition-[grid-template-rows,opacity] duration-1000 ease-out motion-reduce:transition-none ${
          aberta ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden" aria-hidden={!aberta}>
          <div className="p-2">
            <Letter carta={carta} />
          </div>
        </div>
      </div>
    </section>
  );
}
