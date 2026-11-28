import TextoGlitch from "./TextoGlitch";
import { FRAGMENTOS } from "../data/glitch";

export default function FragmentosGlitch() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {FRAGMENTOS.map((f, i) => (
        <div
          key={i}
          className="absolute whitespace-nowrap font-glitch text-xs text-ink/30 sm:text-sm"
          style={{ top: f.top, left: f.left, transform: `rotate(${f.rot}deg)` }}
        >
          <TextoGlitch frases={f.frases} intervalo={2200 + i * 400} nivel={0.5} />
        </div>
      ))}
    </div>
  );
}
