import { useEffect, useId, useState } from "react";
import type { FormEvent } from "react";
import { estaResolvido, marcarResolvido } from "../lib/progresso";

export type Pergunta =
  | { tipo: "escolha"; pergunta: string; opcoes: string[]; correta: number; dica?: string }
  | { tipo: "texto"; pergunta: string; respostas: string[]; dica?: string };

interface Props {
  enigmaId?: string;
  perguntas: Pergunta[];
  mensagemFinal?: string;
}

/** Ignora maiúsculas, acentos e espaços extras ao comparar respostas escritas. */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

const botao =
  "rounded-full bg-iris px-6 py-3 text-lg font-semibold text-white hover:bg-iris-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default function Quiz({
  enigmaId,
  perguntas,
  mensagemFinal = "Tudo certo! Você resolveu este desafio.",
}: Props) {
  const [atual, setAtual] = useState(0);
  const [escolha, setEscolha] = useState<number | null>(null);
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState<"certo" | "errado" | null>(null);
  const [concluido, setConcluido] = useState(false);
  const idCampo = useId();

  useEffect(() => {
    if (enigmaId && estaResolvido(enigmaId)) setConcluido(true);
  }, [enigmaId]);

  const total = perguntas.length;
  if (total === 0) return null;

  if (concluido) {
    return (
      <div role="status" className="w-full max-w-2xl rounded-2xl bg-mint/20 px-6 py-5 text-lg font-medium ring-1 ring-mint/40">
        {mensagemFinal}
      </div>
    );
  }

  const p = perguntas[atual];

  function verificar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (resultado === "certo") return;
    let ok = false;
    if (p.tipo === "escolha") {
      if (escolha === null) return;
      ok = escolha === p.correta;
    } else {
      const resposta = normalizar(texto);
      if (!resposta) return;
      ok = p.respostas.some((r) => normalizar(r) === resposta);
    }
    setResultado(ok ? "certo" : "errado");
  }

  function avancar() {
    if (atual < total - 1) {
      setAtual(atual + 1);
      setEscolha(null);
      setTexto("");
      setResultado(null);
    } else {
      setConcluido(true);
      if (enigmaId) marcarResolvido(enigmaId);
    }
  }

  const travado = resultado === "certo";

  return (
    <form onSubmit={verificar} className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg shadow-ink/5 ring-1 ring-ink/10 sm:p-8">
      <p className="text-sm text-ink/70">
        Pergunta {atual + 1} de {total}
      </p>

      {p.tipo === "escolha" ? (
        <fieldset className="mt-3 min-w-0">
          <legend className="font-letter text-xl leading-8">{p.pergunta}</legend>
          <div className="mt-4 space-y-3">
            {p.opcoes.map((opcao, i) => (
              <label
                key={i}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/15 bg-white px-4 py-3 text-lg has-[:checked]:border-iris has-[:checked]:bg-iris/10 has-[:disabled]:cursor-default has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
              >
                <input
                  type="radio"
                  name={`${idCampo}-${atual}`}
                  value={i}
                  checked={escolha === i}
                  disabled={travado}
                  onChange={() => {
                    setEscolha(i);
                    setResultado(null);
                  }}
                  className="size-4 accent-iris"
                />
                <span>{opcao}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="mt-3">
          <label htmlFor={`${idCampo}-texto`} className="block font-letter text-xl leading-8">
            {p.pergunta}
          </label>
          <input
            id={`${idCampo}-texto`}
            type="text"
            value={texto}
            disabled={travado}
            autoComplete="off"
            placeholder="Digite sua resposta"
            onChange={(e) => {
              setTexto(e.target.value);
              setResultado(null);
            }}
            className="mt-4 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-ink/5"
          />
        </div>
      )}

      <div aria-live="polite" className="mt-5 min-h-6">
        {resultado === "certo" && <p className="font-semibold">Certo!</p>}
        {resultado === "errado" && (
          <p className="font-semibold">
            Ainda não. Tente de novo.
            {p.dica && <span className="mt-1 block font-normal text-ink/80">Dica: {p.dica}</span>}
          </p>
        )}
      </div>

      <div className="mt-4">
        {travado ? (
          <button type="button" onClick={avancar} className={botao}>
            {atual < total - 1 ? "Próxima pergunta" : "Concluir"}
          </button>
        ) : (
          <button type="submit" className={botao}>
            Responder
          </button>
        )}
      </div>
    </form>
  );
}
