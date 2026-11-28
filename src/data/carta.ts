export interface Carta {
  destinatario: string;
  remetente: string;
  /** Ex.: "12 de dezembro de 2026". Deixe vazio para não exibir. */
  data: string;
  saudacao: string;
  paragrafos: string[];
  despedida: string;
}

/**
 * Todo o conteúdo do site vem daqui.
 * Quando a carta estiver pronta, basta editar este objeto.
 */
export const carta: Carta = {
  destinatario: "Morgana",
  remetente: "Bento",
  data: "29/11/2026",
  saudacao: "Querida Morgana,",
  paragrafos: [
    "Aqui vai o primeiro parágrafo da carta. Substitua este texto pelo que você quiser dizer.",
    "Este é o segundo parágrafo. Você pode adicionar quantos precisar, basta incluir novos textos nesta lista.",
    "E este é o último parágrafo, para fechar a mensagem.",
  ],
  despedida: "Com carinho,",
};
