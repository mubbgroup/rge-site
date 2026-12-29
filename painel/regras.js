// Limites de alerta e de cor, ajustados com cada rede. Só regra: nenhum resultado fica aqui.
window.LIMITES = Object.freeze({
  volume: { atencao: -2, critico: -8 },         // receita e clientes, % contra o orçado
  cmv: { atencao: .6, critico: 2.54 },          // p.p. da receita acima do orçado
  mo: { atencao: .6, critico: 3.29 },           // mão de obra, p.p. da receita acima do orçado
  margem: { atencao: -.6, critico: -2.5 },      // p.p. abaixo do orçado
  marketing: { atencao: .6, critico: 2 },       // p.p. da receita acima do orçado
  reservas: { atencao: -5, critico: -27 },      // % contra o ano anterior
  notas: { atencao: 4.5, critico: 9.6 },        // % de avaliações com 1 a 3 estrelas
  retencao: { critico: -27 },                   // p.p. contra a meta da rede
  nivel: { critico: 75, atencao: 50 },          // nota de atenção da loja, de 0 a 100
  alertas: 3,                                   // quantos alertas aparecem abertos
  adiar: [7, 30]                                // por quantos dias dá para esconder um alerta
});
