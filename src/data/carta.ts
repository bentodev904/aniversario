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
    "Se você chegou até aqui, significa que eu calculei corretamente e os desafios estavam todos à sua altura. Coisa rara de conseguir, visto que você é, sem a menor sombra de dúvida, a pessoa mais inteligente que eu conheço. E olha que eu conheço gente muito inteligente.",
    "Espero que você tenha se divertido com os enigmas, e que nesses próximos 50 anos, gostaria que sua vida fosse mais simples, e que você conseguisse enxergar sempre o que realmente importa. Que você continue sendo essa pessoa incrível, que consegue resolver qualquer problema, e que nunca perca a capacidade de surpreender e se superar. Que você continue sendo essa pessoa que me inspira todos os dias, e que eu tenho a sorte de ter na minha vida.",
    "E, por fim, quero dizer que tenho orgulho de ser seu filho.",
  ],
  despedida: "Feliz aniversário mãe,",
};
