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
    "Espero que você tenha se divertido com os enigmas, e que nesses próximos 50 anos, gostaria que sua vida fosse mais simples, e que você continue sendo essa pessoa incrível, que consegue resolver qualquer problema, e que nunca perca a capacidade de surpreender e se superar.",
    "Quando mais o tempo passa, mais eu percebo o quanto eu tenho sorte de ter você minha vida e ter você como mãe. Mesmo que, pra mim agora muito da sua criação me pareça óbvio, eu cada dia mais vejo que não é o comum e me surpreendo com as outras mães por aí.", 
    "Mesmo que você negue, eu acho que no fundo você me criou para ser gentil, para tentar entender e respeitar as pessoas, e hoje eu acho que essa é uma das minhas maiores qualidades, eu tentar ser paciente e compreensível mesmo queando parece não ter como.",
    "Por fim, quero dizer que tenho orgulho de ser seu filho, e te desejar tudo de bom nesse novo ciclo.",
  ],
  despedida: "Feliz aniversário mãe,",
};
