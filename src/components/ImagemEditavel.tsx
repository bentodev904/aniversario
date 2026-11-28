import { useCallback, useEffect, useState } from "react";
import RodaDeAcoes from "./RodaDeAcoes";
import type { Acao } from "./RodaDeAcoes";
import { estaResolvido, marcarResolvido } from "../lib/progresso";

interface Alvo {
  /** Brilho (%) em que o segredo aparece. Opcional. */
  brilho?: number;
  /** Saturação (%) em que o segredo aparece. Opcional. */
  saturacao?: number;
  /** Margem aceita, em pontos percentuais. Padrão: 10. */
  tolerancia?: number;
}

interface Filtro {
  brilho: number;
  saturacao: number;
}

interface Props {
  /** Caminho da imagem dentro de /public, ex.: "/enigmas/minha-imagem.jpg" */
  src?: string;
  alt: string;
  legenda?: string;
  /** Se informado junto com `alvo`, marca o desafio como resolvido ao atingir o alvo. */
  enigmaId?: string;
  alvo?: Alvo;
  dica?: string;
  mensagemRevelada?: string;
}

const INICIAL: Filtro = { brilho: 100, saturacao: 100 };
const PASSO = 10;
const LIM_BRILHO: [number, number] = [20, 200];
const LIM_SATURACAO: [number, number] = [0, 300];

function limitar(valor: number, [min, max]: [number, number]): number {
  return Math.min(max, Math.max(min, valor));
}

function porcentagem(valor: number, [min, max]: [number, number]): number {
  return ((valor - min) / (max - min)) * 100;
}

function dentroDoAlvo(f: Filtro, alvo?: Alvo): boolean {
  if (!alvo || (alvo.brilho === undefined && alvo.saturacao === undefined)) return false;
  const tol = alvo.tolerancia ?? 10;
  const okBrilho = alvo.brilho === undefined || Math.abs(f.brilho - alvo.brilho) <= tol;
  const okSat = alvo.saturacao === undefined || Math.abs(f.saturacao - alvo.saturacao) <= tol;
  return okBrilho && okSat;
}

function Medidor({ nome, valor, faixa }: { nome: string; valor: number; faixa: [number, number] }) {
  return (
    <div>
      <div className="flex justify-between text-sm font-medium">
        <span>{nome}</span>
        <span className="tabular-nums">{valor}%</span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-iris" style={{ width: `${porcentagem(valor, faixa)}%` }} />
      </div>
    </div>
  );
}

export default function ImagemEditavel({
  src = "/enigmas/exemplo.svg",
  alt,
  legenda,
  enigmaId,
  alvo,
  dica,
  mensagemRevelada = "Você encontrou! Pode seguir para o próximo passo.",
}: Props) {
  const [filtro, setFiltro] = useState<Filtro>(INICIAL);
  const [erro, setErro] = useState(false);
  const [resolvido, setResolvido] = useState(false);

  const aplicar = useCallback((acao: Acao) => {
    setFiltro((f) => {
      switch (acao) {
        case "brilho+":
          return { ...f, brilho: limitar(f.brilho + PASSO, LIM_BRILHO) };
        case "brilho-":
          return { ...f, brilho: limitar(f.brilho - PASSO, LIM_BRILHO) };
        case "saturacao+":
          return { ...f, saturacao: limitar(f.saturacao + PASSO, LIM_SATURACAO) };
        case "saturacao-":
          return { ...f, saturacao: limitar(f.saturacao - PASSO, LIM_SATURACAO) };
        default:
          return INICIAL;
      }
    });
  }, []);

  useEffect(() => {
    if (enigmaId && estaResolvido(enigmaId)) setResolvido(true);
  }, [enigmaId]);

  const dentro = dentroDoAlvo(filtro, alvo);

  useEffect(() => {
    if (!dentro) return;
    setResolvido(true);
    if (enigmaId) marcarResolvido(enigmaId);
  }, [dentro, enigmaId]);

  return (
    <figure className="w-full max-w-3xl">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink ring-1 ring-ink/10">
            {erro ? (
              <div className="flex h-full items-center justify-center p-6 text-center text-white/80">
                Imagem não encontrada. Coloque o arquivo em public{src} do projeto.
              </div>
            ) : (
              <img
                src={src}
                alt={alt}
                onError={() => setErro(true)}
                style={{ filter: `brightness(${filtro.brilho}%) saturate(${filtro.saturacao}%)` }}
                className="h-full w-full object-cover transition-[filter] duration-150 motion-reduce:transition-none"
              />
            )}
          </div>
          {legenda && <figcaption className="mt-3 text-base text-ink/70">{legenda}</figcaption>}
        </div>

        <div className="mx-auto flex w-full max-w-[18rem] flex-col gap-5 md:mx-0 md:w-72">
          <RodaDeAcoes onAcao={aplicar} />
          <div className="space-y-3">
            <Medidor nome="Brilho" valor={filtro.brilho} faixa={LIM_BRILHO} />
            <Medidor nome="Saturação" valor={filtro.saturacao} faixa={LIM_SATURACAO} />
          </div>
          <p className="text-sm text-ink/70">Toque nos setores para ajustar. Segure para repetir.</p>
        </div>
      </div>

      {dica && !resolvido && (
        <details className="mt-6 text-base">
          <summary className="cursor-pointer font-medium">Preciso de uma dica</summary>
          <p className="mt-2 text-ink/80">{dica}</p>
        </details>
      )}

      {resolvido && (
        <p role="status" className="mt-6 rounded-xl bg-mint/20 px-4 py-3 text-lg font-medium ring-1 ring-mint/40">
          {mensagemRevelada}
        </p>
      )}
    </figure>
  );
}
