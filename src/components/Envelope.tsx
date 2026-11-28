import Confetti from "./Confetti";

interface Props {
  aberta: boolean;
  destinatario: string;
  controls: string;
  onToggle: () => void;
}

export default function Envelope({ aberta, destinatario, controls, onToggle }: Props) {
  return (
    <div className="envelope-wrap">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={aberta}
        aria-controls={controls}
        className="relative block aspect-4/3 w-full cursor-pointer rounded-xl perspective-[900px] focus-visible:outline-4 focus-visible:outline-offset-8 focus-visible:outline-ink"
      >
        <span className="sr-only">{aberta ? "Fechar a carta" : "Abrir a carta"}</span>

        {/* fundo */}
        <span className="absolute inset-0 z-0 rounded-xl bg-iris-deep shadow-xl shadow-iris/30" />

        {/* aba */}
        <span
          data-open={aberta}
          className="envelope-flap absolute inset-x-0 top-0 block h-[55%] rounded-t-xl bg-iris-soft"
        />

        {/* papel */}
        <span
          className={`absolute inset-x-[7%] top-[8%] z-10 block h-[78%] rounded-md bg-white shadow-md transition-transform duration-700 ease-out motion-reduce:transition-none ${
            aberta ? "translate-y-[-36%] delay-300" : "translate-y-0"
          }`}
        >
          <span className="absolute left-4 top-5 block h-1.5 w-1/2 rounded bg-ink/10" />
          <span className="absolute left-4 top-9 block h-1.5 w-2/3 rounded bg-ink/10" />
          <span className="absolute left-4 top-13 block h-1.5 w-1/3 rounded bg-ink/10" />
        </span>

        {/* frente do envelope */}
        <span className="envelope-pocket absolute inset-0 z-20 block rounded-xl bg-iris" />

        <span className="absolute inset-x-0 bottom-[12%] z-40 block px-4 text-center text-lg font-semibold text-white sm:text-xl">
          Para {destinatario}
        </span>

        {aberta && <Confetti />}
      </button>
    </div>
  );
}
