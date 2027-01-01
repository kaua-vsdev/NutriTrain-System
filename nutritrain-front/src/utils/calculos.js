export const NIVEIS_ATIVIDADE = [
  { valor: 1, titulo: "Sedentário", descricao: "Pouco ou nenhum exercício, trabalho sentado", fator: 1.2 },
  { valor: 2, titulo: "Ligeiramente ativo", descricao: "Exercício leve 1 a 3 dias por semana", fator: 1.375 },
  { valor: 3, titulo: "Moderadamente ativo", descricao: "Exercício moderado 3 a 5 dias por semana", fator: 1.55 },
  { valor: 4, titulo: "Muito ativo", descricao: "Exercício pesado 6 a 7 dias por semana", fator: 1.725 },
  { valor: 5, titulo: "Extremamente ativo", descricao: "Treino muito pesado/diário ou trabalho físico intenso", fator: 1.9 },
];

export function calcularTMB(peso, altura, idade, sexo) {
  const tmb = (10 * peso) + (6.25 * altura) - (5 * idade);
  if (sexo.toUpperCase() === "M") {
    return tmb + 5;
  }
  return tmb - 161;
}

export function calcularTDEE(peso, altura, idade, sexo, atividade) {
  const tmb = calcularTMB(peso, altura, idade, sexo);
  const nivel = NIVEIS_ATIVIDADE.find((n) => n.valor === Number(atividade));
  return nivel ? tmb * nivel.fator : tmb;
}
