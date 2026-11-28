export const EVENTO = "enigma:resolvido";

const chave = (id: string) => `enigma:${id}`;

/** Marca um desafio como resolvido e avisa os outros componentes da página. */
export function marcarResolvido(id: string): void {
  try {
    localStorage.setItem(chave(id), "1");
  } catch {
    // armazenamento indisponível (modo privado, por exemplo): segue só com o evento
  }
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: { id } }));
}

export function estaResolvido(id: string): boolean {
  try {
    return localStorage.getItem(chave(id)) === "1";
  } catch {
    return false;
  }
}

/** Remove a barra final: "/enigmas/1/" vira "/enigmas/1" e "" vira "/". */
export function normalizarRota(rota: string): string {
  const limpa = rota.replace(/\/+$/, "");
  return limpa === "" ? "/" : limpa;
}

/** ID usado para registrar que o caminho até uma página foi liberado. */
export function idRota(rota: string): string {
  return `rota:${normalizarRota(rota)}`;
}
