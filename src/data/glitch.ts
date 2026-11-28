/**
 * Textos da página inicial distorcida.
 * Dica: mantenha as frases de cada lista com tamanho parecido, para o layout não pular.
 * Títulos: até ~38 caracteres. Parágrafos: até ~90 caracteres.
 */

/** Chamada legível, sempre visível, que convida a abrir a carta. */
export const CHAMADA = "Abra a carta para ler";

/** Linha da carta que fica legível no meio da corrupção. */
export const LINHA_LEGIVEL = "Havia algo escrito aqui, só para você.";

export function saudacao(nome: string): string {
  return `Querida ${nome},`;
}

export function frasesTitulo(nome: string): string[] {
  return [
    `Feliz aniversário, ${nome}`,
    "sinal perdido",
    "alguém deixou algo para você",
    "não consigo ler isso aqui",
    "transmissão corrompida",
    "ERRO 0x7E4",
    "você chegou cedo",
    "tente de novo",
    "quase dá para ler",
    "isso já foi uma carta",
  ];
}

/** Quase legíveis (pouca corrupção): dão a entender que há algo para ler. */
export const FRASES_SUBTITULO: string[] = [
  "Havia algo escrito aqui, só para você.",
  "Tem uma carta esperando por você.",
  "A mensagem foi danificada no caminho.",
  "Abra a carta para tentar ler.",
];

export const FRASES_PARAGRAFO_1: string[] = [
  "Tinha algo importante escrito aqui, mas o texto se perdeu no caminho.",
  "As palavras estão fora do lugar. Alguém precisa colocá-las de volta.",
  "Isto deveria ser uma mensagem de aniversário. Ela está em pedaços.",
  "Cada frase foi embaralhada. Resolva o que vem a seguir para consertar.",
];

export const FRASES_PARAGRAFO_2: string[] = [
  "Há pistas espalhadas. Nem todas fazem sentido ainda.",
  "Só quem for até o fim vai conseguir ler esta carta inteira.",
  "Se a imagem não ajudar, mude a luz. Se o texto não ajudar, mude o olhar.",
  "Respire. Tudo isto tem solução.",
];

export const FRASES_DESPEDIDA: string[] = ["Com carinho,", "▒▒▒▒▒▒▒▒", "alguém", "até já,"];

/** Linhas pequenas que aparecem no papel dentro do envelope. */
export const FRASES_PAPEL: string[] = [
  "ERRO: arquivo danificado",
  "recuperando... 12%",
  "texto não encontrado",
  "01001000 01100001",
  "tente outra vez",
];

export interface Fragmento {
  top: string;
  left: string;
  rot: number;
  frases: string[];
}

/** Frases soltas pelo fundo da página. */
export const FRAGMENTOS: Fragmento[] = [
  { top: "4%", left: "5%", rot: -4, frases: ["sinal fraco", "reconectando...", "ERRO 404: carta"] },
  { top: "14%", left: "58%", rot: 3, frases: ["01000001 01100010", "abrir? sim / não", "não desligue"] },
  { top: "32%", left: "3%", rot: 5, frases: ["isto foi uma carta", "me conserta", "faltam palavras"] },
  { top: "48%", left: "62%", rot: -3, frases: ["alguém está aí?", "tem alguém aí", "olá? olá? olá?"] },
  { top: "66%", left: "8%", rot: -6, frases: ["mensagem 1 de 1", "memória corrompida", "restaurar ▒▒▒"] },
  { top: "80%", left: "52%", rot: 4, frases: ["quase lá", "ainda não", "continue tentando"] },
  { top: "92%", left: "10%", rot: -2, frases: ["fim da transmissão", "início da transmissão", "..."] },
];
