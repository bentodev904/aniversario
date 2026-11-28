import type { Carta } from "../data/carta";

export default function Letter({ carta }: { carta: Carta }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-ink/5 ring-1 ring-ink/10">
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-sun" />
        <span className="flex-1 bg-petal" />
        <span className="flex-1 bg-mint" />
        <span className="flex-1 bg-iris" />
      </div>

      <div className="px-6 py-8 font-letter text-[1.0625rem] leading-8 text-ink sm:px-12 sm:py-12 sm:text-lg sm:leading-9">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {carta.saudacao}
        </h2>

        <div className="mt-6 space-y-5">
          {carta.paragrafos.map((texto, i) => (
            <p key={i}>{texto}</p>
          ))}
        </div>

        <p className="mt-10 italic">{carta.despedida}</p>
        <p className="font-display text-xl font-semibold">{carta.remetente}</p>
      </div>
    </article>
  );
}
