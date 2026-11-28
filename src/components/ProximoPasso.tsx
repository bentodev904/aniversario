import { useEffect, useState } from "react";
import { EVENTO, estaResolvido, idRota, marcarResolvido } from "../lib/progresso";

interface Props {
  /** Use o mesmo texto que aparece em src/data/paginas.ts. */
  href: string;
  /** IDs dos desafios (enigmaId) que precisam estar resolvidos para liberar o link. */
  exige: string[];
  rotulo?: string;
}

export default function ProximoPasso({ href, exige, rotulo = "Continuar" }: Props) {
  const [liberado, setLiberado] = useState(false);
  const chave = exige.join("|");

  useEffect(() => {
    const ids = chave ? chave.split("|") : [];
    const rota = idRota(href);
    const checar = () => {
      const ok = ids.every((id) => estaResolvido(id));
      setLiberado(ok);
      // registra a liberação para o botão "Avançar" da barra de navegação
      if (ok && !estaResolvido(rota)) marcarResolvido(rota);
    };
    checar();
    window.addEventListener(EVENTO, checar);
    return () => window.removeEventListener(EVENTO, checar);
  }, [chave, href]);

  return (
    <div aria-live="polite" className="w-full max-w-2xl text-center">
      {liberado ? (
        <a
          href={href}
          className="inline-block rounded-full bg-ink px-8 py-4 text-lg font-semibold text-white hover:bg-iris-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {rotulo}
        </a>
      ) : (
        <p className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-6 py-3 text-base text-ink/70">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" />
          </svg>
          Resolva os desafios para continuar
        </p>
      )}
    </div>
  );
}
